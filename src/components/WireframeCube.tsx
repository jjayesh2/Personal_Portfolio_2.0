export function WireframeCube() {
  const half = 38;
  return (
    <div
      aria-hidden="true"
      className="relative flex h-36 w-36 shrink-0 items-center justify-center rounded-full border border-[#ff1e42]/35 bg-[#070709]/90"
    >
      <div className="hud-spin-slow absolute inset-2 rounded-full border border-dashed border-[#ff1e42]/45" />
      <div className="hud-cube-scene flex items-center justify-center">
        <div className="hud-cube">
          <div
            className="hud-cube-face"
            style={{ transform: `rotateY(0deg) translateZ(${half}px)` }}
          />
          <div
            className="hud-cube-face"
            style={{ transform: `rotateY(180deg) translateZ(${half}px)` }}
          />
          <div
            className="hud-cube-face"
            style={{ transform: `rotateY(90deg) translateZ(${half}px)` }}
          />
          <div
            className="hud-cube-face"
            style={{ transform: `rotateY(-90deg) translateZ(${half}px)` }}
          />
          <div
            className="hud-cube-face"
            style={{ transform: `rotateX(90deg) translateZ(${half}px)` }}
          />
          <div
            className="hud-cube-face"
            style={{ transform: `rotateX(-90deg) translateZ(${half}px)` }}
          />
        </div>
      </div>
    </div>
  );
}
