import json
import re

from pydantic import ValidationError

from app.core.errors import (
    DomainValidationError,
    NotFoundError,
    ServiceUnavailableError,
)
from app.features.diagnose.prompt import DIAGNOSE_SYSTEM_PROMPT
from app.features.diagnose.schemas import (
    DiagnoseMarker,
    DiagnoseRequest,
    DiagnoseResponse,
)
from app.infrastructure.backend.client import BackendError
from app.infrastructure.backend.problems import get_problem
from app.infrastructure.llm.types import ProviderError


def _number_sql_lines(sql: str) -> str:
    return "\n".join(
        f"{idx} | {line}" for idx, line in enumerate(sql.splitlines(), start=1)
    )


def _strip_json_fences(raw: str) -> str:
    text = raw.strip()
    match = re.match(r"^```(?:json)?\s*\n?(.*?)\n?```$", text, re.DOTALL)
    return match.group(1).strip() if match else text


def _clamp_markers(
    markers: list[DiagnoseMarker], sql: str
) -> list[DiagnoseMarker]:
    lines = sql.splitlines() or [""]
    total_lines = len(lines)
    clamped = []
    for marker in markers:
        line_num = min(max(marker.line, 1), total_lines)
        line_len = len(lines[line_num - 1])
        max_col = max(1, line_len + 1)
        start_col = min(max(marker.start_col, 1), max_col)
        end_col = min(max(marker.end_col, start_col + 1 if start_col < max_col else start_col), max_col)
        clamped.append(
            DiagnoseMarker(
                line=line_num,
                start_col=start_col,
                end_col=end_col,
                severity=marker.severity,
                message=marker.message,
            )
        )
    return clamped


class DiagnoseService:
    def __init__(self, llm, backend, models):
        self.llm = llm
        self.backend = backend
        self.models = models

    async def _resolve_model(self, model_id: str | None) -> dict:
        if model_id:
            model = await self.models.get_active(model_id)
            if model is None:
                raise DomainValidationError("Model không tồn tại hoặc đã bị tắt")
            return model
        default_model = await self.models.get_default()
        if default_model is None:
            raise ServiceUnavailableError(
                "Chưa cấu hình model mặc định", code="llm_unconfigured"
            )
        return default_model

    async def diagnose(self, body: DiagnoseRequest) -> DiagnoseResponse:
        model_config = await self._resolve_model(body.model_id)
        try:
            problem = await get_problem(self.backend, body.problem_id)
        except BackendError as exc:
            if exc.status == 404:
                raise NotFoundError(exc.message, code=exc.code) from exc
            raise ServiceUnavailableError(exc.message, code=exc.code) from exc

        user_payload = {
            "problem": {
                "title": problem.get("title"),
                "dialect": problem.get("currentDialect"),
                "schema": problem.get("schema"),
                "content": problem.get("content"),
            },
            "numbered_sql": _number_sql_lines(body.sql),
            "execution_error": body.execution_error,
        }
        messages = [
            {"role": "system", "content": DIAGNOSE_SYSTEM_PROMPT},
            {
                "role": "user",
                "content": json.dumps(user_payload, ensure_ascii=False),
            },
        ]
        response_format = {
            "type": "json_schema",
            "json_schema": {
                "name": "sql_diagnose",
                "schema": DiagnoseResponse.model_json_schema(),
            },
        }

        try:
            raw = await self.llm.complete(
                messages, response_format=response_format, model_config=model_config
            )
        except ProviderError as exc:
            raise ServiceUnavailableError(exc.message, code=exc.code) from exc

        try:
            parsed = json.loads(_strip_json_fences(raw))
            result = DiagnoseResponse.model_validate(parsed)
        except (ValueError, ValidationError) as exc:
            raise ServiceUnavailableError(
                "Model trả về định dạng JSON không hợp lệ.",
                code="provider_protocol",
            ) from exc

        result.markers = _clamp_markers(result.markers, body.sql)
        return result
