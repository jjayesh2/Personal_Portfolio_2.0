import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { IDENTITY } from '../data/content';

export function Footer() {
  return (
    <footer className="mt-20 border-t border-[#ff1e42]/30 bg-[#070709]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="relative border border-[#ff1e42]/25 bg-[#0d0a0c] p-6 sm:p-8">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-px -left-px h-3 w-3 border-t-2 border-l-2 border-[#ff1e42]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-px -right-px h-3 w-3 border-b-2 border-r-2 border-[#ff1e42]"
          />

          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-mono text-xs tracking-widest text-[#ff526f] uppercase">
                SYS // PORTFOLIO
              </p>
              <p className="mt-1 font-display text-lg font-bold tracking-wide text-[#f4eff1] uppercase">
                {IDENTITY.fullName}
              </p>
              <p className="mt-1 text-sm text-[#b3a6ab]">
                {IDENTITY.tagline} — {IDENTITY.location}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={IDENTITY.githubUrl}
                target="_blank"
                rel="me noopener"
                className="inline-flex items-center gap-2 border border-[#ff1e42]/40 bg-[#130b0f] px-3.5 py-2 font-mono text-xs text-[#f4eff1] transition-colors hover:border-[#ff1e42] hover:text-[#ff526f]"
              >
                <FaGithub className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={IDENTITY.linkedinUrl}
                target="_blank"
                rel="me noopener"
                className="inline-flex items-center gap-2 border border-[#ff1e42]/40 bg-[#130b0f] px-3.5 py-2 font-mono text-xs text-[#f4eff1] transition-colors hover:border-[#ff1e42] hover:text-[#ff526f]"
              >
                <FaLinkedinIn className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-[#ff1e42]/20 pt-5 text-xs text-[#b3a6ab] sm:flex-row sm:items-center sm:justify-between">
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 font-mono uppercase">
              <Link to="/" className="hover:text-[#ff526f]">
                Home
              </Link>
              <Link to="/work" className="hover:text-[#ff526f]">
                Work
              </Link>
              <Link to="/achievements" className="hover:text-[#ff526f]">
                Achievements
              </Link>
              <Link to="/certificates" className="hover:text-[#ff526f]">
                Certificates
              </Link>
              <Link to="/about" className="hover:text-[#ff526f]">
                About
              </Link>
              <Link to="/contact" className="hover:text-[#ff526f]">
                Contact
              </Link>
            </nav>
            <p className="font-mono text-[11px] text-[#b3a6ab]">
              © {new Date().getFullYear()} {IDENTITY.fullName}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
