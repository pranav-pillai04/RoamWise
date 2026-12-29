
import json
import math
from pathlib import Path


DATA_DIR = Path(__file__).resolve().parents[1] / "data"

ATTRACTIONS_FILE = DATA_DIR / "attractions.json"
DESTINATIONS_FILE = DATA_DIR / "destinations.json"
ACCOMMODATIONS_FILE = DATA_DIR / "accommodations.json"
RESTAURANTS_FILE = DATA_DIR / "restaurants.json"
TRANSPORT_HUBS_FILE = DATA_DIR / "transport_hubs.json"
TRANSPORT_ROUTES_FILE = DATA_DIR / "transport_routes.json"


def load_json(file_path):
    """Load records from a JSON file."""
    with open(file_path, "r", encoding="utf-8") as file:
        return json.load(file)


def load_attractions():
    return load_json(ATTRACTIONS_FILE)


def load_destinations():
    return load_json(DESTINATIONS_FILE)


def normalize_text(value):
    """Normalize text for case-insensitive matching."""
    return str(value).strip().lower()


def find_destination(destination_name):
    """Find a destination and return its complete record."""
    requested_name = normalize_text(destination_name)

    destinations = load_destinations()

    for destination in destinations:
        if normalize_text(destination.get("name", "")) == requested_name:
            return destination

    return None


def has_valid_coordinates(attraction):
    """Check whether an attraction has usable coordinates."""
    latitude = attraction.get("latitude")
    longitude = attraction.get("longitude")

    if latitude is None or longitude is None:
        return False

    try:
        latitude = float(latitude)
        longitude = float(longitude)
    except (TypeError, ValueError):
        return False

    return (
        math.isfinite(latitude)
        and math.isfinite(longitude)
        and -90 <= latitude <= 90
        and -180 <= longitude <= 180
    )


def calculate_distance(point_a, point_b):
    """Calculate approximate straight-line distance in kilometres."""

    if not has_valid_coordinates(point_a):
        return None

    if not has_valid_coordinates(point_b):
        return None

    lat1 = math.radians(float(point_a["latitude"]))
    lon1 = math.radians(float(point_a["longitude"]))
    lat2 = math.radians(float(point_b["latitude"]))
    lon2 = math.radians(float(point_b["longitude"]))

    dlat = lat2 - lat1
    dlon = lon2 - lon1

    a = (
        math.sin(dlat / 2) ** 2
        + math.cos(lat1) * math.cos(lat2) * math.sin(dlon / 2) ** 2
    )

    return 6371 * 2 * math.atan2(
        math.sqrt(a),
        math.sqrt(1 - a)
    )


def get_interest_score(attraction, interests):
    """Give higher priority to attractions matching user interests."""

    if not interests:
        return 1

    category = attraction.get("category", [])

    # Support both string and list category formats.
    if isinstance(category, str):
        categories = [category]
    elif isinstance(category, list):
        categories = category
    else:
        categories = []

    categories = {
        normalize_text(item)
        for item in categories
    }

    description = normalize_text(attraction.get("description", ""))
    name = normalize_text(attraction.get("name", ""))

    score = 0

    for interest in interests:
        interest = normalize_text(interest)

        if not interest:
            continue

        if interest in categories:
            score += 3

        elif (
            interest in description
            or interest in name
        ):
            score += 2

    return score


def select_attractions(attractions, trip_days, interests):
    """
    Select attractions based on user interests, visit duration
    and geographical proximity.
    """

    if not attractions:
        return []

    daily_time_limit = 6
    max_places_per_day = 3

    ranked = sorted(
        attractions,
        key=lambda attraction: (
            get_interest_score(attraction, interests),
            -float(attraction.get("estimated_visit_hours") or 1)
        ),
        reverse=True
    )

    selected = []
    remaining = ranked.copy()

    for day in range(trip_days):

        day_places = []
        day_hours = 0

        while remaining and len(day_places) < max_places_per_day:

            best_place = None
            best_score = float("-inf")

            for attraction in remaining:

                visit_hours = float(
                    attraction.get("estimated_visit_hours") or 1
                )

                if visit_hours <= 0 or visit_hours > daily_time_limit:
                    continue

                if day_hours + visit_hours > daily_time_limit:
                    continue

                distance_penalty = 0

                if day_places:
                    distance = calculate_distance(
                        day_places[-1],
                        attraction
                    )

                    # Apply the proximity preference only when
                    # both attractions have valid coordinates.
                    if distance is not None:
                        distance_penalty = distance * 0.05

                score = (
                    get_interest_score(attraction, interests)
                    - distance_penalty
                )

                if score > best_score:
                    best_score = score
                    best_place = attraction

            if best_place is None:
                break

            day_places.append(best_place)

            day_hours += float(
                best_place.get("estimated_visit_hours") or 1
            )

            remaining.remove(best_place)

        if day_places:
            selected.append({
                "day": day + 1,
                "places": day_places,
                "estimated_sightseeing_hours": round(day_hours, 1)
            })

        if not remaining:
            break

    return selected

def load_destination_records(file_path, destination_id):
    """Load records belonging to a particular destination."""
    records = load_json(file_path)
    return [
        record for record in records
        if record.get("destination_id") == destination_id
    ]



