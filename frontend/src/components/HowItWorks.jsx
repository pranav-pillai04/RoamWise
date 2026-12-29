import { Search, MapPin, Plane } from "lucide-react";
function HowItWorks() {
  const steps = [
    ["01", "Share your preferences", "Choose your destination, budget and travel interests."],
    ["02", "Let AI plan your trip", "Get a personalized itinerary with practical recommendations."],
    ["03", "Explore with confidence", "Review your budget and visualize your journey on a map."],
  ];

  return (
    <section id="how-it-works" className="bg-[#f1f4eb] px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-xl">
          <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#718d37]">
            SIMPLE BY DESIGN
          </p>
          <h2 className="text-3xl font-semibold text-[#17221b] md:text-4xl">
            Three steps to your next adventure.
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {steps.map(([number, title, description]) => (
            <div key={number} className="rounded-3xl bg-white p-8">
              <span className="text-sm font-bold text-[#829c49]">{number}</span>
              <h3 className="mt-8 text-xl font-bold text-[#17221b]">{title}</h3>
              <p className="mt-3 leading-7 text-gray-500">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;