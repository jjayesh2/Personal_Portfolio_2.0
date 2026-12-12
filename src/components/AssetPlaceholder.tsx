interface AssetPlaceholderProps {
  title: string;
  todoPath: string;
  className?: string;
}

export function AssetPlaceholder({ title, todoPath, className = 'h-44' }: AssetPlaceholderProps) {
  return (
    <div
      className={`hud-blueprint-grid relative flex flex-col items-center justify-center border border-dashed border-[#ff1e42]/35 bg-[#10090c] p-4 text-center ${className}`}
    >
      <div
        aria-hidden="true"
        className="mb-2 h-8 w-8 rounded-full border border-[#ff1e42]/45 bg-[#ff1e42]/10 p-1.5"
      >
        <div className="h-full w-full rounded-full border border-[#ff1e42]/70" />
      </div>
      <p className="font-mono text-xs font-medium tracking-wider text-[#f4eff1] uppercase">
        {title}
      </p>
      <p className="mt-1 font-mono text-[11px] text-[#b3a6ab]">{todoPath}</p>
    </div>
  );
}
