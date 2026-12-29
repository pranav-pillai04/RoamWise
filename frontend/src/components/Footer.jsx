function Footer() {
  return (
    <footer className="bg-[#101b19] px-6 py-12 text-white">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 border-b border-white/10 pb-10 md:flex-row">
        <div>
          <a href="#" className="text-2xl font-bold">
            roam<span className="text-[#d5f36a]">wise.</span>
          </a>
          <p className="mt-3 max-w-sm text-sm leading-6 text-white/55">
            Discover more. Plan smarter. Travel better.
            Your next Indian adventure starts here.
          </p>
        </div>

        <div className="flex flex-wrap gap-8 text-sm text-white/65">
          <a href="#explore" className="hover:text-[#d5f36a]">Explore</a>
          <a href="#features" className="hover:text-[#d5f36a]">Features</a>
          <a href="#how-it-works" className="hover:text-[#d5f36a]">How it works</a>
          <a href="#plan" className="hover:text-[#d5f36a]">Plan a trip</a>
        </div>
      </div>

      <div className="mx-auto max-w-7xl pt-7 text-xs text-white/40">
        © {new Date().getFullYear()} RoamWise. Made for curious travellers.
      </div>
    </footer>
  );
}

export default Footer;