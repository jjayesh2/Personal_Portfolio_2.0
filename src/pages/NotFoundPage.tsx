import { Link } from 'react-router-dom';
import { HudFrame } from '../components/HudFrame';

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <HudFrame grid label="ERROR // 404" className="p-8 text-center sm:p-12">
        <p className="font-hud text-5xl font-bold text-[#ff1e42] sm:text-6xl">404</p>
        <h1 className="mt-4 font-display text-2xl font-bold text-[#f4eff1] uppercase">
          Route Not Found
        </h1>
        <p className="mt-2 text-sm text-[#b3a6ab]">
          The requested page does not exist on this portfolio.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="bg-[#c8102e] px-5 py-2.5 font-mono text-xs font-semibold text-white uppercase hover:bg-[#e11d48]"
          >
            Return home
          </Link>
          <Link
            to="/work"
            className="border border-[#ff1e42]/50 bg-[#130b0f] px-5 py-2.5 font-mono text-xs font-semibold text-[#f4eff1] uppercase hover:border-[#ff1e42]"
          >
            View projects
          </Link>
        </div>
      </HudFrame>
    </div>
  );
}
