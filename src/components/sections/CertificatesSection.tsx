import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaExpandAlt } from 'react-icons/fa';
import { CERTIFICATES, type CertificateItem } from '../../data/content';
import { AssetPlaceholder } from '../AssetPlaceholder';
import { HudReveal } from '../HudReveal';
import { Lightbox } from '../Lightbox';

type FilterCategory = 'All' | CertificateItem['category'];

const FILTERS: FilterCategory[] = ['All', 'Hackathons', 'Certifications', 'Bootcamps'];

export function CertificatesSection({ headingLevel = 'h2' }: { headingLevel?: 'h2' | 'h3' }) {
  const [filter, setFilter] = useState<FilterCategory>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleCertificates =
    filter === 'All' ? CERTIFICATES : CERTIFICATES.filter((cert) => cert.category === filter);

  const countFor = (cat: FilterCategory) =>
    cat === 'All'
      ? CERTIFICATES.length
      : CERTIFICATES.filter((cert) => cert.category === cat).length;

  const slides = visibleCertificates.map((cert) => ({
    src: cert.fileSrc,
    alt: cert.alt,
    caption: `${cert.title} — ${cert.issuer}${cert.date ? ` (${cert.date})` : ''}`,
    todoNote: cert.todoNote,
  }));

  const activeCert = selectedIndex !== null ? visibleCertificates[selectedIndex] : null;
  const TitleTag = headingLevel;

  return (
    <HudReveal>
      <div>
        {/* Animated Filter Pill Bar */}
        <div
          role="group"
          aria-label="Filter certificates by category"
          className="mb-8 inline-flex flex-wrap gap-1.5 border border-[#ff1e42]/25 bg-[#090709] p-1.5"
        >
          {FILTERS.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setFilter(cat);
                  setSelectedIndex(null);
                }}
                aria-pressed={active}
                className={`relative px-4 py-2 font-mono text-xs tracking-wider uppercase transition-colors ${
                  active ? 'text-white' : 'text-[#b3a6ab] hover:text-[#f4eff1]'
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="cert-filter-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 bg-[#c8102e]"
                  />
                ) : null}
                <span className="relative z-10 inline-flex items-center gap-2">
                  <span>{cat}</span>
                  <span className="text-[10px] opacity-80">({countFor(cat)})</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Spotlight Showcase Gallery Grid with Spring Layout Transitions */}
        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleCertificates.map((cert, index) => (
              <motion.article
                layout
                key={cert.id}
                initial={{ opacity: 0.85, scale: 0.95, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                whileHover={{ y: -6, scale: 1.015 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className={`group/cert relative flex flex-col justify-between overflow-hidden border bg-[#0d0a0c]/95 p-4 backdrop-blur-sm transition-shadow duration-300 ${
                  cert.lowEmphasis
                    ? 'border-[#ff1e42]/20 opacity-80 hover:opacity-100'
                    : 'border-[#ff1e42]/35 hover:border-[#ff1e42] hover:shadow-[0_12px_32px_rgba(255,30,66,0.16)]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-px -left-px h-3 w-3 border-t-2 border-l-2 border-[#ff1e42]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-px -right-px h-3 w-3 border-b-2 border-r-2 border-[#ff1e42]"
                />

                <button
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  aria-label={`Inspect ${cert.title}`}
                  className="w-full text-left"
                >
                  <div className="relative h-48 w-full overflow-hidden border border-[#ff1e42]/25 bg-[#070709]">
                    {cert.fileSrc && cert.fileType !== 'pdf' ? (
                      <img
                        src={cert.fileSrc}
                        alt={cert.alt}
                        width={cert.width ?? 640}
                        height={cert.height ?? 440}
                        loading="lazy"
                        className="h-full w-full object-contain p-1 transition-transform duration-500 group-hover/cert:scale-105"
                      />
                    ) : (
                      <AssetPlaceholder
                        title="Certificate scan"
                        todoPath={cert.todoNote ?? 'TODO: public/assets/certificates/'}
                        className="h-48 border-0"
                      />
                    )}

                    {/* Holographic crimson shimmer bar on hover */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#ff1e42]/18 to-transparent transition-transform duration-700 group-hover/cert:translate-x-[340%]"
                    />

                    <span className="absolute right-2 bottom-2 inline-flex items-center gap-1.5 border border-[#ff1e42]/50 bg-[#070709]/90 px-2 py-0.5 font-mono text-[10px] text-[#ff526f] uppercase opacity-0 transition-opacity duration-200 group-hover/cert:opacity-100">
                      <FaExpandAlt className="h-2.5 w-2.5" aria-hidden="true" />
                      <span>Inspect</span>
                    </span>
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="border border-[#ff1e42]/30 bg-[#130b0f] px-2 py-0.5 font-mono text-[10px] text-[#ff526f] uppercase">
                        {cert.category}
                      </span>
                      {cert.date ? (
                        <span className="font-mono text-[11px] text-[#b3a6ab]">{cert.date}</span>
                      ) : null}
                    </div>
                    <TitleTag
                      className={`mt-2 font-display font-bold text-[#f4eff1] transition-colors group-hover/cert:text-[#ff526f] ${
                        cert.lowEmphasis ? 'text-base' : 'text-lg'
                      }`}
                    >
                      {cert.title}
                    </TitleTag>
                    <p className="mt-1 text-xs text-[#b3a6ab]">{cert.issuer}</p>
                  </div>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <Lightbox
          open={selectedIndex !== null}
          title={activeCert?.title ?? 'Certificate'}
          slides={slides}
          activeIndex={selectedIndex ?? 0}
          onClose={() => setSelectedIndex(null)}
          onIndexChange={(idx) => setSelectedIndex(idx)}
        />
      </div>
    </HudReveal>
  );
}
