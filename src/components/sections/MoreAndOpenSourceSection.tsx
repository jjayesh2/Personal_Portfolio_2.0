import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import { MORE_PROJECTS, OPEN_SOURCE } from '../../data/content';
import { HudFrame } from '../HudFrame';
import { HudReveal } from '../HudReveal';

export function MoreAndOpenSourceSection() {
  return (
    <div className="space-y-12">
      {/* Open Source Contribution */}
      <HudReveal>
        <section aria-labelledby="open-source-heading">
          <HudFrame label="OPEN SOURCE // LFX MENTORSHIP FALL 2026 APPLICATION" className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2
                  id="open-source-heading"
                  className="font-display text-2xl font-bold text-[#f4eff1]"
                >
                  {OPEN_SOURCE.project}
                </h2>
                <p className="mt-1 font-mono text-xs text-[#ff526f] uppercase">
                  Target Issue {OPEN_SOURCE.issueNumber} // PR {OPEN_SOURCE.prNumber}
                </p>
              </div>
              {OPEN_SOURCE.prUrl ? (
                <a
                  href={OPEN_SOURCE.prUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#ff1e42]/50 bg-[#130b0f] px-4 py-2 font-mono text-xs text-[#f4eff1] uppercase hover:border-[#ff1e42]"
                >
                  <span>View PR {OPEN_SOURCE.prNumber}</span>
                  <FaExternalLinkAlt className="h-3 w-3" aria-hidden="true" />
                </a>
              ) : null}
            </div>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#d7cdd1]">
              {OPEN_SOURCE.summary}
            </p>
          </HudFrame>
        </section>
      </HudReveal>

      {/* More Projects Grid */}
      <HudReveal delay={0.05}>
        <section aria-labelledby="more-projects-heading">
          <p className="font-mono text-xs tracking-widest text-[#ff526f] uppercase">
            ADDITIONAL REPOSITORIES
          </p>
          <h2
            id="more-projects-heading"
            className="mt-1 font-display text-2xl font-bold text-[#f4eff1] uppercase"
          >
            More Projects
          </h2>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {MORE_PROJECTS.map((item) => (
              <HudFrame key={item.id} className="flex flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-[#f4eff1]">{item.title}</h3>
                    {item.status ? (
                      <span className="border border-[#ff1e42]/45 bg-[#ff1e42]/12 px-2 py-0.5 font-mono text-[10px] text-[#ff526f] uppercase">
                        {item.status}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#d7cdd1]">{item.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <li
                        key={tech}
                        className="border border-[#ff1e42]/25 bg-[#130b0f] px-2 py-0.5 font-mono text-[11px] text-[#f4eff1]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-[#ff1e42]/20 pt-3">
                  {item.githubUrl ? (
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="me noopener"
                      className="inline-flex items-center gap-2 font-mono text-xs text-[#ff526f] uppercase hover:text-white"
                    >
                      <FaGithub className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View repository</span>
                    </a>
                  ) : (
                    <span className="font-mono text-[11px] text-[#b3a6ab]">
                      Repository link pending
                    </span>
                  )}
                </div>
              </HudFrame>
            ))}
          </div>
        </section>
      </HudReveal>
    </div>
  );
}
