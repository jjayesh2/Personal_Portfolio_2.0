import { useEffect, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';

interface HudRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Futuristic HUD viewport reveal:
 * - Renders at full visibility during SSR so search engines and initial paint never block.
 * - On client scroll, applies a crisp HUD reticle upward lock-in animation.
 */
export function HudReveal({ children, className = '', delay = 0 }: HudRevealProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.92, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
