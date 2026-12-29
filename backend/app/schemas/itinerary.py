
from pydantic import BaseModel, Field
from typing import Literal


class ItineraryRequest(BaseModel):
    starting_city: str
    destination: str
    travellers: int = Field(ge=1, le=20)
    trip_days: int = Field(ge=1, le=30)

    budget_range: Literal[
        "5000", "10000", "20000",
        "30000", "50000", "50000+"
    ]

    travel_style: Literal[
        "Budget", "Balanced", "Comfort", "Luxury"
    ] = "Budget"

    interests: list[str] = Field(default_factory=list)
    travel_month: str | None = None
