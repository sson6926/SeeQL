from fastapi import APIRouter, Depends

from app.core.auth import current_user, require_admin
from app.core.dependencies import get_models
from app.features.models.schemas import (
    CreateModelRequest,
    TestModelRequest,
    UpdateModelRequest,
)

router = APIRouter(tags=["models"])


@router.get("/models")
async def list_public_models(
    _: str = Depends(current_user),
    models=Depends(get_models),
):
    return {"items": await models.list_public_models()}


@router.get("/admin/models")
async def list_admin_models(
    _: str = Depends(require_admin),
    models=Depends(get_models),
):
    return {"items": await models.list_admin_models()}


@router.post("/admin/models", status_code=201)
async def create_model(
    body: CreateModelRequest,
    _: str = Depends(require_admin),
    models=Depends(get_models),
):
    return await models.create_model(body)


@router.patch("/admin/models/{model_id}")
async def update_model(
    model_id: str,
    body: UpdateModelRequest,
    _: str = Depends(require_admin),
    models=Depends(get_models),
):
    return await models.update_model(model_id, body)


@router.delete("/admin/models/{model_id}", status_code=204)
async def delete_model(
    model_id: str,
    _: str = Depends(require_admin),
    models=Depends(get_models),
):
    await models.delete_model(model_id)


@router.post("/admin/models/test")
async def test_model_payload(
    body: TestModelRequest,
    _: str = Depends(require_admin),
    models=Depends(get_models),
):
    return await models.test_connection(
        base_url=body.base_url,
        api_key=body.api_key,
        model_id=body.model_id,
        token_parameter=body.token_parameter,
    )


@router.post("/admin/models/{model_id}/test")
async def test_saved_model(
    model_id: str,
    _: str = Depends(require_admin),
    models=Depends(get_models),
):
    return await models.test_saved_model(model_id)
