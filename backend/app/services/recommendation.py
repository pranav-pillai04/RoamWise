
import json
from pathlib import Path

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity


DATA_FILE = (
    Path(__file__).resolve().parents[1]
    / "data"
    / "destinations.json"
)


def load_destinations():
    with open(DATA_FILE, "r", encoding="utf-8") as file:
        return json.load(file)


DESTINATIONS = load_destinations()


def build_destination_text(destination):
    categories = " ".join(destination["categories"])
    description = destination["description"]

    return f"{destination['name']} {categories} {description}"


# Prepare the destination text corpus once when the service loads.
DESTINATION_TEXTS = [
    build_destination_text(destination)
    for destination in DESTINATIONS
]

vectorizer = TfidfVectorizer(
    stop_words="english",
    ngram_range=(1, 2)
)

DESTINATION_MATRIX = vectorizer.fit_transform(DESTINATION_TEXTS)


def recommend_destinations(
    interests: list[str],
    travel_month: str | None = None,
    top_n: int = 5
):
    if not interests:
        return []

    # Convert selected interests into a search query.
    user_query = " ".join(interests)

    user_vector = vectorizer.transform([user_query])

    # Calculate similarity between user interests and destinations.
    similarity_scores = cosine_similarity(
        user_vector,
        DESTINATION_MATRIX
    ).flatten()

    recommendations = []

    for index, destination in enumerate(DESTINATIONS):
        score = float(similarity_scores[index])

        # Give a small bonus when the month matches the destination's
        # recommended seasons. This is a heuristic, not a weather forecast.
        season_match = False

        if travel_month:
            season_match = (
                travel_month.strip().title()
                in destination["best_seasons"]
            )

        final_score = score + (0.10 if season_match else 0)

        recommendations.append({
            "id": destination["id"],
            "name": destination["name"],
            "state": destination["state"],
            "categories": destination["categories"],
            "description": destination["description"],
            "latitude": destination["latitude"],
            "longitude": destination["longitude"],
            "interest_similarity": round(score, 4),
            "season_match": season_match,
            "recommendation_score": round(final_score, 4)
        })

    recommendations.sort(
        key=lambda item: item["recommendation_score"],
        reverse=True
    )

    return recommendations[:top_n]
