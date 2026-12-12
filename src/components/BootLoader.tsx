import { useEffect, useLayoutEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { IDENTITY } from '../data/content';

export function BootLoader() {
  const [active, setActive] = useState(false);
  const [progress, setProgress] = useState(0);

  // Start before first client paint so SSR HTML remains 100% clean with zero hydration mismatch
  useLayoutEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const alreadyBooted =
      typeof window !== 'undefined' && window.sessionStorage.getItem('jj_hud_booted') === '1';

    if (prefersReduced || alreadyBooted) {
      return;
    }

    setActive(true);
  }, []);

  useEffect(() => {
    if (!active) return;

    const start = performance.now();
    const duration = 1250;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      setProgress(Math.round(ratio * 100));

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        window.sessionStorage.setItem('jj_hud_booted', '1');
        window.setTimeout(() => setActive(false), 180);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        window.sessionStorage.setItem('jj_hud_booted', '1');
        setActive(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [active]);

  const skipBoot = () => {
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem('jj_hud_booted', '1');
    }
    setActive(false);
  };

  return (
    <AnimatePresence>
      {active ? (
        <motion.div
          key="hud-bootloader"
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio interface"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.35, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#070709] px-6 hud-blueprint-grid"
        >
          <div className="relative flex w-full max-w-md flex-col items-center border border-[#ff1e42]/45 bg-[#0b080a]/95 p-8 text-center">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-px -left-px h-4 w-4 border-t-2 border-l-2 border-[#ff1e42]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-px -right-px h-4 w-4 border-t-2 border-r-2 border-[#ff1e42]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-px -left-px h-4 w-4 border-b-2 border-l-2 border-[#ff1e42]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-px -right-px h-4 w-4 border-b-2 border-r-2 border-[#ff1e42]"
            />

            {/* Orbital HUD scanner */}
            <div className="relative flex h-28 w-28 items-center justify-center">
              <div className="hud-spin-slow absolute inset-0 rounded-full border border-dashed border-[#ff1e42]/70" />
              <div className="hud-spin-reverse absolute inset-2.5 rounded-full border border-[#ff1e42]/40" />
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#ff1e42] bg-[#130b0f] font-hud text-lg font-bold text-[#ff526f]">
                {String(progress).padStart(2, '0')}%
              </div>
            </div>

            <p className="mt-6 font-mono text-[11px] tracking-[0.25em] text-[#ff526f] uppercase">
              SYS.BOOT // PORTFOLIO HUD v1.0
            </p>
            <p className="mt-2 font-display text-xl font-bold tracking-wider text-[#f4eff1] uppercase">
              {IDENTITY.fullName}
            </p>

            {/* Progress bar */}
            <div className="mt-5 h-1.5 w-full overflow-hidden border border-[#ff1e42]/30 bg-[#070709]">
              <div
                className="h-full bg-[#ff1e42] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mt-4 flex w-full items-center justify-between font-mono text-[11px] text-[#b3a6ab]">
              <span>{progress < 45 ? 'MOUNTING MODULES...' : progress < 85 ? 'SYNCING BUILD LOGS...' : 'INTERFACE READY'}</span>
              <button
                type="button"
                onClick={skipBoot}
                className="border border-[#ff1e42]/40 px-2 py-0.5 text-[#ff526f] hover:border-[#ff1e42] hover:text-white"
              >
                SKIP [ESC]
              </button>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
