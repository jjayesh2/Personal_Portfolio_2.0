import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

interface SlidingTrackProps {
  children: ReactNode;
  duplicateChildren: ReactNode;
  durationSeconds?: number;
  direction?: 'rtl' | 'ltr';
  paused?: boolean;
  ariaLabel: string;
  className?: string;
}

/**
 * Shared continuous marquee track (RTL or LTR):
 * - Uses CSS keyframe translate3d on a duplicated track.
 * - Pauses on hover, focus-within, or when `paused` is true.
 * - Supports touch swipe / horizontal drag and resumes slowly after a short delay.
 * - Falls back to a normal horizontally scrollable row under prefers-reduced-motion.
 */
export function SlidingTrack({
  children,
  duplicateChildren,
  durationSeconds = 68,
  direction = 'rtl',
  paused = false,
  ariaLabel,
  className = '',
}: SlidingTrackProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [touchPaused, setTouchPaused] = useState(false);
  const resumeTimerRef = useRef<number | null>(null);
  const dragStartXRef = useRef<number | null>(null);
  const scrollStartLeftRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
      }
    };
  }, []);

  const scheduleResume = () => {
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = window.setTimeout(() => {
      setTouchPaused(false);
    }, 1800);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
    }
    setTouchPaused(true);
    if (containerRef.current && e.touches.length > 0) {
      dragStartXRef.current = e.touches[0].clientX;
      scrollStartLeftRef.current = containerRef.current.scrollLeft;
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null || !containerRef.current || e.touches.length === 0) return;
    const delta = dragStartXRef.current - e.touches[0].clientX;
    containerRef.current.scrollLeft = scrollStartLeftRef.current + delta;
  };

  const handleTouchEnd = () => {
    dragStartXRef.current = null;
    scheduleResume();
  };

  const isPaused = paused || touchPaused;

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label={ariaLabel}
      tabIndex={0}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className={`marquee-container marquee-scroll-fallback relative overflow-x-auto overflow-y-hidden focus:outline-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${className}`}
    >
      <div
        className={`marquee-track ${direction === 'ltr' ? 'marquee-track-ltr' : ''} flex items-stretch gap-6 ${
          isPaused ? 'marquee-paused' : ''
        }`}
        style={{ '--marquee-duration': `${durationSeconds}s` } as CSSProperties}
      >
        <div className="flex shrink-0 items-stretch gap-6">{children}</div>
        <div aria-hidden="true" className="marquee-duplicate flex shrink-0 items-stretch gap-6">
          {duplicateChildren}
        </div>
      </div>
    </div>
  );
}
