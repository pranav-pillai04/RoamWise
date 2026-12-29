
import json
from pathlib import Path

from fastapi import APIRouter, HTTPException, Query

router = APIRouter(prefix="/destinations", tags=["Destinations"])

DATA_FILE = Path(__file__).resolve().parents[1] / "data" / "destinations.json"


def load_destinations():
    try:
        with open(DATA_FILE, "r", encoding="utf-8") as file:
            return json.load(file)
    except (FileNotFoundError, json.JSONDecodeError):
        raise HTTPException(
            status_code=500,
            detail="Destination dataset could not be loaded."
        )


@router.get("/")
def get_destinations(
    category: str | None = Query(default=None),
    state: str | None = Query(default=None)
):
    destinations = load_destinations()

    if category:
        destinations = [
            destination
            for destination in destinations
            if category.lower() in destination["categories"]
        ]

    if state:
        destinations = [
            destination
            for destination in destinations
            if state.lower() in destination["state"].lower()
        ]

    return {
        "count": len(destinations),
        "destinations": destinations
    }


@router.get("/{destination_id}")
def get_destination(destination_id: int):
    destinations = load_destinations()

    for destination in destinations:
        if destination["id"] == destination_id:
            return destination

    raise HTTPException(
        status_code=404,
        detail="Destination not found."
    )
