
from fastapi import APIRouter

from app.schemas.recommendation import RecommendationRequest
from app.services.recommendation import recommend_destinations

router = APIRouter(
    prefix="/recommendations",
    tags=["Recommendations"]
)


@router.post("/destinations")
def get_recommendations(request: RecommendationRequest):

    recommendations = recommend_destinations(
        interests=request.interests,
        travel_month=request.travel_month,
        top_n=request.top_n
    )

    return {
        "count": len(recommendations),
        "recommendations": recommendations
    }
