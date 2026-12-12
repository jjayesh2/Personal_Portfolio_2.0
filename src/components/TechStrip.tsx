import { TECHNOLOGIES } from '../data/tech';
import { SlidingTrack } from './SlidingTrack';

function TechPillRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <>
      {TECHNOLOGIES.map((tech) => {
        const Icon = tech.icon;
        return (
          <div
            key={`${tech.name}-${hidden ? 'dup' : 'main'}`}
            className="flex h-10 shrink-0 items-center gap-2.5 border border-[#ff1e42]/30 bg-[#0d0a0c] px-4 font-mono text-xs tracking-wide text-[#f4eff1] transition-colors hover:border-[#ff1e42]"
          >
            {Icon ? <Icon className="h-4 w-4 text-[#ff526f]" aria-hidden="true" /> : null}
            <span>{tech.name}</span>
          </div>
        );
      })}
    </>
  );
}

export function TechStrip() {
  return (
    <section aria-labelledby="tech-strip-heading" className="py-6">
      <div className="mb-3 flex items-center justify-between px-1">
        <h2
          id="tech-strip-heading"
          className="font-mono text-xs tracking-widest text-[#ff526f] uppercase"
        >
          SYS // TECHNOLOGIES
        </h2>
        <span className="font-mono text-[11px] text-[#b3a6ab]">
          {TECHNOLOGIES.length} CORE TOOLS
        </span>
      </div>
      <div className="border-y border-[#ff1e42]/25 bg-[#0a0709]/80 py-3">
        <SlidingTrack
          durationSeconds={72}
          ariaLabel="Technologies sliding list"
          duplicateChildren={<TechPillRow hidden />}
        >
          <TechPillRow />
        </SlidingTrack>
      </div>
    </section>
  );
}
