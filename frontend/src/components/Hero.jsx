import { ArrowRight, Sparkles } from "lucide-react";

function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#101b19] text-white">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-45"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=2000&q=90')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#101b19] via-[#101b19]/85 to-[#101b19]/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#101b19] via-transparent to-transparent" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pb-28 pt-24 md:grid-cols-[1.15fr_0.85fr] md:pb-36 md:pt-32">
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#d5f36a]/30 bg-[#d5f36a]/10 px-4 py-2 text-xs font-medium text-[#d5f36a]">
            <Sparkles size={14} />
            YOUR NEXT ADVENTURE STARTS HERE
          </div>

          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            Less planning.
            <br />
            <span className="text-[#d5f36a]">More exploring.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-white/70 md:text-lg">
            Discover India differently. Let AI build personalized itineraries,
            optimize your budget and find routes worth travelling.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#plan"
              className="inline-flex items-center gap-3 rounded-full bg-[#d5f36a] px-7 py-4 text-sm font-bold text-[#17221b] transition hover:-translate-y-1 hover:bg-white"
            >
              Start planning <ArrowRight size={18} />
            </a>
            <a
              href="#explore"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-4 text-sm font-semibold transition hover:bg-white/10"
            >
              Explore destinations
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-8 text-sm text-white/65">
            <div>
              <p className="text-2xl font-semibold text-white">AI</p>
              <p>Personalized plans</p>
            </div>
            <div className="h-11 w-px bg-white/20" />
            <div>
              <p className="text-2xl font-semibold text-white">India</p>
              <p>Made for explorers</p>
            </div>
            <div className="h-11 w-px bg-white/20" />
            <div>
              <p className="text-2xl font-semibold text-white">₹</p>
              <p>Budget-conscious trips</p>
            </div>
          </div>
        </div>

        <div className="hidden justify-center md:flex">
          <div className="relative w-full max-w-sm rounded-[2rem] border border-white/20 bg-white/10 p-4 shadow-2xl backdrop-blur-md">
            <div
              className="h-[390px] overflow-hidden rounded-[1.5rem] bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85')",
              }}
            />
            <div className="absolute bottom-9 left-9 right-9 rounded-2xl border border-white/30 bg-[#17221b]/85 p-5 backdrop-blur-lg">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#d5f36a]">YOUR NEXT ESCAPE</span>
                <Sparkles size={17} className="text-[#d5f36a]" />
              </div>
              <h3 className="mt-2 text-2xl font-semibold">Find your somewhere.</h3>
              <p className="mt-1 text-sm text-white/65">
                Your journey, thoughtfully planned.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;