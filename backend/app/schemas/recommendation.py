
from pydantic import BaseModel, Field


class RecommendationRequest(BaseModel):
    interests: list[str] = Field(default_factory=list)
    travel_month: str | None = None
    top_n: int = Field(default=5, ge=1, le=18)
