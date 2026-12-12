import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EDUCATION, EXPERIENCE, IDENTITY, SKILL_GROUPS } from '../../data/content';
import { HudFrame } from '../HudFrame';
import { HudReveal } from '../HudReveal';
import { WireframeCube } from '../WireframeCube';

export function AboutSection({ showPhoto = true }: { showPhoto?: boolean }) {
  const [activeGroup, setActiveGroup] = useState<string>('All');
  const groupTabs = ['All', ...SKILL_GROUPS.map((g) => g.group)];
  const visibleGroups =
    activeGroup === 'All'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.group === activeGroup);

  return (
    <div className="space-y-10">
      {/* Bio + Photo (optional on Home) + 3D Wireframe Cube */}
      <HudReveal>
        <section aria-labelledby="bio-heading">
          <HudFrame grid label="PROFILE // OVERVIEW" className="p-6 sm:p-8">
            <div
              className={`grid items-center gap-8 ${
                showPhoto ? 'md:grid-cols-[auto_1fr_auto]' : 'md:grid-cols-[1fr_auto]'
              }`}
            >
              {showPhoto ? (
                <div className="mx-auto h-40 w-40 overflow-hidden border-2 border-[#ff1e42] bg-[#070709] sm:h-44 sm:w-44">
                  <img
                    src={IDENTITY.photo.src}
                    alt={IDENTITY.photo.alt}
                    width={IDENTITY.photo.width}
                    height={IDENTITY.photo.height}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              ) : null}

              <div>
                <h2
                  id="bio-heading"
                  className="font-display text-xl font-bold text-[#f4eff1] uppercase"
                >
                  About {IDENTITY.fullName}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#d7cdd1] sm:text-base">
                  {IDENTITY.bio.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <p className="mt-4 font-mono text-xs text-[#ff526f]">
                  Location: {IDENTITY.location}
                </p>
              </div>

              <div className="hidden justify-center lg:flex">
                <WireframeCube />
              </div>
            </div>
          </HudFrame>
        </section>
      </HudReveal>

      {/* Education & Experience */}
      <HudReveal delay={0.04}>
        <div className="grid gap-8 lg:grid-cols-2">
          <section aria-labelledby="education-heading">
            <HudFrame label="ACADEMICS // EDUCATION" className="h-full p-6">
              <h2 id="education-heading" className="font-display text-xl font-bold text-[#f4eff1]">
                {EDUCATION.degree}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#d7cdd1]">{EDUCATION.institution}</p>
              <div className="mt-5 grid grid-cols-2 gap-4 border-t border-[#ff1e42]/20 pt-4 font-mono text-xs">
                <div>
                  <span className="block text-[#ff526f] uppercase">Duration</span>
                  <span className="mt-1 block text-[#f4eff1]">{EDUCATION.period}</span>
                </div>
                <div>
                  <span className="block text-[#ff526f] uppercase">CGPA</span>
                  <span className="mt-1 block text-[#f4eff1]">{EDUCATION.cgpa}</span>
                </div>
              </div>
            </HudFrame>
          </section>

          <section aria-labelledby="experience-heading">
            <HudFrame label="ROLES // EXPERIENCE TIMELINE" className="h-full p-6">
              <h2 id="experience-heading" className="sr-only">
                Experience timeline
              </h2>
              <ol className="space-y-5">
                {EXPERIENCE.map((exp) => (
                  <li key={exp.id} className="border-l-2 border-[#ff1e42]/50 pl-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-[#f4eff1]">{exp.role}</h3>
                      <span className="font-mono text-[11px] text-[#ff526f]">{exp.period}</span>
                    </div>
                    <p className="mt-0.5 font-mono text-xs text-[#b3a6ab]">
                      {exp.organization} — {exp.type}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#d7cdd1]">{exp.summary}</p>
                  </li>
                ))}
              </ol>
            </HudFrame>
          </section>
        </div>
      </HudReveal>

      {/* Skills Used in Projects — Interactive Cyber-Dock Matrix with Framer Motion layoutId */}
      <HudReveal delay={0.06}>
        <section aria-labelledby="skills-heading">
          <HudFrame label="VERIFIED STACK // INTERACTIVE SKILL MATRIX" className="p-6 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2
                  id="skills-heading"
                  className="font-display text-2xl font-bold text-[#f4eff1] uppercase"
                >
                  Skills Used in Projects
                </h2>
                <p className="mt-1 font-mono text-xs text-[#b3a6ab]">
                  Filter by layer to inspect project-verified tools
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filter skills by category"
                className="flex flex-wrap gap-1.5 rounded-sm border border-[#ff1e42]/25 bg-[#070709] p-1"
              >
                {groupTabs.map((tab) => {
                  const selected = activeGroup === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveGroup(tab)}
                      className={`relative px-3 py-1.5 font-mono text-[11px] tracking-wider uppercase transition-colors ${
                        selected ? 'text-white' : 'text-[#b3a6ab] hover:text-[#f4eff1]'
                      }`}
                    >
                      {selected ? (
                        <motion.span
                          layoutId="skill-tab-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 bg-[#c8102e]"
                        />
                      ) : null}
                      <span className="relative z-10">{tab}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <motion.div
              layout
              className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {visibleGroups.map((group, groupIdx) => (
                  <motion.div
                    layout
                    key={group.group}
                    initial={{ opacity: 0.85, scale: 0.96, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.28, delay: groupIdx * 0.04 }}
                    className="group/skill relative overflow-hidden border border-[#ff1e42]/25 bg-[#070709]/95 p-5 transition-colors hover:border-[#ff1e42]/75"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-16 -right-16 h-32 w-32 rounded-full bg-[#ff1e42]/0 blur-2xl transition-colors duration-500 group-hover/skill:bg-[#ff1e42]/18"
                    />
                    <div className="flex items-center justify-between">
                      <h3 className="font-mono text-xs tracking-widest text-[#ff526f] uppercase">
                        {group.group}
                      </h3>
                      <span className="font-mono text-[10px] text-[#b3a6ab]">
                        0{group.items.length}
                      </span>
                    </div>

                    <ul className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <motion.li
                          key={skill}
                          whileHover={{ y: -3, scale: 1.04 }}
                          transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                          className="inline-flex cursor-default items-center gap-2 border border-[#ff1e42]/30 bg-[#130b0f] px-3 py-1.5 font-mono text-xs text-[#f4eff1] transition-colors hover:border-[#ff1e42] hover:bg-[#ff1e42]/20"
                        >
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-[#ff1e42]"
                          />
                          <span>{skill}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </HudFrame>
        </section>
      </HudReveal>
    </div>
  );
}
