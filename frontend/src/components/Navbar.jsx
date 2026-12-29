import { useState } from "react";
import { ArrowRight, Compass, Menu, X } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="relative z-20 border-b border-white/10 bg-[#101b19] text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <a href="#" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#d5f36a] text-[#14201a]">
            <Compass size={21} />
          </div>
          <span className="text-xl font-bold tracking-tight">
            roam<span className="text-[#d5f36a]">wise.</span>
          </span>
        </a>

        <div className="hidden items-center gap-9 text-sm text-white/75 md:flex">
          <a href="#explore" className="transition hover:text-[#d5f36a]">
            Explore
          </a>
          <a href="#how-it-works" className="transition hover:text-[#d5f36a]">
            How it works
          </a>
          <a href="#features" className="transition hover:text-[#d5f36a]">
            Features
          </a>
        </div>

        <a
          href="#plan"
          className="hidden items-center gap-2 rounded-full bg-[#d5f36a] px-5 py-3 text-sm font-semibold text-[#17221b] transition hover:bg-white md:flex"
        >
          Plan your trip <ArrowRight size={16} />
        </a>

        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {menuOpen && (
        <div className="absolute left-0 top-full flex w-full flex-col gap-5 border-t border-white/10 bg-[#101b19] px-6 py-6 text-sm md:hidden">
          <a href="#explore" onClick={() => setMenuOpen(false)}>Explore</a>
          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
          <a href="#plan" onClick={() => setMenuOpen(false)}>Plan your trip</a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;