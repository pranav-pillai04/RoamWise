import { Route, Sparkles, Wallet } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "AI-powered itineraries",
    description:
      "Get day-wise travel plans tailored to your interests, travel style and available time.",
  },
  {
    icon: Wallet,
    title: "Budget-aware planning",
    description:
      "Plan smarter with estimated expenses and recommendations that respect your budget.",
  },
  {
    icon: Route,
    title: "Routes that make sense",
    description:
      "Explore your trip on an interactive map with destinations arranged in travel order.",
  },
];

function Features() {
  return (
    <section id="features" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#718d37]">
            TRAVEL, REIMAGINED
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-[#17221b] md:text-4xl">
            A smarter way to see India.
          </h2>
          <p className="mt-4 leading-7 text-gray-500">
            From the first idea to the final stop, RoamWise helps make every
            part of your journey easier.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-3xl border border-gray-100 bg-[#fafbf8] p-8 transition hover:border-[#d5e7a2] hover:shadow-lg"
              >
                <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eff6d9] text-[#536d20]">
                  <Icon size={25} />
                </div>
                <h3 className="text-xl font-bold text-[#17221b]">
                  {feature.title}
                </h3>
                <p className="mt-3 leading-7 text-gray-500">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Features;