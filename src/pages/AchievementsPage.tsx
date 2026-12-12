import { AchievementsSection } from '../components/sections/AchievementsSection';

export function AchievementsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="mb-10">
        <p className="font-mono text-xs tracking-widest text-[#ff526f] uppercase">
          TIMELINE // COMPETITIONS &amp; BOOTCAMP
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#f4eff1] uppercase sm:text-4xl">
          Achievements
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#b3a6ab] sm:text-base">
          Hackathon and national bootcamp milestones ordered newest first, paired with LinkedIn
          post screenshots.
        </p>
      </header>

      <AchievementsSection />
    </div>
  );
}
