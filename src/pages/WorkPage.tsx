import { Link } from 'react-router-dom';
import { FaArrowRight, FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import { FEATURED_PROJECTS } from '../data/content';
import { AssetPlaceholder } from '../components/AssetPlaceholder';
import { HudFrame } from '../components/HudFrame';
import { HudReveal } from '../components/HudReveal';
import { MoreAndOpenSourceSection } from '../components/sections/MoreAndOpenSourceSection';

export function WorkPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="mb-10">
        <p className="font-mono text-xs tracking-widest text-[#ff526f] uppercase">
          WORK // ENGINEERING CASE STUDIES
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#f4eff1] uppercase sm:text-4xl">
          Projects &amp; Open Source
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#b3a6ab] sm:text-base">
          Five detailed case studies covering full-stack systems, fraud risk engines, agent
          micropayments, and hackathon prototypes, followed by additional repositories.
        </p>
      </header>

      {/* Featured Case Studies */}
      <section aria-labelledby="case-studies-heading" className="space-y-8">
        <h2 id="case-studies-heading" className="sr-only">
          Featured project case studies
        </h2>
        {FEATURED_PROJECTS.map((project, idx) => (
          <HudReveal key={project.slug} delay={idx * 0.03}>
            <HudFrame
              label={`${project.code} // ${project.subtitle.toUpperCase()}`}
              className="p-6 sm:p-8"
            >
              <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-display text-2xl font-bold text-[#f4eff1]">
                      <Link to={`/work/${project.slug}`} className="hover:text-[#ff526f]">
                        {project.title}
                      </Link>
                    </h3>
                    {project.badge ? (
                      <span className="border border-[#ff1e42]/50 bg-[#ff1e42]/15 px-2.5 py-0.5 font-mono text-[11px] text-[#ff526f] uppercase">
                        {project.badge}
                      </span>
                    ) : null}
                  </div>

                  <dl className="mt-5 space-y-4 text-sm">
                    <div>
                      <dt className="font-mono text-xs tracking-wider text-[#ff526f] uppercase">
                        Problem
                      </dt>
                      <dd className="mt-1 leading-relaxed text-[#d7cdd1]">{project.problem}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs tracking-wider text-[#ff526f] uppercase">
                        What I built
                      </dt>
                      <dd className="mt-1 leading-relaxed text-[#d7cdd1]">{project.whatIBuilt}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs tracking-wider text-[#ff526f] uppercase">
                        My role
                      </dt>
                      <dd className="mt-1 text-[#f4eff1]">{project.role}</dd>
                    </div>
                  </dl>

                  <ul
                    className="mt-5 flex flex-wrap gap-2"
                    aria-label={`${project.title} technology stack`}
                  >
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="border border-[#ff1e42]/30 bg-[#130b0f] px-2.5 py-1 font-mono text-xs text-[#f4eff1]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[#ff1e42]/20 pt-4">
                    <Link
                      to={`/work/${project.slug}`}
                      className="inline-flex items-center gap-2 bg-[#c8102e] px-4 py-2 font-mono text-xs font-semibold text-white uppercase transition-colors hover:bg-[#e11d48]"
                    >
                      <span>Open case study</span>
                      <FaArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="me noopener"
                        className="inline-flex items-center gap-2 border border-[#ff1e42]/45 bg-[#0d0a0c] px-4 py-2 font-mono text-xs text-[#f4eff1] uppercase hover:border-[#ff1e42] hover:text-[#ff526f]"
                      >
                        <FaGithub className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    ) : null}

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border border-[#ff1e42]/45 bg-[#0d0a0c] px-4 py-2 font-mono text-xs text-[#f4eff1] uppercase hover:border-[#ff1e42] hover:text-[#ff526f]"
                      >
                        <span>Live URL</span>
                        <FaExternalLinkAlt className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>

                {/* Screenshots / Clean Placeholder */}
                <div className="flex flex-col justify-center">
                  {project.screenshots.length > 0 ? (
                    <img
                      src={project.screenshots[0].src}
                      alt={project.screenshots[0].alt}
                      width={project.screenshots[0].width}
                      height={project.screenshots[0].height}
                      loading="lazy"
                      className="h-56 w-full border border-[#ff1e42]/30 object-cover"
                    />
                  ) : (
                    <AssetPlaceholder
                      title={`${project.title} screenshot`}
                      todoPath={project.screenshotTodo ?? 'TODO: Add screenshot in public/assets/'}
                      className="h-56"
                    />
                  )}
                </div>
              </div>
            </HudFrame>
          </HudReveal>
        ))}
      </section>

      <div className="mt-14">
        <MoreAndOpenSourceSection />
      </div>
    </div>
  );
}
