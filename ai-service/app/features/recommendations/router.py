from fastapi import APIRouter, Depends, HTTPException, Query

from app.core.auth import current_user, require_admin
from app.core.dependencies import get_rec_trainer, get_recommendations
from app.features.recommendations.model import IncompatibleModel
from app.infrastructure.backend.client import BackendError

router = APIRouter(tags=["recommendations"])


@router.get("/recommendations")
async def recommend(
    limit: int = Query(5, ge=1, le=20),
    user_id: str = Depends(current_user),
    service=Depends(get_recommendations),
):
    try:
        return await service.recommend(user_id, limit)
    except BackendError as exc:
        raise HTTPException(503, exc.message) from exc


@router.get("/admin/recommendations/status")
async def status(
    _: str = Depends(require_admin),
    service=Depends(get_recommendations),
    trainer=Depends(get_rec_trainer),
):
    bundle = await service.store.active()
    return {
        "activeVersion": bundle.version,
        "trainedAt": bundle.trained_at,
        "metrics": bundle.metrics,
        "training": trainer.status,
    }


@router.get("/admin/recommendations/models")
async def list_models(
    _: str = Depends(require_admin), service=Depends(get_recommendations)
):
    return {"items": await service.repo.list_versions()}


@router.post("/admin/recommendations/train", status_code=202)
async def train_now(_: str = Depends(require_admin), trainer=Depends(get_rec_trainer)):
    if trainer.running:
        raise HTTPException(409, "Đang train, vui lòng đợi.")
    trainer.start_background("manual")
    return {"state": "running"}


@router.post("/admin/recommendations/models/{version}/activate")
async def activate(
    version: str,
    _: str = Depends(require_admin),
    service=Depends(get_recommendations),
):
    try:
        activated = await service.store.activate(version)
    except IncompatibleModel:
        raise HTTPException(
            409, "Phiên bản này dùng bộ đặc trưng cũ, cần train lại."
        ) from None
    if not activated:
        raise HTTPException(404, "Không tìm thấy phiên bản mô hình.")
    return {"activeVersion": version}