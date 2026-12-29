
from pydantic import BaseModel, Field
from typing import Literal


class ExperienceRequest(BaseModel):
    destination: str
    travellers: int = Field(ge=1, le=20)
    trip_days: int = Field(ge=1, le=60)
    travel_style: Literal[
        "Budget",
        "Balanced",
        "Comfort",
        "Luxury"
    ] = "Balanced"
