
import { useEffect, useState } from "react";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Different colours for different days.
const DAY_COLORS = [
  "#789443",
  "#2878B5",
  "#D97736",
  "#8B5CF6",
  "#C05275"
];

// Create numbered, colour-coded markers.
function createDayIcon(day, index) {
  const color = DAY_COLORS[(day - 1) % DAY_COLORS.length];

  return L.divIcon({
    className: "",
    html: `
      <div style="
        background:${color};
        width:30px;
        height:30px;
        border-radius:50% 50% 50% 0;
        transform:rotate(-45deg);
        border:2px solid white;
        box-shadow:0 2px 5px rgba(0,0,0,0.35);
        display:flex;
        align-items:center;
        justify-content:center;
      ">
        <span style="
          color:white;
          font-size:12px;
          font-weight:bold;
          transform:rotate(45deg);
        ">${index + 1}</span>
      </div>
    `,
    iconSize: [30, 30],
    iconAnchor: [15, 30],
    popupAnchor: [0, -30]
  });
}

// Automatically fit the visible attractions.
function FitMapBounds({ places }) {
  const map = useMap();

  useEffect(() => {
    if (!places.length) return;

    const bounds = L.latLngBounds(
      places.map((place) => [
        Number(place.latitude),
        Number(place.longitude)
      ])
    );

    map.fitBounds(bounds, { padding: [40, 40] });
  }, [places, map]);

  return null;
}

