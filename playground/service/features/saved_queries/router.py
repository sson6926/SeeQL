"""User saved SQL queries endpoints (/saved-queries/*)."""
from __future__ import annotations

from fastapi import APIRouter, Depends, Query, Response

from core.auth import get_current_user
from core.dependencies import get_saved_query_service
from features.saved_queries.schemas import (
    SavedQueryCreateRequest,
    SavedQueryListResponse,
    SavedQueryResponse,
    SavedQueryUpdateRequest,
)
from features.saved_queries.service import SavedQueryService

router = APIRouter(prefix="/saved-queries", tags=["saved-queries"])


@router.get("", response_model=SavedQueryListResponse)
async def list_saved_queries(
    dataset: str | None = Query(default=None),
    engine: str | None = Query(default=None),
    user: dict = Depends(get_current_user),
    service: SavedQueryService = Depends(get_saved_query_service),
) -> dict:
    return await service.list_user_queries(
        int(user["id"]),
        dataset_key=dataset,
        engine_id=engine,
    )


@router.post("", status_code=201, response_model=SavedQueryResponse)
async def create_saved_query(
    payload: SavedQueryCreateRequest,
    user: dict = Depends(get_current_user),
    service: SavedQueryService = Depends(get_saved_query_service),
) -> dict:
    return await service.create(int(user["id"]), payload)


@router.put("/{query_id}", response_model=SavedQueryResponse)
async def update_saved_query(
    query_id: int,
    payload: SavedQueryUpdateRequest,
    user: dict = Depends(get_current_user),
    service: SavedQueryService = Depends(get_saved_query_service),
) -> dict:
    return await service.update(int(user["id"]), query_id, payload)


@router.delete("/{query_id}", status_code=204, response_class=Response)
async def delete_saved_query(
    query_id: int,
    user: dict = Depends(get_current_user),
    service: SavedQueryService = Depends(get_saved_query_service),
) -> Response:
    await service.delete(int(user["id"]), query_id)
    return Response(status_code=204)
