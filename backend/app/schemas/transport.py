
from pydantic import BaseModel, Field
from typing import Literal


class TransportLeg(BaseModel):
    from_location: str
    to_location: str
    mode: Literal[
        "train",
        "bus",
        "flight",
        "cab",
        "private vehicle"
    ]
    departure_time: str | None = None
    arrival_time: str | None = None
    duration_hours: float = Field(gt=0)
    estimated_group_cost: float = Field(ge=0)


class TransportOption(BaseModel):
    option_name: str
    legs: list[TransportLeg] = Field(min_length=1)
    comfort_level: Literal["basic", "standard", "premium"] = "standard"


class TransportCompareRequest(BaseModel):
    starting_city: str
    destination: str
    travellers: int = Field(ge=1, le=20)
    travel_style: Literal[
        "Budget",
        "Balanced",
        "Comfort",
        "Luxury"
    ] = "Balanced"
    options: list[TransportOption] = Field(min_length=1)