function formatDuration(seconds) {
  const minutes = Math.round(seconds / 60);

  if (minutes < 60) {
    return `${minutes} min`;
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  return remainingMinutes
    ? `${hours} hr ${remainingMinutes} min`
    : `${hours} hr`;
}

function formatDistance(meters) {
  return `${(meters / 1000).toFixed(1)} km`;
}

function hasValidCoordinates(place) {
  const lat = place.latitude;
  const lng = place.longitude;

  return (
    lat !== null &&
    lat !== undefined &&
    lng !== null &&
    lng !== undefined &&
    lat !== "" &&
    lng !== "" &&
    Number.isFinite(Number(lat)) &&
    Number.isFinite(Number(lng)) &&
    Number(lat) >= -90 &&
    Number(lat) <= 90 &&
    Number(lng) >= -180 &&
    Number(lng) <= 180
  );
}

export default function ItineraryMap({ itinerary }) {
  const [selectedDay, setSelectedDay] = useState("all");
  const [routeLines, setRouteLines] = useState([]);
  const [routeLoading, setRouteLoading] = useState(false);
  const [routeError, setRouteError] = useState(false);

  const places = itinerary.flatMap((day) =>
    day.places.map((place, index) => ({
      ...place,
      day: day.day,
      placeIndex: index
    }))
  );

  const validPlaces = places.filter(hasValidCoordinates);

  // Fetch road routes and individual leg information.
  useEffect(() => {
    let cancelled = false;

    async function fetchRoutes() {
      setRouteLines([]);
      setRouteError(false);

      const daysWithRoutes = itinerary.filter((day) => {
        const valid = day.places.filter(hasValidCoordinates);

        return valid.length >= 2;
      });

      if (!daysWithRoutes.length) return;

      setRouteLoading(true);

      try {
        const results = await Promise.all(
          daysWithRoutes.map(async (day) => {
            const dayPlaces = day.places.filter(hasValidCoordinates);

            const coordinates = dayPlaces
              .map(
                (place) =>
                  `${Number(place.longitude)},${Number(place.latitude)}`
              )
              .join(";");

            const url =
              `https://router.project-osrm.org/route/v1/driving/${coordinates}` +
              "?overview=full&geometries=geojson&steps=false";

            const response = await fetch(url);

            if (!response.ok) {
              throw new Error("Route request failed");
            }

            const data = await response.json();

            if (data.code !== "Ok" || !data.routes?.length) {
              throw new Error("No road route found");
            }

            const route = data.routes[0];

            return {
              day: day.day,

              positions: route.geometry.coordinates.map(
                ([longitude, latitude]) => [
                  latitude,
                  longitude
                ]
              ),

              legs: route.legs.map((leg, index) => ({
                from: dayPlaces[index].name,
                to: dayPlaces[index + 1].name,
                duration: leg.duration,
                distance: leg.distance
              }))
            };
          })
        );

        if (!cancelled) {
          setRouteLines(results);
        }
      } catch (error) {
        console.error("Road route error:", error);

        if (!cancelled) {
          setRouteError(true);
        }
      } finally {
        if (!cancelled) {
          setRouteLoading(false);
        }
      }
    }

    fetchRoutes();

    return () => {
      cancelled = true;
    };
  }, [itinerary]);

  if (!validPlaces.length) {
    return (
      <div className="rounded-2xl border p-6 text-gray-500">
        Map locations are not available yet.
      </div>
    );
  }

  // Filter attractions and routes by selected day.
  const visiblePlaces =
    selectedDay === "all"
      ? validPlaces
      : validPlaces.filter(
          (place) => place.day === Number(selectedDay)
        );

  const visibleRoutes =
    selectedDay === "all"
      ? routeLines
      : routeLines.filter(
          (route) => route.day === Number(selectedDay)
        );

  const center = [
    Number(validPlaces[0].latitude),
    Number(validPlaces[0].longitude)
  ];

  return (
    <div className="rw-map-container overflow-hidden rounded-2xl">

      {/* Header */}
      <div className="rw-map-header border-b px-5 py-4">
        <h3 className="text-lg font-semibold text-[#edf4eb]">
          Your trip map
        </h3>

        <p className="text-sm text-[#b8c5bc]">
          Explore attractions, road routes and travel times.
        </p>

        <p className="mt-2 text-xs text-gray-500">
          {routeLoading
            ? "Calculating routes and travel times..."
            : routeError
            ? "Unable to load some road routes. Please try again later."
            : `${routeLines.length} day-wise road route(s) loaded.`}
        </p>
      </div>

      {/* Day filter buttons */}
      <div className="rw-map-filters flex flex-wrap gap-2 border-b px-5 py-3">

        <button
          onClick={() => setSelectedDay("all")}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            selectedDay === "all"
              ? "bg-[#789443] text-white"
              : "border border-[#526b58] text-[#d5e2d4] hover:bg-[#304a39]"
          }`}
        >
          All days
        </button>

        {itinerary.map((day) => {
          const color =
            DAY_COLORS[(day.day - 1) % DAY_COLORS.length];

          return (
            <button
              key={day.day}
              onClick={() => setSelectedDay(String(day.day))}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                selectedDay === String(day.day)
                  ? "text-white"
                  : "border border-[#526b58] text-[#d5e2d4] hover:bg-[#304a39]"
              }`}
              style={
                selectedDay === String(day.day)
                  ? { backgroundColor: color }
                  : {}
              }
            >
              Day {day.day}
            </button>
          );
        })}
      </div>

      {/* Interactive map */}
      <MapContainer
        center={center}
        zoom={12}
        scrollWheelZoom={true}
        style={{ height: "450px", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <FitMapBounds places={visiblePlaces} />

        {/* Numbered attraction markers */}
        {visiblePlaces.map((place) => (
          <Marker
            key={`${place.day}-${place.name}`}
            position={[
              Number(place.latitude),
              Number(place.longitude)
            ]}
            icon={createDayIcon(place.day, place.placeIndex)}
          >
            <Popup>
              <strong>{place.name}</strong>
              <br />
              Day {place.day}
              <br />
              {place.estimated_visit_hours} hours estimated
            </Popup>
          </Marker>
        ))}

        {/* Road routes */}
        {visibleRoutes.map((route) => (
          <Polyline
            key={route.day}
            positions={route.positions}
            pathOptions={{
              color: DAY_COLORS[
                (route.day - 1) % DAY_COLORS.length
              ],
              weight: 5,
              opacity: 0.9
            }}
          />
        ))}
      </MapContainer>

      {/* Travel time details */}
      <div className="rw-map-travel-details px-5 py-5">

        <h4 className="mb-4 font-semibold text-[#edf4eb]">
          Travel between attractions
        </h4>

        {visibleRoutes.length === 0 && !routeLoading && (
          <p className="text-sm text-[#b8c5bc]">
            No road travel details are available for this selection.
          </p>
        )}

        {visibleRoutes.map((route) => (
          <div key={route.day} className="mb-5 last:mb-0">

            <h5
              className="mb-3 font-semibold"
              style={{
                color: DAY_COLORS[
                  (route.day - 1) % DAY_COLORS.length
                ]
              }}
            >
              Day {route.day}
            </h5>

            <div className="space-y-3">
              
                {route.legs.map((leg, index) => (
                <div
                    key={index}
                    style={{
                    display: "grid",
                    gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.5fr) minmax(0, 1fr)",
                    alignItems: "center",
                    gap: "16px",
                    padding: "24px",
                    marginBottom: "12px",
                    background: "#edf3e8",
                    border: "1px solid #dce7d5",
                    borderRadius: "16px",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
                    width: "100%",
                    boxSizing: "border-box",
                    }}
                >
                    {/* FROM */}
                    <div style={{ minWidth: 0, textAlign: "left" }}>
                    <p style={{
                        fontSize: "12px",
                        color: "#9ca3af",
                        marginBottom: "8px",
                        textTransform: "uppercase",
                        letterSpacing: "1px",
                        fontWeight: 600,
                    }}>
                        From
                    </p>

                    <h4
                      className="rw-route-location"
                      style={{
                        fontSize: "16px",
                        fontWeight: 600,
                        color: "#1f2937",
                        margin: 0,
                      }}
                    >
                      {leg.from}
                    </h4>
                    </div>

                    {/* ROUTE */}
                    <div style={{
                    minWidth: 0,
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    }}>

                    {/* DISTANCE ABOVE LINE */}
                    <div style={{
                        marginBottom: "14px",
                        padding: "6px 16px",
                        background: "#f3f4f6",
                        borderRadius: "30px",
                        fontSize: "14px",
                        fontWeight: 600,
                        color: "#374151",
                        whiteSpace: "nowrap",
                    }}>
                        🚗 {formatDistance(leg.distance)}
                    </div>

                    {/* HORIZONTAL CONNECTING LINE */}
                    <div style={{
                        display: "flex",
                        alignItems: "center",
                        width: "100%",
                        height: "14px",
                    }}>
                        <div style={{
                        width: "12px",
                        height: "12px",
                        borderRadius: "50%",
                        background: "#263b32",
                        flexShrink: 0,
                        }} />

                        <div style={{
                        flex: 1,
                        height: "3px",
                        background: "#8b9b91",
                        minWidth: "30px",
                        }} />

                        <div style={{
                        width: "12px",
                        height: "12px",
                        borderRadius: "50%",
                        border: "3px solid #263b32",
                        background: "#ffffff",
                        boxSizing: "border-box",
                        flexShrink: 0,
                        }} />
                    </div>

                    {/* DURATION BELOW LINE */}
                    <div style={{
                        marginTop: "14px",
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        whiteSpace: "nowrap",
                    }}>
                        <span style={{
                        fontSize: "16px",
                        fontWeight: 700,
                        color: "#1f2937",
                        }}>
                        {formatDuration(leg.duration)}
                        </span>

                        <span style={{
                        fontSize: "13px",
                        color: "#6b7280",
                        }}>
                        estimated drive
                        </span>
                    </div>
                    </div>

                    {/* TO */}
                    <div style={{ minWidth: 0, textAlign: "right" }}>
                    <p style={{
                        fontSize: "12px",
                        color: "#9ca3af",
                        marginBottom: "8px",
                        textTransform: "uppercase",
                        letterSpacing: "1px",
                        fontWeight: 600,
                    }}>
                        To
                    </p>

                    <h4
                      className="rw-route-location"
                      style={{
                        fontSize: "16px",
                        fontWeight: 600,
                        color: "#1f2937",
                        margin: 0,
                      }}
                    >
                      {leg.to}
                    </h4>
                    </div>
                </div>
                ))}


            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
