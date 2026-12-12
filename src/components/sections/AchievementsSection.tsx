import { useState } from 'react';
import { FaGithub } from 'react-icons/fa';
import { ACHIEVEMENTS } from '../../data/content';
import { HudFrame } from '../HudFrame';
import { HudReveal } from '../HudReveal';
import { LinkedInPostRow } from '../LinkedInPostRow';

export function AchievementsSection() {
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  return (
    <div>
      <HudReveal>
        <section aria-labelledby="timeline-heading">
          <h2 id="timeline-heading" className="sr-only">
            Hackathon and bootcamp timeline
          </h2>
          <ol className="relative space-y-6 border-l border-[#ff1e42]/35 pl-6 sm:pl-8">
            {ACHIEVEMENTS.map((item) => {
              const isHighlighted = highlightedId === item.id;
              return (
                <li key={item.id} id={item.id} className="relative scroll-mt-24">
                  <span
                    aria-hidden="true"
                    className="hud-pulse-glow absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-[#ff1e42] bg-[#070709] sm:-left-[39px]"
                  />
                  <HudFrame
                    className={`p-5 sm:p-6 ${
                      isHighlighted ? 'border-[#ff1e42] bg-[#170b10]' : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="border border-[#ff1e42]/45 bg-[#ff1e42]/15 px-2.5 py-0.5 font-mono text-[11px] text-[#ff526f] uppercase">
                          {item.category}
                        </span>
                        <span className="font-mono text-xs text-[#b3a6ab]">{item.date}</span>
                      </div>

                      {item.repoUrl ? (
                        <a
                          href={item.repoUrl}
                          target="_blank"
                          rel="me noopener"
                          className="inline-flex items-center gap-1.5 font-mono text-xs text-[#ff526f] hover:underline"
                        >
                          <FaGithub className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Project Repo</span>
                        </a>
                      ) : null}
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold text-[#f4eff1]">
                      {item.event}
                    </h3>

                    <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
                      <div>
                        <dt className="font-mono text-[11px] text-[#ff526f] uppercase">Result</dt>
                        <dd className="mt-0.5 text-[#f4eff1]">{item.result}</dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[11px] text-[#ff526f] uppercase">My role</dt>
                        <dd className="mt-0.5 text-[#d7cdd1]">{item.role}</dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[11px] text-[#ff526f] uppercase">Project</dt>
                        <dd className="mt-0.5 text-[#d7cdd1]">
                          {item.project ?? 'Pending confirmation'}
                        </dd>
                      </div>
                    </dl>
                  </HudFrame>
                </li>
              );
            })}
          </ol>
        </section>
      </HudReveal>

      <HudReveal delay={0.05}>
        <LinkedInPostRow onSelectAchievement={(id) => setHighlightedId(id)} />
      </HudReveal>
    </div>
  );
}
