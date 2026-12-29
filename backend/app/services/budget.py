
import json
from pathlib import Path
from datetime import date


DATA_FILE = (
    Path(__file__).resolve().parents[1]
    / "data"
    / "destinations.json"
)


def load_destinations():
    with open(DATA_FILE, "r", encoding="utf-8") as file:
        return json.load(file)


def get_budget_limits(budget_range):
    limits = {
        "5000": (0, 5000),
        "10000": (5000, 10000),
        "20000": (10000, 20000),
        "30000": (20000, 30000),
        "50000": (30000, 50000),
        "50000+": (50000, None)
    }
    return limits[budget_range]


def calculate_budget(request):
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

    start = date.fromisoformat(request.start_date)
    end = date.fromisoformat(request.end_date)

    if end <= start:
        raise ValueError("Return date must be after departure date.")

    trip_days = (end - start).days + 1
    travellers = request.travellers

    daily_min = destination["daily_budget_per_person"]["min"]
    daily_max = destination["daily_budget_per_person"]["max"]

    # The current destination estimates represent on-ground
    # expenses per person per day, excluding intercity transport.
    style_multipliers = {
        "Budget": 0.85,
        "Balanced": 1.0,
        "Comfort": 1.25,
        "Luxury": 1.6
    }

    multiplier = style_multipliers[request.travel_style]

    local_min = daily_min * trip_days * travellers * multiplier
    local_max = daily_max * trip_days * travellers * multiplier

    # Initial allocation of on-ground expenditure.
    allocation_percentages = {
        "accommodation": 0.35,
        "food": 0.30,
        "local_transport": 0.20,
        "activities": 0.15
    }

    local_expected = (local_min + local_max) / 2

    breakdown = {}

    for category, percentage in allocation_percentages.items():
        breakdown[category] = {
            "estimated_min": round(local_min * percentage),
            "estimated_max": round(local_max * percentage),
            "expected": round(local_expected * percentage)
        }

    # Keep a 10% reserve for unexpected on-ground expenses.
    contingency_min = local_min * 0.10
    contingency_max = local_max * 0.10

    transport = request.intercity_transport_budget

    if transport is None:
        total_min = local_min + contingency_min
        total_max = local_max + contingency_max
        transport_status = "not_included"
    else:
        total_min = local_min + contingency_min + transport
        total_max = local_max + contingency_max + transport
        transport_status = "user_supplied_estimate"

    expected_total = (total_min + total_max) / 2

    budget_min, budget_max = get_budget_limits(request.budget_range)

    if transport is None:
        feasibility = "partial_estimate"
        message = (
            "On-ground expenses have been estimated, but intercity "
            "transport is not included yet. Full trip feasibility "
            "will be confirmed after transport costs are calculated."
        )

    elif budget_max is None:
        feasibility = "within_selected_range"
        message = (
            "The estimated trip cost is within the selected "
            "above ₹50,000 budget tier."
        )

    elif total_min > budget_max:
        feasibility = "over_budget"
        message = (
            "Even the lower estimated cost exceeds the selected "
            "budget ceiling. Consider a cheaper travel style, "
            "shorter stay or alternative destination."
        )

    elif total_max > budget_max:
        feasibility = "tight"
        message = (
            "The trip may fit, but the higher estimate exceeds "
            "the selected budget ceiling. Cost optimization is needed."
        )

    else:
        feasibility = "feasible"
        message = (
            "The estimated trip cost fits within the selected "
            "budget ceiling, including the supplied transport estimate."
        )

    return {
        "destination": destination["name"],
        "starting_city": request.starting_city,
        "travellers": travellers,
        "trip_days": trip_days,
        "travel_style": request.travel_style,
        "budget_range": request.budget_range,
        "budget_limits": {
            "minimum": budget_min,
            "maximum": budget_max
        },
        "estimated_group_cost": {
            "minimum": round(total_min),
            "maximum": round(total_max),
            "expected": round(expected_total)
        },
        "per_person_expected": round(expected_total / travellers),
        "breakdown": breakdown,
        "contingency": {
            "minimum": round(contingency_min),
            "maximum": round(contingency_max)
        },
        "intercity_transport": {
            "estimated_group_cost": transport,
            "status": transport_status
        },
        "feasibility": feasibility,
        "message": message,
        "estimate_scope": (
            "Planning estimate based on curated destination daily costs. "
            "Intercity transport is excluded unless supplied separately. "
            "Actual fares and prices may vary."
        )
    }
