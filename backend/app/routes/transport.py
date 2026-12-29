
from fastapi import APIRouter

from app.schemas.transport import TransportCompareRequest
from app.services.transport import compare_transport_options

router = APIRouter(
    prefix="/transport",
    tags=["Transport Planning"]
)


@router.post("/compare")
def compare_transport(request: TransportCompareRequest):
    return compare_transport_options(request)
