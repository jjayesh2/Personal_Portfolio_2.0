import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HiOutlineChevronLeft, HiOutlineChevronRight, HiOutlineX } from 'react-icons/hi';

export interface LightboxSlide {
  src: string | null;
  alt: string;
  caption?: string;
  todoNote?: string;
}

interface LightboxProps {
  open: boolean;
  title: string;
  slides: LightboxSlide[];
  activeIndex: number;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}

export function Lightbox({
  open,
  title,
  slides,
  activeIndex,
  onClose,
  onIndexChange,
}: LightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);

  const count = slides.length;
  const safeIndex = count > 0 ? ((activeIndex % count) + count) % count : 0;
  const current = slides[safeIndex];

  useEffect(() => {
    if (!open) return;
    closeButtonRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && count > 1) {
        onIndexChange((safeIndex + 1) % count);
      } else if (e.key === 'ArrowLeft' && count > 1) {
        onIndexChange((safeIndex - 1 + count) % count);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, count, safeIndex, onClose, onIndexChange]);

  const goPrev = () => onIndexChange((safeIndex - 1 + count) % count);
  const goNext = () => onIndexChange((safeIndex + 1) % count);

  return (
    <AnimatePresence>
      {open && current ? (
        <motion.div
          key="hud-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          onClick={onClose}
          onTouchStart={(e) => {
            if (e.touches.length > 0) touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null || e.changedTouches.length === 0 || count <= 1) return;
            const dx = e.changedTouches[0].clientX - touchStartX.current;
            if (dx > 45) goPrev();
            if (dx < -45) goNext();
            touchStartX.current = null;
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-4xl border border-[#ff1e42]/60 bg-[#0b080a] p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-px -left-px h-4 w-4 border-t-2 border-l-2 border-[#ff1e42]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-px -right-px h-4 w-4 border-b-2 border-r-2 border-[#ff1e42]"
            />

            <div className="mb-4 flex items-center justify-between gap-4 border-b border-[#ff1e42]/25 pb-3">
              <div>
                <p className="font-mono text-xs tracking-wider text-[#ff526f] uppercase">
                  {count > 1 ? `PHOTO ${safeIndex + 1} / ${count}` : 'VIEWER'}
                </p>
                <h3 className="font-display text-lg font-bold text-[#f4eff1]">{title}</h3>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close lightbox"
                className="flex h-9 w-9 items-center justify-center border border-[#ff1e42]/40 bg-[#130b0f] text-[#f4eff1] transition-colors hover:border-[#ff1e42] hover:text-[#ff526f]"
              >
                <HiOutlineX className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex min-h-[260px] items-center justify-center bg-[#070709] p-2 sm:min-h-[380px]">
              {current.src ? (
                <img
                  src={current.src}
                  alt={current.alt}
                  width={960}
                  height={600}
                  className="max-h-[62vh] w-auto max-w-full object-contain"
                />
              ) : (
                <div className="hud-blueprint-grid flex w-full flex-col items-center justify-center border border-dashed border-[#ff1e42]/35 px-6 py-16 text-center">
                  <p className="font-mono text-sm text-[#f4eff1] uppercase">Image asset pending</p>
                  <p className="mt-2 max-w-md font-mono text-xs text-[#b3a6ab]">
                    {current.todoNote ?? 'TODO: Add WebP asset to public/assets/'}
                  </p>
                </div>
              )}

              {count > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous image"
                    className="absolute left-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-[#ff1e42]/50 bg-[#0d0a0c]/90 text-[#f4eff1] hover:border-[#ff1e42] hover:text-[#ff526f]"
                  >
                    <HiOutlineChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next image"
                    className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-[#ff1e42]/50 bg-[#0d0a0c]/90 text-[#f4eff1] hover:border-[#ff1e42] hover:text-[#ff526f]"
                  >
                    <HiOutlineChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              ) : null}
            </div>

            {/* Multi-photo thumbnail selector (supports up to 8 photos) */}
            {count > 1 ? (
              <div
                aria-label="Gallery thumbnails"
                className="mt-4 flex flex-wrap items-center justify-center gap-2"
              >
                {slides.map((slide, idx) => {
                  const isActive = idx === safeIndex;
                  return (
                    <button
                      key={`${slide.alt}-${idx}`}
                      type="button"
                      onClick={() => onIndexChange(idx)}
                      aria-label={`View photo ${idx + 1} of ${count}`}
                      className={`h-11 w-14 overflow-hidden border transition-all ${
                        isActive
                          ? 'border-[#ff1e42] ring-1 ring-[#ff1e42]'
                          : 'border-[#ff1e42]/30 opacity-65 hover:opacity-100'
                      }`}
                    >
                      {slide.src ? (
                        <img
                          src={slide.src}
                          alt={slide.alt}
                          width={56}
                          height={44}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="flex h-full w-full items-center justify-center bg-[#130b0f] font-mono text-[10px] text-[#ff526f]">
                          0{idx + 1}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            ) : null}

            {current.caption ? (
              <p className="mt-4 border-t border-[#ff1e42]/20 pt-3 text-sm text-[#b3a6ab]">
                {current.caption}
              </p>
            ) : null}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
