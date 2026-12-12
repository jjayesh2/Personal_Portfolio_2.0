import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaDownload, FaGithub } from 'react-icons/fa';
import { FEATURED_PROJECTS, HERO_STATS, IDENTITY } from '../data/content';
import { FeaturedProjectsTrack } from '../components/FeaturedProjectsTrack';
import { HudFrame } from '../components/HudFrame';
import { HudReveal } from '../components/HudReveal';
import { TechStrip } from '../components/TechStrip';
import { AboutSection } from '../components/sections/AboutSection';
import { AchievementsSection } from '../components/sections/AchievementsSection';
import { CertificatesSection } from '../components/sections/CertificatesSection';
import { ContactSection } from '../components/sections/ContactSection';
import { MoreAndOpenSourceSection } from '../components/sections/MoreAndOpenSourceSection';

const HOME_ANCHORS = [
  { href: '#about', label: '01 About & Skills' },
  { href: '#featured-projects', label: '02 Featured' },
  { href: '#more-work', label: '03 Open Source & More' },
  { href: '#achievements', label: '04 Achievements' },
  { href: '#certificates', label: '05 Certificates' },
  { href: '#contact', label: '06 Contact' },
];

export function HomePage() {
  const [resumeNotice, setResumeNotice] = useState(false);
  const topThreeProjects = FEATURED_PROJECTS.slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      {/* HUD Hero Section */}
      <section aria-labelledby="hero-heading">
        <HudFrame grid label="PORTFOLIO // VERSION 1.0 // NASHIK, INDIA" className="p-6 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            {/* Identity & Copy */}
            <div className="order-2 lg:order-1">
              <p className="font-mono text-xs tracking-widest text-[#ff526f] uppercase">
                {IDENTITY.tagline}
              </p>

              <h1
                id="hero-heading"
                className="mt-3 font-display text-4xl font-bold tracking-tight text-[#f4eff1] uppercase sm:text-5xl lg:text-6xl"
              >
                {IDENTITY.fullName}
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#d7cdd1] sm:text-lg">
                {IDENTITY.oneLineSummary}
              </p>

              {/* Stat Strip */}
              <ul aria-label="Key highlights" className="mt-6 grid gap-3 sm:grid-cols-3">
                {HERO_STATS.map((stat) => (
                  <li
                    key={stat.code}
                    className="border border-[#ff1e42]/30 bg-[#0a0709]/90 px-3.5 py-2.5 transition-colors hover:border-[#ff1e42]/70"
                  >
                    <span className="block font-mono text-[10px] tracking-widest text-[#ff526f] uppercase">
                      {stat.code}
                    </span>
                    <span className="mt-0.5 block text-sm font-medium text-[#f4eff1]">
                      {stat.label}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={IDENTITY.githubUrl}
                  target="_blank"
                  rel="me noopener"
                  className="hud-pulse-glow inline-flex items-center gap-2.5 bg-[#c8102e] px-5 py-3 font-mono text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#e11d48]"
                >
                  <FaGithub className="h-4 w-4" aria-hidden="true" />
                  <span>View my GitHub</span>
                </a>

                {IDENTITY.resumePdfUrl ? (
                  <a
                    href={IDENTITY.resumePdfUrl}
                    download
                    className="inline-flex items-center gap-2.5 border border-[#ff1e42]/60 bg-[#130b0f] px-5 py-3 font-mono text-xs font-semibold tracking-wider text-[#f4eff1] uppercase transition-colors hover:border-[#ff1e42] hover:bg-[#ff1e42]/15"
                  >
                    <FaDownload className="h-3.5 w-3.5 text-[#ff526f]" aria-hidden="true" />
                    <span>Download resume</span>
                  </a>
                ) : (
                  /* TODO: Add public/assets/resume.pdf and set IDENTITY.resumePdfUrl in src/data/content.ts */
                  <button
                    type="button"
                    onClick={() => setResumeNotice((prev) => !prev)}
                    className="inline-flex items-center gap-2.5 border border-[#ff1e42]/50 bg-[#130b0f] px-5 py-3 font-mono text-xs font-semibold tracking-wider text-[#f4eff1] uppercase transition-colors hover:border-[#ff1e42]"
                  >
                    <FaDownload className="h-3.5 w-3.5 text-[#ff526f]" aria-hidden="true" />
                    <span>Download resume</span>
                  </button>
                )}
              </div>

              {resumeNotice && !IDENTITY.resumePdfUrl ? (
                <p role="status" className="mt-3 font-mono text-xs text-[#ff526f]">
                  Resume PDF placeholder: add file at public/assets/resume.pdf (TODO in
                  src/data/content.ts).
                </p>
              ) : null}
            </div>

            {/* Portrait Photo with Animated Counter-Rotating HUD Radar Rings */}
            <div className="order-1 flex justify-center lg:order-2">
              <div className="relative flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
                <div
                  aria-hidden="true"
                  className="hud-spin-slow absolute inset-0 rounded-full border border-[#ff1e42]/45"
                >
                  <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#ff1e42]" />
                </div>
                <div
                  aria-hidden="true"
                  className="hud-spin-reverse absolute inset-3 rounded-full border border-dashed border-[#ff1e42]/60"
                />
                <div className="hud-pulse-glow relative h-44 w-44 overflow-hidden rounded-full border-2 border-[#ff1e42] bg-[#070709] sm:h-52 sm:w-52">
                  <img
                    src={IDENTITY.photo.src}
                    alt={IDENTITY.photo.alt}
                    width={IDENTITY.photo.width}
                    height={IDENTITY.photo.height}
                    loading="eager"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <span className="absolute -bottom-2 border border-[#ff1e42]/60 bg-[#070709] px-2.5 py-0.5 font-mono text-[10px] tracking-widest text-[#ff526f] uppercase">
                  NASHIK // IN
                </span>
              </div>
            </div>
          </div>

          {/* One-scroll section jump rail */}
          <nav
            aria-label="Quick scroll sections"
            className="mt-8 flex flex-wrap gap-2 border-t border-[#ff1e42]/20 pt-5"
          >
            {HOME_ANCHORS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="border border-[#ff1e42]/25 bg-[#070709]/80 px-3 py-1.5 font-mono text-[11px] tracking-wider text-[#b3a6ab] uppercase transition-colors hover:border-[#ff1e42] hover:text-[#ff526f]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </HudFrame>
      </section>

      {/* About Section on Top (immediately below Hero) */}
      <section id="about" aria-labelledby="home-about-heading" className="mt-12 scroll-mt-24">
        <HudReveal>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs tracking-widest text-[#ff526f] uppercase">
                PROFILE // EDUCATION, EXPERIENCE &amp; STACK
              </p>
              <h2
                id="home-about-heading"
                className="mt-1 font-display text-2xl font-bold text-[#f4eff1] uppercase sm:text-3xl"
              >
                About &amp; Skills
              </h2>
            </div>
            <Link
              to="/about"
              className="font-mono text-xs tracking-wider text-[#ff526f] uppercase hover:underline"
            >
              Open about page →
            </Link>
          </div>
        </HudReveal>
        <AboutSection showPhoto={false} />
      </section>

      {/* Technologies Sliding Strip (RTL) */}
      <div className="mt-12">
        <TechStrip />
      </div>

      {/* Strictly 3 Featured Projects — scrolling Left to Right */}
      <HudReveal>
        <section
          id="featured-projects"
          aria-labelledby="featured-projects-heading"
          className="mt-12 scroll-mt-24"
        >
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs tracking-widest text-[#ff526f] uppercase">
                SELECTED BUILD LOGS
              </p>
              <h2
                id="featured-projects-heading"
                className="mt-1 font-display text-2xl font-bold text-[#f4eff1] uppercase sm:text-3xl"
              >
                Featured Projects
              </h2>
            </div>

            <Link
              to="/work"
              className="inline-flex items-center gap-2 border border-[#ff1e42]/45 bg-[#0d0a0c] px-4 py-2 font-mono text-xs tracking-wider text-[#f4eff1] uppercase transition-colors hover:border-[#ff1e42] hover:text-[#ff526f]"
            >
              <span>All 5 case studies &amp; more</span>
              <FaArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>

          <FeaturedProjectsTrack projects={topThreeProjects} />
        </section>
      </HudReveal>

      {/* Open Source & More Projects */}
      <section id="more-work" aria-label="Open source and more projects" className="mt-20 scroll-mt-24">
        <MoreAndOpenSourceSection />
      </section>

      {/* Achievements & LinkedIn Posts (8-photo cards) */}
      <section
        id="achievements"
        aria-labelledby="home-achievements-heading"
        className="mt-20 scroll-mt-24"
      >
        <HudReveal>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs tracking-widest text-[#ff526f] uppercase">
                TIMELINE // COMPETITIONS &amp; BOOTCAMP
              </p>
              <h2
                id="home-achievements-heading"
                className="mt-1 font-display text-2xl font-bold text-[#f4eff1] uppercase sm:text-3xl"
              >
                Achievements
              </h2>
            </div>
            <Link
              to="/achievements"
              className="font-mono text-xs tracking-wider text-[#ff526f] uppercase hover:underline"
            >
              Open achievements page →
            </Link>
          </div>
        </HudReveal>
        <AchievementsSection />
      </section>

      {/* Certificates */}
      <section
        id="certificates"
        aria-labelledby="home-certificates-heading"
        className="mt-20 scroll-mt-24"
      >
        <HudReveal>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs tracking-widest text-[#ff526f] uppercase">
                CREDENTIALS // VERIFICATION ARCHIVE
              </p>
              <h2
                id="home-certificates-heading"
                className="mt-1 font-display text-2xl font-bold text-[#f4eff1] uppercase sm:text-3xl"
              >
                Certificates
              </h2>
            </div>
            <Link
              to="/certificates"
              className="font-mono text-xs tracking-wider text-[#ff526f] uppercase hover:underline"
            >
              Open certificates page →
            </Link>
          </div>
        </HudReveal>
        <CertificatesSection headingLevel="h3" />
      </section>

      {/* Contact */}
      <section id="contact" aria-labelledby="home-contact-heading" className="mt-20 scroll-mt-24">
        <HudReveal>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs tracking-widest text-[#ff526f] uppercase">
                CHANNELS // DIRECT LINKS
              </p>
              <h2
                id="home-contact-heading"
                className="mt-1 font-display text-2xl font-bold text-[#f4eff1] uppercase sm:text-3xl"
              >
                Contact
              </h2>
            </div>
            <Link
              to="/contact"
              className="font-mono text-xs tracking-wider text-[#ff526f] uppercase hover:underline"
            >
              Open contact page →
            </Link>
          </div>
        </HudReveal>
        <ContactSection headingLevel="h3" />
      </section>
    </div>
  );
}
