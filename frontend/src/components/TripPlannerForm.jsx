import { destinations } from "../data/destinations";
import { ArrowRight, Sparkles } from "lucide-react";

function TripPlannerForm({
  formData,
  updateField,
  toggleInterest,
  interests,
  handleSubmit,
  loading,
  error,
}) {
  return (
    // Paste the original <form>...</form> JSX here
    <form
        onSubmit={handleSubmit}
        className="rw-planner rounded-3xl border border-gray-100 bg-white p-6 shadow-xl md:p-10"
      >
        <div className="mb-9 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#eff6d9] !text-[#536d20]">
              <Sparkles size={23} />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#17221b]">
                Plan your next adventure
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Tell us what you're looking for. We'll handle the planning.
              </p>
            </div>
          </div>

          <span className="rounded-full bg-[#f1f4eb] px-4 py-2 text-xs font-semibold !text-[#536d20]">
            YOUR PERSONAL TRIP PLANNER
          </span>
        </div>

        {/* Starting city and destination */}
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Starting city *
            </label>

            <input
              required
              type="text"
              placeholder="e.g. Pune, Mumbai, Delhi"
              value={formData.startingCity}
              onChange={(e) =>
                updateField("startingCity", e.target.value)
              }
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#829c49] focus:ring-2 focus:ring-[#829c49]/10"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Where do you want to go? *
            </label>

            <select
              required
              value={formData.destination}
              onChange={(e) =>
                updateField("destination", e.target.value)
              }
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#829c49] focus:ring-2 focus:ring-[#829c49]/10"
            >
              <option value="">Choose a destination</option>

              {destinations.map((destination) => (
                <option key={destination.id} value={destination.name}>
                  {destination.name}, {destination.state}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Travel dates */}
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Departure date *
            </label>

            <input
              required
              type="date"
              min={new Date().toISOString().split("T")[0]}
              value={formData.startDate}
              onChange={(e) =>
                updateField("startDate", e.target.value)
              }
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#829c49]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Return date *
            </label>

            <input
              required
              type="date"
              min={
                formData.startDate ||
                new Date().toISOString().split("T")[0]
              }
              value={formData.endDate}
              onChange={(e) =>
                updateField("endDate", e.target.value)
              }
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#829c49]"
            />
          </div>
        </div>

        {/* Travellers and budget */}
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Number of travellers *
            </label>

            <select
              value={formData.travellers}
              onChange={(e) =>
                updateField("travellers", e.target.value)
              }
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#829c49]"
            >
              {Array.from({ length: 20 }, (_, i) => i + 1).map(
                (number) => (
                  <option key={number} value={number}>
                    {number} {number === 1 ? "traveller" : "travellers"}
                  </option>
                )
              )}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Total trip budget (₹) *
            </label>

            <select
              required
              value={formData.budget}
              onChange={(e) => updateField("budget", e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#829c49]"
            >
              <option value="">Select your budget</option>
              <option value="5000">Under ₹5,000</option>
              <option value="10000">₹5,000 – ₹10,000</option>
              <option value="20000">₹10,000 – ₹20,000</option>
              <option value="30000">₹20,000 – ₹30,000</option>
              <option value="50000">₹30,000 – ₹50,000</option>
              <option value="50000+">Above ₹50,000</option>
            </select>
          </div>
        </div>

        {/* Travel style */}
        <div className="mt-8">
          <label className="mb-3 block text-sm font-semibold text-gray-700">
            Preferred travel style
          </label>

          <div className="flex flex-wrap gap-3">
            {["Budget", "Balanced", "Comfort", "Luxury"].map((style) => (
              <button
                key={style}
                type="button"
                onClick={() => updateField("travelStyle", style)}
                className={`rounded-full border px-5 py-2.5 text-sm font-medium transition ${
                  formData.travelStyle === style
                    ? "border-[#17221b] bg-[#17221b] text-white"
                    : "border-gray-200 text-gray-600 hover:border-[#829c49]"
                }`}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        {/* Interests */}
        <div className="mt-8">
          <label className="mb-3 block text-sm font-semibold text-gray-700">
            What interests you? (Select multiple)
          </label>

          <div className="flex flex-wrap gap-3">
            {interests.map((interest) => (
              <button
                key={interest}
                type="button"
                onClick={() => toggleInterest(interest)}
                className={`rounded-full border px-4 py-2.5 text-sm font-medium transition ${
                  formData.interests.includes(interest)
                    ? "border-[#829c49] bg-[#eff6d9] !text-[#536d20]"
                    : "border-gray-200 text-gray-600 hover:border-[#829c49]"
                }`}
              >
                {interest}
                {formData.interests.includes(interest) && " ✓"}
              </button>
            ))}
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Submit */}
        <div className="mt-10 border-t border-gray-100 pt-7">
          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-3 rounded-2xl bg-[#17221b] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#344b35] disabled:cursor-not-allowed disabled:opacity-60 md:w-auto"
          >
            <Sparkles size={18} />
            {loading ? "Generating your itinerary..." : "Generate my travel plan"}
            {!loading && <ArrowRight size={18} />}
          </button>
        </div>
      </form>
  );
}

export default TripPlannerForm;