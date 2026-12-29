
def compare_transport_options(request):
    results = []

    # These weights determine how much cost and journey time
    # influence the recommendation.
    style_weights = {
        "Budget": {"cost": 0.75, "time": 0.25},
        "Balanced": {"cost": 0.55, "time": 0.45},
        "Comfort": {"cost": 0.35, "time": 0.65},
        "Luxury": {"cost": 0.20, "time": 0.80}
    }

    weights = style_weights[request.travel_style]

    for option in request.options:
        total_cost = sum(
            leg.estimated_group_cost
            for leg in option.legs
        )

        total_duration = sum(
            leg.duration_hours
            for leg in option.legs
        )

        # Add a transfer allowance of 1 hour between consecutive legs.
        transfer_hours = max(0, len(option.legs) - 1)

        total_duration += transfer_hours

        results.append({
            "option_name": option.option_name,
            "legs": [
                leg.model_dump()
                for leg in option.legs
            ],
            "number_of_transfers": len(option.legs) - 1,
            "estimated_group_cost": round(total_cost),
            "estimated_per_person_cost": round(
                total_cost / request.travellers
            ),
            "estimated_duration_hours": round(
                total_duration, 2
            ),
            "comfort_level": option.comfort_level
        })

    # Normalize cost and duration so they can be compared fairly.
    min_cost = min(item["estimated_group_cost"] for item in results)
    max_cost = max(item["estimated_group_cost"] for item in results)

    min_time = min(item["estimated_duration_hours"] for item in results)
    max_time = max(item["estimated_duration_hours"] for item in results)

    def normalized_score(value, minimum, maximum):
        if maximum == minimum:
            return 100.0

        return 100 * (maximum - value) / (maximum - minimum)

    for item in results:
        cost_score = normalized_score(
            item["estimated_group_cost"],
            min_cost,
            max_cost
        )

        time_score = normalized_score(
            item["estimated_duration_hours"],
            min_time,
            max_time
        )

        final_score = (
            cost_score * weights["cost"]
            + time_score * weights["time"]
        )

        item["recommendation_score"] = round(final_score, 2)

    results.sort(
        key=lambda item: item["recommendation_score"],
        reverse=True
    )

    return {
        "starting_city": request.starting_city,
        "destination": request.destination,
        "travellers": request.travellers,
        "travel_style": request.travel_style,
        "options_compared": len(results),
        "recommended_option": results[0],
        "all_options": results,
        "data_status": (
            "User-supplied estimates. No live availability "
            "or confirmed fares have been checked."
        )
    }