def get_accommodations(destination_id, travel_style):
    records = load_destination_records(
        ACCOMMODATIONS_FILE, destination_id
    )

    preferences = {
        "Budget": ["budget", "mid_range", "comfort", "premium"],
        "Balanced": ["mid_range", "budget", "comfort", "premium"],
        "Comfort": ["comfort", "premium", "mid_range", "budget"],
        "Luxury": ["premium", "comfort", "mid_range", "budget"]
    }

    ranking = preferences.get(
        travel_style, preferences["Balanced"]
    )

    def get_tier(record):
        tier = (
            record.get("stay_category")
            or record.get("recommendation_tier")
            or record.get("category")
        )

        if tier:
            return normalize_text(tier)

        # Fallback for older records without a recommendation tier.
        property_type = normalize_text(
            record.get("property_type")
            or record.get("accommodation_type")
            or ""
        )

        if "hostel" in property_type or "guest_house" in property_type:
            return "budget"

        if "resort" in property_type or "boutique" in property_type:
            return "comfort"

        return "mid_range"

    records.sort(
        key=lambda record: (
            ranking.index(get_tier(record))
            if get_tier(record) in ranking
            else len(ranking)
        )
    )

    return records[:3]




def get_restaurants(destination_id, travel_style):
    records = load_destination_records(
        RESTAURANTS_FILE, destination_id
    )

    preferences = {
        "Budget": ["budget", "mid_range", "comfort", "premium"],
        "Balanced": ["mid_range", "budget", "comfort", "premium"],
        "Comfort": ["comfort", "premium", "mid_range", "budget"],
        "Luxury": ["premium", "comfort", "mid_range", "budget"]
    }

    ranking = preferences.get(
        travel_style, preferences["Balanced"]
    )

    def get_tier(record):
        return normalize_text(
            record.get("budget_category")
            or record.get("recommendation_tier")
            or "unclassified"
        )

    records.sort(
        key=lambda record: (
            ranking.index(get_tier(record))
            if get_tier(record) in ranking
            else len(ranking)
        )
    )

    return records[:3]




def get_transport_data(destination_id, starting_city, travel_style):
    hubs = load_destination_records(
        TRANSPORT_HUBS_FILE, destination_id
    )

    routes = load_destination_records(
        TRANSPORT_ROUTES_FILE, destination_id
    )

    transport_preferences = {
        "Budget": [
            "bus", "train", "shared_taxi",
            "shared_cab", "walking"
        ],
        "Balanced": [
            "train", "bus", "shared_taxi",
            "cab", "flight"
        ],
        "Comfort": [
            "cab", "flight", "train", "bus"
        ],
        "Luxury": [
            "flight", "private_cab", "cab",
            "train", "bus"
        ]
    }

    ranking = transport_preferences.get(
        travel_style, transport_preferences["Balanced"]
    )

    matching_routes = []

    for route in routes:
        origin = (
            route.get("from")
            or route.get("from_location")
            or ""
        )

        if normalize_text(origin) != normalize_text(starting_city):
            continue

        modes = (
            route.get("transport_modes")
            or route.get("mode")
            or []
        )

        if isinstance(modes, str):
            modes = [modes]

        modes = [normalize_text(mode) for mode in modes]

        matching_routes.append((route, modes))

    def route_score(item):
        route, modes = item

        positions = [
            ranking.index(mode)
            for mode in modes
            if mode in ranking
        ]

        return min(positions) if positions else len(ranking)

    matching_routes.sort(key=route_score)

    return {
        "transport_hubs": hubs,
        "available_routes": routes,
        "routes_from_starting_city": [
            route for route, modes in matching_routes
        ][:3]
    }


def generate_itinerary(request):

    # 1. Identify the selected destination.
    destination = find_destination(request.destination)

    if destination is None:
        return {
            "destination": request.destination,
            "message": "Destination not found in the current dataset.",
            "itinerary": []
        }

    destination_id = destination["id"]

    # 2. Load attractions belonging only to that destination.
    attractions = load_attractions()

    matching_attractions = [
        attraction
        for attraction in attractions
        if attraction.get("destination_id") == destination_id
    ]

    if not matching_attractions:
        return {
            "destination": destination["name"],
            "message": (
                "Attraction data is not available "
                "for this destination yet."
            ),
            "itinerary": []
        }

    # 3. Generate the day-wise itinerary.
    itinerary = select_attractions(
        matching_attractions,
        request.trip_days,
        request.interests
    )

    if not itinerary:
        return {
            "destination": destination["name"],
            "message": "No suitable attractions could be scheduled.",
            "itinerary": []
        }

    accommodations = get_accommodations(
        destination_id, request.travel_style
    )

    restaurants = get_restaurants(
        destination_id, request.travel_style
    )

    transport = get_transport_data(
        destination_id,
        request.starting_city,
        request.travel_style
    )
    # 4. Return the structured response.
    return {
        "destination": destination["name"],
        "destination_id": destination_id,
        "starting_city": request.starting_city,
        "travellers": request.travellers,
        "trip_days": request.trip_days,
        "budget_range": request.budget_range,
        "travel_style": request.travel_style,
        "interests": request.interests,
        "itinerary": itinerary,
        "accommodation_recommendations": accommodations,
        "restaurant_recommendations": restaurants,
        "transport": transport,
        "data_note": (
            "Attractions are selected from the curated destination dataset. "
            "Visit durations are estimates. Travel time, opening hours "
            "and live availability are not verified."
        )
    }
