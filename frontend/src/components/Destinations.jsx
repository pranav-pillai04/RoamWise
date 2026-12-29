import { useState } from "react";
import { destinations } from "../data/destinations";

function Destinations() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    "Mountains",
    "Beaches",
    "Nature",
    "Adventure",
    "Heritage",
  ];

  const filteredDestinations =
    activeCategory === "All"
      ? destinations
      : destinations.filter(
          (destination) => destination.category === activeCategory
        );

  return (
    <section id="explore" className="bg-[#f8f9f5] px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#718d37]">
              FIND YOUR INSPIRATION
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-[#17221b] md:text-4xl">
              Places worth the journey.
            </h2>
            <p className="mt-3 text-gray-500">
              Explore incredible destinations across India.
            </p>
          </div>
          <span className="text-sm font-medium text-gray-500">
            {filteredDestinations.length} destinations
          </span>
        </div>

        <div className="mb-9 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                activeCategory === category
                  ? "bg-[#17221b] text-white"
                  : "border border-gray-200 bg-white text-gray-600 hover:border-[#829c49]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredDestinations.map((destination) => (
            <article
              key={destination.id}
              className="group overflow-hidden rounded-3xl bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="relative h-60 overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#17221b] backdrop-blur">
                  {destination.category}
                </span>
              </div>

              <div className="p-5">
                <h3 className="text-xl font-bold text-[#17221b]">
                  {destination.name}
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  {destination.state}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4 text-sm text-gray-500">
                  <span>{destination.days}</span>
                  <span className="font-semibold text-[#536d20]">
                    ₹{destination.budget.toLocaleString("en-IN")}*
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-xs text-gray-400">
          *Indicative starting estimates per person. Actual trip costs vary.
        </p>
      </div>
    </section>
  );
}

export default Destinations;