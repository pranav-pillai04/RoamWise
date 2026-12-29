
from pydantic import BaseModel, Field
from typing import Literal


class BudgetRequest(BaseModel):
    starting_city: str = Field(min_length=2)
    destination: str
    start_date: str
    end_date: str
    travellers: int = Field(ge=1, le=20)
    budget_range: Literal[
        "5000",
        "10000",
        "20000",
        "30000",
        "50000",
        "50000+"
    ]
    travel_style: Literal[
        "Budget",
        "Balanced",
        "Comfort",
        "Luxury"
    ] = "Balanced"

    # Optional total group transport estimate.
    # A future transport module will calculate this automatically.
    intercity_transport_budget: float | None = Field(
        default=None,
        ge=0
    )
