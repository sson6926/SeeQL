from fastapi import APIRouter, Depends

from app.core.auth import current_user
from app.core.dependencies import get_diagnose
from app.features.diagnose.schemas import DiagnoseRequest, DiagnoseResponse

router = APIRouter(prefix="/api/ai", tags=["diagnose"])


@router.post("/diagnose", response_model=DiagnoseResponse)
async def diagnose_sql(
    body: DiagnoseRequest,
    _: str = Depends(current_user),
    service=Depends(get_diagnose),
):
    return await service.diagnose(body)
