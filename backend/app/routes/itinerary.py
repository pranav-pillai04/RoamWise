
from fastapi import APIRouter, HTTPException

from app.schemas.itinerary import ItineraryRequest
from app.services.itinerary import generate_itinerary
from app.services.groq_service import generate_ai_guide


router = APIRouter(
    prefix="/itinerary",
    tags=["Itinerary"]
)


@router.post("/generate")
def create_itinerary(request: ItineraryRequest):
    try:
        result = generate_itinerary(request)

        # Do not call AI if itinerary generation failed.
        if not result.get("itinerary"):
            return result

        # Generate an AI-enhanced travel guide.
        ai_guide = generate_ai_guide(result)

        result["ai_guide"] = ai_guide

        return result

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=str(error)
        )
