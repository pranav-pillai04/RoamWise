import {
  ArrowRight,
  MapPin,
  Hotel,
  Utensils,
  Route,
  Plane,
  Train,
  Bus,
  Car,
} from "lucide-react";

import ItineraryMap from "./ItineraryMap";
import AIGuide from "./AIGuide";

function ItineraryResults({ itinerary }) {
  return (
    <>
      {itinerary && (
        <section className="rw-itinerary mt-10 rounded-3xl border p-6 shadow-xl md:p-10">
          <div className="mb-8">
            <p className="text-xs font-bold tracking-[0.2em] text-[#718d37]">
              YOUR PERSONALIZED PLAN
            </p>

            <h2 className="mt-2 text-3xl font-bold text-[#f4f7f2]">
              Your {itinerary.trip_days}-day trip to {itinerary.destination}
            </h2>

            <p className="mt-2 text-sm text-[#b8c5bc]">
              Starting from {itinerary.starting_city} ·{" "}
              {itinerary.travellers} travellers ·{" "}
              {itinerary.travel_style} travel
            </p>
          </div>

          <div className="mb-8">
            <ItineraryMap itinerary={itinerary.itinerary} />
          </div>

          <div className="space-y-6">
            {itinerary.itinerary.map((day) => (
              <div
                key={day.day}
                className="rw-day-card rounded-2xl border p-5"
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-xl font-bold text-[#f4f7f2]">
                    Day {day.day}
                  </h3>

                  <span className="rounded-full bg-[#eff6d9] px-3 py-1.5 text-xs font-semibold text-[#536d20]">
                    {day.estimated_sightseeing_hours} hours of sightseeing
                  </span>
                </div>

                <div className="space-y-3">
                  {day.places.map((place) => (
                    <div
                      key={place.id}
                      className="rw-place-card flex items-start gap-3 rounded-xl p-4"
                    >
                      <MapPin
                        size={19}
                        className="mt-1 shrink-0 text-[#718d37]"
                      />

                      <div>
                        <h4 className="font-semibold text-[#edf4eb]">
                          {place.name}
                        </h4>

                        <p className="mt-1 text-sm text-[#c1d0c4]">
                          {place.description}
                        </p>

                        <p className="mt-2 text-xs font-medium text-[#b5c98e]">
                          Estimated visit: {place.estimated_visit_hours} hours
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          
          {/* Accommodation recommendations */}
          <div className="mt-10">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-[#eff6d9] p-3 text-[#536d20]">
                <Hotel size={22} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#17221b]">
                  Where to stay
                </h3>
                <p className="text-sm text-gray-500">
                  Accommodation suggestions for your trip
                </p>
              </div>
            </div>

            {itinerary.accommodation_recommendations?.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {itinerary.accommodation_recommendations.map((stay) => (
                  <div
                    key={stay.id}
                    className="rw-recommendation-card rounded-2xl border p-5"
                  >
                    <h4 className="font-semibold text-[#edf4eb]">
                      {stay.name}
                    </h4>

                    <p className="mt-2 text-sm capitalize text-[#b5c98e]">
                      {(stay.stay_category || stay.category || stay.property_type || "Accommodation")
                        .replaceAll("_", " ")}
                    </p>

                    <p className="mt-2 text-sm text-[#c1d0c4]">
                      {stay.area || stay.address || "Location details unavailable"}
                    </p>

                    {stay.verified_amenities?.length > 0 && (
                      <div className="mt-3">
                        <p className="text-xs font-semibold text-gray-600">
                          Amenities
                        </p>
                        <p className="mt-1 text-sm text-gray-500">
                          {stay.verified_amenities.slice(0, 4).join(" · ")}
                        </p>
                      </div>
                    )}

                    {stay.booking_url && (
                      <a
                        href={stay.booking_url}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#b5c98e] hover:underline"
                      >
                        View property <ArrowRight size={15} />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="rounded-xl bg-[#f8f9f5] p-4 text-sm text-gray-500">
                No accommodation recommendations available.
              </p>
            )}
          </div>

          {/* Restaurant recommendations */}
          <div className="mt-10">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-[#eff6d9] p-3 text-[#536d20]">
                <Utensils size={22} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#17221b]">
                  Where to eat
                </h3>
                <p className="text-sm text-gray-500">
                  Food and restaurant suggestions
                </p>
              </div>
            </div>

            {itinerary.restaurant_recommendations?.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {itinerary.restaurant_recommendations.map((restaurant) => (
                  <div
                    key={restaurant.id}
                    className="rw-recommendation-card rounded-2xl border p-5"
                  >
                    <h4 className="font-semibold text-[#17221b]">
                      {restaurant.name}
                    </h4>

                    <p className="mt-2 text-sm capitalize text-[#718d37]">
                      {(restaurant.budget_category || restaurant.category || "Restaurant")
                        .replaceAll("_", " ")}
                    </p>

                    {restaurant.cuisine && (
                      <p className="mt-2 text-sm text-gray-600">
                        {Array.isArray(restaurant.cuisine)
                          ? restaurant.cuisine.join(" · ")
                          : restaurant.cuisine}
                      </p>
                    )}

                    <p className="mt-2 text-sm text-gray-500">
                      {restaurant.area || restaurant.address || "Location details unavailable"}
                    </p>

                    {restaurant.suitable_for?.length > 0 && (
                      <p className="mt-3 text-xs text-gray-500">
                        Suitable for: {restaurant.suitable_for.join(", ")}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="rounded-xl bg-[#f8f9f5] p-4 text-sm text-gray-500">
                No restaurant recommendations available.
              </p>
            )}
          </div>

          {/* Transport details */}
          <div className="mt-10">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-[#eff6d9] p-3 text-[#536d20]">
                <Route size={22} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#17221b]">
                  Getting there and around
                </h3>
                <p className="text-sm text-gray-500">
                  Transport hubs and available routes
                </p>
              </div>
            </div>

            {itinerary.transport && (
              <>
                {/* Routes from starting city */}
                <div className="mb-6">
                  <h4 className="mb-3 font-semibold text-[#17221b]">
                    Routes from {itinerary.starting_city}
                  </h4>

                  {itinerary.transport.routes_from_starting_city?.length > 0 ? (
                    <div className="space-y-3">
                      {itinerary.transport.routes_from_starting_city.map(
                        (route, index) => {
                          const origin =
                            route.from || route.from_location || "Starting point";
                          const destination =
                            route.to || route.to_location || itinerary.destination;

                          const modes = route.transport_modes || route.mode || [];

                          const modeText = (Array.isArray(modes) ? modes : [modes])
                            .map((mode) =>
                              mode.replaceAll("_", " ").replace(/\b\w/g, (char) => char.toUpperCase())
                            )
                            .join(", ");
                          const distance =
                            route.distance_km ?? route.distance;
                          const duration =
                            route.duration_hours ?? route.duration;

                          return (
                            <div
                              key={route.id || index}
                              className="rw-route-card rounded-xl p-4"
                            >
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-semibold !text-[#17221b]">
                                  {origin}
                                </span>
                                <ArrowRight
                                  size={16}
                                  className="text-[#718d37]"
                                />
                                <span className="font-semibold !text-[#17221b]">
                                  {destination}
                                </span>
                              </div>

                              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-500">
                                {modeText && <span>Mode: {modeText}</span>}
                                {distance != null && (
                                  <span>Distance: {distance} km</span>
                                )}
                                {duration != null && (
                                  <span>Duration: {duration} hours</span>
                                )}
                              </div>
                            </div>
                          );
                        }
                      )}
                    </div>
                  ) : (
                    <p className="rounded-xl bg-[#f8f9f5] p-4 text-sm text-gray-500">
                      Route informations displayed in the below Master Guide ⬇️
                    </p>
                  )}
                </div>

                {/* Transport hubs */}
                <div>
                  <h4 className="mb-3 font-semibold text-[#17221b]">
                    Nearby transport hubs
                  </h4>

                  {itinerary.transport.transport_hubs?.length > 0 ? (
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {itinerary.transport.transport_hubs.map((hub) => {
                        const hubType = (
                          hub.hub_type || hub.type || "Transport hub"
                        ).toLowerCase();

                        const HubIcon = hubType.includes("airport")
                          ? Plane
                          : hubType.includes("rail")
                          ? Train
                          : hubType.includes("bus")
                          ? Bus
                          : Car;

                        return (
                          <div
                            key={hub.id}
                            className="flex items-start gap-3 rounded-xl border border-gray-200 p-4"
                          >
                            <HubIcon
                              size={19}
                              className="mt-1 shrink-0 text-[#718d37]"
                            />
                            <div>
                              <p className="font-medium text-[#17221b]">
                                {hub.name}
                              </p>
                              <p className="mt-1 text-xs capitalize text-gray-500">
                                {hubType.replaceAll("_", " ")}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="rounded-xl bg-[#f8f9f5] p-4 text-sm text-gray-500">
                      Transport hub information is not available.
                    </p>
                  )}
                </div>
              </>
            )}
          </div>

          <p className="mt-6 text-xs leading-6 text-gray-500">
            {itinerary.data_note}
          </p>
          {itinerary.ai_guide && (
            <section className="rw-ai-panel mt-10 rounded-2xl border p-6 md:p-8">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-[#f4f7f2]">
                  The {itinerary.destination} Experience
                </h2>
                <p className="mt-2 text-sm text-[#b8c5bc]">
                  Your personalized journey, thoughtfully crafted by RoamWise AI.
                </p>
              </div>

              <AIGuide content={itinerary.ai_guide} />
            </section>
          )}
        </section>
      )}
    </>
  );
}

export default ItineraryResults;