
import json
from pathlib import Path


DATA_FILE = (
    Path(__file__).resolve().parents[1]
    / "data"
    / "destinations.json"
)


def load_destinations():
    with open(DATA_FILE, "r", encoding="utf-8") as file:
        return json.load(file)


def get_experience_recommendations(request):
    destinations = load_destinations()

    destination = next(
        (
            item for item in destinations
            if item["name"].lower() == request.destination.lower()
        ),
        None
    )

    if destination is None:
        raise ValueError("Destination not found in dataset.")

    daily_min = destination["daily_budget_per_person"]["min"]
    daily_max = destination["daily_budget_per_person"]["max"]

    # Approximate shares of daily on-ground expenditure.
    categories = {
        "accommodation": {
            "share": 0.35,
            "budget_type": "Hostels, dormitories and shared rooms",
            "balanced_type": "Budget hotels and guesthouses",
            "comfort_type": "Comfortable hotels and private rooms",
            "luxury_type": "Luxury hotels and resorts"
        },
        "food": {
            "share": 0.30,
            "budget_type": "Local eateries, dhabas and simple meals",
            "balanced_type": "Local restaurants and cafés",
            "comfort_type": "Well-rated restaurants and dining experiences",
            "luxury_type": "Fine dining establishments and gourmet experiences"
        },
        "local_transport": {
            "share": 0.20,
            "budget_type": "Walking and shared local transport",
            "balanced_type": "Shared transport and occasional taxis",
            "comfort_type": "Private cabs and convenient transfers",
            "luxury_type": "Private chauffeurs and premium transfers"
        },
        "activities": {
            "share": 0.15,
            "budget_type": "Free viewpoints and low-cost attractions",
            "balanced_type": "A mix of free and paid attractions",
            "comfort_type": "Guided experiences and premium activities",
            "luxury_type": "Exclusive experiences and high-end activities"
        }
    }

    tiers = {
        "Budget": 0.85,
        "Balanced": 1.0,
        "Comfort": 1.25,
        "Luxury": 1.6
    }

    selected_multiplier = tiers[request.travel_style]

    recommendations = {}

    for category, details in categories.items():
        category_min = daily_min * details["share"]
        category_max = daily_max * details["share"]

        budget_min = category_min * 0.85
        budget_max = category_max * 0.85

        balanced_min = category_min
        balanced_max = category_max

        comfort_min = category_min * 1.25
        comfort_max = category_max * 1.25

        recommendations[category] = {
            "budget": {
                "suggestion": details["budget_type"],
                "group_cost_min": round(
                    budget_min * request.travellers * request.trip_days
                ),
                "group_cost_max": round(
                    budget_max * request.travellers * request.trip_days
                )
            },
            "balanced": {
                "suggestion": details["balanced_type"],
                "group_cost_min": round(
                    balanced_min * request.travellers * request.trip_days
                ),
                "group_cost_max": round(
                    balanced_max * request.travellers * request.trip_days
                )
            },
            "comfort": {
                "suggestion": details["comfort_type"],
                "group_cost_min": round(
                    comfort_min * request.travellers * request.trip_days
                ),
                "group_cost_max": round(
                    comfort_max * request.travellers * request.trip_days
                )
            },
            "luxury": {
                "suggestion": details["luxury_type"],
                "group_cost_min": round(
                    category_min * 1.6 * request.travellers * request.trip_days
                ),
                "group_cost_max": round(
                    category_max * 1.6 * request.travellers * request.trip_days
                )
            }
        }

    estimated_group_min = (
        daily_min
        * selected_multiplier
        * request.travellers
        * request.trip_days
    )

    estimated_group_max = (
        daily_max
        * selected_multiplier
        * request.travellers
        * request.trip_days
    )

    selected_key = request.travel_style.lower()

    selected_recommendations = {
        category: details[selected_key]
        for category, details in recommendations.items()
    }

    return {
        "destination": destination["name"],
        "travellers": request.travellers,
        "trip_days": request.trip_days,
        "selected_travel_style": request.travel_style,
        "estimated_on_ground_group_cost": {
            "minimum": round(estimated_group_min * 1.10),
            "maximum": round(estimated_group_max * 1.10)
        },
        "selected_recommendations": selected_recommendations,
        "recommendations": recommendations,
        "data_status": (
            "Category-based planning suggestions and estimates. "
            "No specific hotel, restaurant, attraction price "
            "or live availability has been verified."
        )
    }
