
from fastapi import APIRouter, HTTPException

from app.schemas.budget import BudgetRequest
from app.services.budget import calculate_budget

router = APIRouter(
    prefix="/budget",
    tags=["Budget Planning"]
)


@router.post("/calculate")
def calculate_trip_budget(request: BudgetRequest):
    try:
        result = calculate_budget(request)
        return result

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )
