
from fastapi import APIRouter, HTTPException

from app.schemas.experience import ExperienceRequest
from app.services.experience import get_experience_recommendations

router = APIRouter(
    prefix="/experiences",
    tags=["Stay, Food and Activities"]
)


@router.post("/recommend")
def recommend_experiences(request: ExperienceRequest):
    try:
        return get_experience_recommendations(request)

    except ValueError as error:
        raise HTTPException(
            status_code=404,
            detail=str(error)
        )
