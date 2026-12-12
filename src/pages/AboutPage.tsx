import { IDENTITY } from '../data/content';
import { AboutSection } from '../components/sections/AboutSection';

export function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="mb-10">
        <p className="font-mono text-xs tracking-widest text-[#ff526f] uppercase">
          PROFILE // SYSTEM OVERVIEW
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#f4eff1] uppercase sm:text-4xl">
          About {IDENTITY.fullName}
        </h1>
      </header>

      <AboutSection />
    </div>
  );
}
