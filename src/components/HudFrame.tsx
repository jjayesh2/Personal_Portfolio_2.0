import type { ReactNode } from 'react';

interface HudFrameProps {
  children: ReactNode;
  className?: string;
  label?: string;
  grid?: boolean;
}

export function HudFrame({ children, className = '', label, grid = false }: HudFrameProps) {
  return (
    <div
      className={`group/hud relative border border-[#ff1e42]/30 bg-[#0d0a0c]/90 transition-all duration-300 hover:border-[#ff1e42]/70 hover:shadow-[0_0_24px_rgba(255,30,66,0.12)] ${
        grid ? 'hud-blueprint-grid' : ''
      } ${className}`}
    >
      {/* Four animated HUD corner reticles */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-px -left-px h-3 w-3 border-t-2 border-l-2 border-[#ff1e42] transition-all duration-300 group-hover/hud:h-4 group-hover/hud:w-4"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-px -right-px h-3 w-3 border-t-2 border-r-2 border-[#ff1e42] transition-all duration-300 group-hover/hud:h-4 group-hover/hud:w-4"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px -left-px h-3 w-3 border-b-2 border-l-2 border-[#ff1e42] transition-all duration-300 group-hover/hud:h-4 group-hover/hud:w-4"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px -right-px h-3 w-3 border-b-2 border-r-2 border-[#ff1e42] transition-all duration-300 group-hover/hud:h-4 group-hover/hud:w-4"
      />

      {label ? (
        <div className="flex items-center justify-between border-b border-[#ff1e42]/20 px-4 py-1.5 font-mono text-[11px] tracking-widest text-[#ff526f] uppercase">
          <span>{label}</span>
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#ff1e42] opacity-80" />
        </div>
      ) : null}

      {children}
    </div>
  );
}
