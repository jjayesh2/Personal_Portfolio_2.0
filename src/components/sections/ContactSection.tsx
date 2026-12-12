import { useState } from 'react';
import { FaDownload, FaEnvelope, FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { IDENTITY } from '../../data/content';
import { HudFrame } from '../HudFrame';
import { HudReveal } from '../HudReveal';

export function ContactSection({ headingLevel = 'h2' }: { headingLevel?: 'h2' | 'h3' }) {
  const [resumeNote, setResumeNote] = useState(false);
  const CardTitle = headingLevel;

  return (
    <HudReveal>
      <div className="grid gap-5 sm:grid-cols-2">
        {/* GitHub */}
        <HudFrame className="p-6">
          <div className="flex items-center gap-3 text-[#ff526f]">
            <FaGithub className="h-5 w-5" aria-hidden="true" />
            <CardTitle className="font-mono text-xs tracking-widest uppercase">GitHub</CardTitle>
          </div>
          <p className="mt-3 font-display text-lg font-bold text-[#f4eff1]">
            {IDENTITY.githubHandle}
          </p>
          <a
            href={IDENTITY.githubUrl}
            target="_blank"
            rel="me noopener"
            className="mt-4 inline-block bg-[#c8102e] px-4 py-2 font-mono text-xs font-semibold text-white uppercase transition-colors hover:bg-[#e11d48]"
          >
            Open GitHub profile
          </a>
        </HudFrame>

        {/* LinkedIn */}
        <HudFrame className="p-6">
          <div className="flex items-center gap-3 text-[#ff526f]">
            <FaLinkedinIn className="h-5 w-5" aria-hidden="true" />
            <CardTitle className="font-mono text-xs tracking-widest uppercase">LinkedIn</CardTitle>
          </div>
          <p className="mt-3 font-display text-lg font-bold text-[#f4eff1]">
            {IDENTITY.linkedinHandle}
          </p>
          <a
            href={IDENTITY.linkedinUrl}
            target="_blank"
            rel="me noopener"
            className="mt-4 inline-block border border-[#ff1e42]/60 bg-[#130b0f] px-4 py-2 font-mono text-xs font-semibold text-[#f4eff1] uppercase transition-colors hover:border-[#ff1e42]"
          >
            Open LinkedIn profile
          </a>
        </HudFrame>

        {/* Email */}
        <HudFrame className="p-6">
          <div className="flex items-center gap-3 text-[#ff526f]">
            <FaEnvelope className="h-5 w-5" aria-hidden="true" />
            <CardTitle className="font-mono text-xs tracking-widest uppercase">Email</CardTitle>
          </div>
          {IDENTITY.email ? (
            <>
              <p className="mt-3 font-mono text-sm text-[#f4eff1]">{IDENTITY.email}</p>
              <a
                href={`mailto:${IDENTITY.email}`}
                className="mt-4 inline-block border border-[#ff1e42]/60 bg-[#130b0f] px-4 py-2 font-mono text-xs font-semibold text-[#f4eff1] uppercase hover:border-[#ff1e42]"
              >
                Send email
              </a>
            </>
          ) : (
            <p className="mt-3 font-mono text-xs leading-relaxed text-[#b3a6ab]">
              Email address pending confirmation (TODO: set IDENTITY.email in src/data/content.ts).
            </p>
          )}
        </HudFrame>

        {/* Resume Download */}
        <HudFrame className="p-6">
          <div className="flex items-center gap-3 text-[#ff526f]">
            <FaDownload className="h-5 w-5" aria-hidden="true" />
            <CardTitle className="font-mono text-xs tracking-widest uppercase">Resume</CardTitle>
          </div>
          <p className="mt-3 text-sm text-[#d7cdd1]">
            PDF copy for SDE internships and engineering roles.
          </p>
          {IDENTITY.resumePdfUrl ? (
            <a
              href={IDENTITY.resumePdfUrl}
              download
              className="mt-4 inline-block border border-[#ff1e42]/60 bg-[#130b0f] px-4 py-2 font-mono text-xs font-semibold text-[#f4eff1] uppercase hover:border-[#ff1e42]"
            >
              Download resume.pdf
            </a>
          ) : (
            <div className="mt-4">
              <button
                type="button"
                onClick={() => setResumeNote((p) => !p)}
                className="border border-[#ff1e42]/50 bg-[#130b0f] px-4 py-2 font-mono text-xs font-semibold text-[#f4eff1] uppercase hover:border-[#ff1e42]"
              >
                Download resume.pdf
              </button>
              {resumeNote ? (
                <p role="status" className="mt-2 font-mono text-[11px] text-[#ff526f]">
                  TODO: Place PDF at public/assets/resume.pdf and update src/data/content.ts.
                </p>
              ) : null}
            </div>
          )}
        </HudFrame>
      </div>
    </HudReveal>
  );
}
