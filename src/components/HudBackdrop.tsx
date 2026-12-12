import { motion, useScroll, useSpring } from 'framer-motion';

export function HudBackdrop() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Top HUD scroll-progress laser */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-[#ff1e42]"
      />

      {/* Ambient vertical radar scanline sweep */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      >
        <div className="hud-scanline h-px w-full bg-gradient-to-r from-transparent via-[#ff1e42]/35 to-transparent" />
      </div>
    </>
  );
}
