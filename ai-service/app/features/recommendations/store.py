import logging
from pathlib import Path

import anyio

from app.features.recommendations.catalog import ASSETS
from app.features.recommendations.model import IncompatibleModel, ModelBundle

BOOTSTRAP_PATH = ASSETS / "gbdt_bootstrap.joblib"
log = logging.getLogger(__name__)


class ModelStore:
    def __init__(
        self, model_dir: str, repository, bootstrap_path: Path = BOOTSTRAP_PATH
    ):
        self.dir = Path(model_dir)
        self.repo = repository
        self.bootstrap_path = bootstrap_path
        self._bundle: ModelBundle | None = None

    async def load(self) -> ModelBundle:
        active = await self.repo.active_version()
        if active:
            try:
                self._bundle = await anyio.to_thread.run_sync(
                    ModelBundle.load, self.dir / active["file_name"]
                )
                return self._bundle
            except (OSError, IncompatibleModel) as exc:
                log.warning("Không nạp được mô hình %s: %s", active["version"], exc)
                await self.repo.deactivate_all()
        self._bundle = await anyio.to_thread.run_sync(
            ModelBundle.load, self.bootstrap_path
        )
        return self._bundle

    async def active(self) -> ModelBundle:
        return self._bundle or await self.load()

    def path_for(self, version: str) -> Path:
        return self.dir / f"rec-{version}.joblib"

    async def save(self, bundle: ModelBundle) -> str:
        path = self.path_for(bundle.version)
        await anyio.to_thread.run_sync(bundle.save, path)
        return path.name

    async def activate(self, version: str) -> bool:
        row = await self.repo.get_version(version)
        if row is None:
            return False
        bundle = await anyio.to_thread.run_sync(
            ModelBundle.load, self.dir / row["file_name"]
        )
        await self.repo.activate(version)
        self._bundle = bundle
        return True

    def use(self, bundle: ModelBundle) -> None:
        self._bundle = bundle

    def remove_files(self, names: list[str]) -> None:
        for name in names:
            (self.dir / name).unlink(missing_ok=True)