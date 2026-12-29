import { useState } from "react";
import { destinations } from "../data/destinations";
import { generateItinerary } from "../services/itineraryService";
import AIGuide from "./AIGuide";
import ItineraryMap from "./ItineraryMap";
import TripPlannerForm from "./TripPlannerForm";
import ItineraryResults from "./ItineraryResults";

import {
  ArrowRight,
  MapPin,
  Sparkles,
  Route,
  Hotel,
  Utensils,
  Train,
  Bus,
  Plane,
  Car,
} from "lucide-react";


function TripPlanner() {
  const [formData, setFormData] = useState({
    startingCity: "",
    destination: "",
    startDate: "",
    endDate: "",
    travellers: "2",
    budget: "",
    travelStyle: "Balanced",
    interests: [],
  });

  const [loading, setLoading] = useState(false);
  const [itinerary, setItinerary] = useState(null);
  const [error, setError] = useState("");

  const interests = [
    "Nature",
    "Adventure",
    "Beaches",
    "Mountains",
    "Food",
    "Culture",
    "Heritage",
    "Shopping",
    "Photography",
    "Wildlife",
    "History",
  ];

  const updateField = (field, value) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setItinerary(null);
    setError("");
  };

  const toggleInterest = (interest) => {
    setFormData((previous) => ({
      ...previous,
      interests: previous.interests.includes(interest)
        ? previous.interests.filter((item) => item !== interest)
        : [...previous.interests, interest],
    }));

    setItinerary(null);
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setItinerary(null);

    if (
      !formData.startingCity.trim() ||
      !formData.destination ||
      !formData.startDate ||
      !formData.endDate ||
      !formData.budget
    ) {
      setError("Please complete all required fields.");
      return;
    }

    if (new Date(formData.endDate) <= new Date(formData.startDate)) {
      setError("Your return date must be after your departure date.");
      return;
    }

    // Count both departure and return dates.
    const start = new Date(`${formData.startDate}T00:00:00`);
    const end = new Date(`${formData.endDate}T00:00:00`);

    const tripDays =
      Math.round((end - start) / (1000 * 60 * 60 * 24)) + 1;

    if (tripDays > 30) {
      setError("Please select a trip duration of 30 days or less.");
      return;
    }

    const requestData = {
      starting_city: formData.startingCity.trim(),
      destination: formData.destination,
      travellers: Number(formData.travellers),
      trip_days: tripDays,
      budget_range: formData.budget,
      travel_style: formData.travelStyle,
      interests: formData.interests,
      travel_month: start.toLocaleString("en-IN", {
        month: "long",
      }),
    };

    try {
      setLoading(true);

      const result = await generateItinerary(requestData);

      if (!result.itinerary || result.itinerary.length === 0) {
        setError(
          result.message ||
            "We don't have enough attraction data for this destination yet."
        );
        return;
      }

      setItinerary(result);
    } catch (err) {
      setError(
        err.message ||
          "Something went wrong while generating your itinerary."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="plan"
      className="rw-planning-area relative z-10 mx-auto -mt-12 max-w-7xl px-6 pb-20"
    >
    
    <TripPlannerForm
    formData={formData}
    updateField={updateField}
    toggleInterest={toggleInterest}
    interests={interests}
    handleSubmit={handleSubmit}
    loading={loading}
    error={error}
    />
      

      {/* Generated itinerary */}
      <ItineraryResults itinerary={itinerary} />
    </section>
  );
}

export default TripPlanner;