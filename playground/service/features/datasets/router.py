"""Admin dataset management endpoints (/admin/datasets/*)."""
from __future__ import annotations

import asyncio

from fastapi import APIRouter, Depends, File, Request, Response, UploadFile

from core.auth import require_admin
from core.constants import MAX_INIT_SQL_BYTES
from core.dependencies import (
    get_audit_repo,
    get_dataset_service,
    get_engine_registry,
    get_mutation_lock,
)
from core.exceptions import ValidationError
from features.admin.audit import AuditRepository
from features.datasets.schemas import (
    AdminDatasetDetailResponse,
    AdminDatasetListResponse,
    DatasetCreateRequest,
    DatasetStatusRequest,
    DatasetUpdateRequest,
)
from features.datasets.service import DatasetService
from features.engines.registry import EngineRegistry

router = APIRouter(prefix="/admin/datasets", tags=["admin-datasets"])


def _request_id(request: Request) -> str | None:
    return getattr(request.state, "request_id", None)


@router.get("", response_model=AdminDatasetListResponse)
async def list_admin_datasets(
    actor: dict = Depends(require_admin),
    dataset_service: DatasetService = Depends(get_dataset_service),
    registry: EngineRegistry = Depends(get_engine_registry),
) -> dict:
    return {
        "datasets": await dataset_service.list_admin(use_cache=False),
        "engines": registry.all_configured_summary(),
    }


@router.post("/reset", response_model=AdminDatasetListResponse)
async def reset_admin_datasets(
    request: Request,
    actor: dict = Depends(require_admin),
    dataset_service: DatasetService = Depends(get_dataset_service),
    registry: EngineRegistry = Depends(get_engine_registry),
    audit_repo: AuditRepository = Depends(get_audit_repo),
    mutation_lock: asyncio.Lock = Depends(get_mutation_lock),
) -> dict:
    async with mutation_lock:
        items = await dataset_service.reset_defaults(actor["id"])
        await audit_repo.record(
            actor,
            "dataset_reset",
            target_type="dataset",
            request_id=_request_id(request),
        )
        return {"datasets": items, "engines": registry.all_configured_summary()}


@router.get("/{dataset_key}", response_model=AdminDatasetDetailResponse)
async def get_admin_dataset(
    dataset_key: str,
    actor: dict = Depends(require_admin),
    dataset_service: DatasetService = Depends(get_dataset_service),
) -> dict:
    return await dataset_service.get_admin(dataset_key)


@router.post("", status_code=201, response_model=AdminDatasetDetailResponse)
async def create_admin_dataset(
    request: Request,
    payload: DatasetCreateRequest,
    actor: dict = Depends(require_admin),
    dataset_service: DatasetService = Depends(get_dataset_service),
    audit_repo: AuditRepository = Depends(get_audit_repo),
    mutation_lock: asyncio.Lock = Depends(get_mutation_lock),
) -> dict:
    async with mutation_lock:
        created = await dataset_service.create(payload, actor["id"])
        await audit_repo.record(
            actor,
            "dataset_create",
            target_type="dataset",
            target_id=created["key"],
            request_id=_request_id(request),
            details={"name": created["name"]},
        )
        return created


@router.put("/{dataset_key}", response_model=AdminDatasetDetailResponse)
async def update_admin_dataset(
    dataset_key: str,
    request: Request,
    payload: DatasetUpdateRequest,
    actor: dict = Depends(require_admin),
    dataset_service: DatasetService = Depends(get_dataset_service),
    audit_repo: AuditRepository = Depends(get_audit_repo),
    mutation_lock: asyncio.Lock = Depends(get_mutation_lock),
) -> dict:
    async with mutation_lock:
        updated = await dataset_service.update(dataset_key, payload, actor["id"])
        await audit_repo.record(
            actor,
            "dataset_update",
            target_type="dataset",
            target_id=updated["key"],
            request_id=_request_id(request),
            details={"name": updated["name"]},
        )
        return updated


@router.patch("/{dataset_key}/status", response_model=AdminDatasetDetailResponse)
async def toggle_admin_dataset(
    dataset_key: str,
    request: Request,
    payload: DatasetStatusRequest,
    actor: dict = Depends(require_admin),
    dataset_service: DatasetService = Depends(get_dataset_service),
    audit_repo: AuditRepository = Depends(get_audit_repo),
    mutation_lock: asyncio.Lock = Depends(get_mutation_lock),
) -> dict:
    async with mutation_lock:
        updated = await dataset_service.set_enabled(dataset_key, payload.enabled, actor["id"])
        await audit_repo.record(
            actor,
            "dataset_update",
            target_type="dataset",
            target_id=updated["key"],
            request_id=_request_id(request),
            details={"name": updated["name"], "enabled": updated["enabled"]},
        )
        return updated


@router.post(
    "/{dataset_key}/engines/{engine_id}/upload",
    response_model=AdminDatasetDetailResponse,
)
async def upload_admin_dataset_sql(
    dataset_key: str,
    engine_id: str,
    request: Request,
    file: UploadFile = File(...),
    actor: dict = Depends(require_admin),
    dataset_service: DatasetService = Depends(get_dataset_service),
    audit_repo: AuditRepository = Depends(get_audit_repo),
    mutation_lock: asyncio.Lock = Depends(get_mutation_lock),
) -> dict:
    raw = await file.read(MAX_INIT_SQL_BYTES + 1)
    if len(raw) > MAX_INIT_SQL_BYTES:
        raise ValidationError("Tệp SQL vượt quá giới hạn 5 MB.")
    try:
        sql_text = raw.decode("utf-8")
    except UnicodeDecodeError as exc:
        raise ValidationError("Tệp SQL phải được mã hóa UTF-8 hợp lệ.") from exc
    normalized_engine = engine_id.strip().lower()
    async with mutation_lock:
        updated = await dataset_service.upload_engine_sql(
            dataset_key,
            normalized_engine,
            sql_text,
            actor["id"],
        )
        await audit_repo.record(
            actor,
            "dataset_update",
            target_type="dataset",
            target_id=updated["key"],
            engine_id=normalized_engine,
            request_id=_request_id(request),
            details={"name": updated["name"]},
        )
        return updated


@router.delete("/{dataset_key}", status_code=204, response_class=Response)
async def delete_admin_dataset(
    dataset_key: str,
    request: Request,
    actor: dict = Depends(require_admin),
    dataset_service: DatasetService = Depends(get_dataset_service),
    audit_repo: AuditRepository = Depends(get_audit_repo),
    mutation_lock: asyncio.Lock = Depends(get_mutation_lock),
) -> Response:
    async with mutation_lock:
        result = await dataset_service.delete(dataset_key)
        await audit_repo.record(
            actor,
            "dataset_delete",
            target_type="dataset",
            target_id=result["key"],
            request_id=_request_id(request),
            details={"name": result["name"]},
        )
    return Response(status_code=204)
