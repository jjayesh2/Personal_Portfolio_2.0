import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { HiOutlineMenu, HiOutlineX } from 'react-icons/hi';
import { IDENTITY } from '../data/content';

const NAV_ITEMS = [
  { to: '/work', label: 'Work' },
  { to: '/achievements', label: 'Achievements' },
  { to: '/certificates', label: 'Certificates' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#ff1e42]/30 bg-[#070709]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          to="/"
          className="group flex items-center gap-3 font-display text-base font-bold tracking-wider text-[#f4eff1] uppercase"
        >
          <span className="relative flex h-8 w-8 items-center justify-center border border-[#ff1e42]/60 bg-[#130b0f] font-mono text-xs text-[#ff526f] transition-colors group-hover:border-[#ff1e42] group-hover:text-white">
            JJ
          </span>
          <span className="hidden sm:inline">{IDENTITY.displayName}</span>
          <span className="sr-only sm:hidden">{IDENTITY.fullName}</span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const active =
              pathname === item.to ||
              (item.to === '/work' && pathname.startsWith('/work/'));
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={`relative px-3 py-1.5 font-mono text-xs tracking-wider uppercase transition-colors ${
                  active
                    ? 'text-[#ff526f]'
                    : 'text-[#b3a6ab] hover:text-[#f4eff1]'
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="nav-active-pill"
                    aria-hidden="true"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 border border-[#ff1e42]/60 bg-[#ff1e42]/15"
                  />
                ) : null}
                <span className="relative z-10">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Persistent GitHub + LinkedIn links + mobile menu button */}
        <div className="flex items-center gap-2">
          <a
            href={IDENTITY.githubUrl}
            target="_blank"
            rel="me noopener"
            aria-label="Jayesh Sanjay Jadhav on GitHub"
            title="GitHub (jjayesh2)"
            className="flex h-9 w-9 items-center justify-center border border-[#ff1e42]/35 bg-[#0d0a0c] text-[#f4eff1] transition-colors hover:border-[#ff1e42] hover:bg-[#ff1e42]/15 hover:text-[#ff526f]"
          >
            <FaGithub className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={IDENTITY.linkedinUrl}
            target="_blank"
            rel="me noopener"
            aria-label="Jayesh Sanjay Jadhav on LinkedIn"
            title="LinkedIn (jayeshjadhav11)"
            className="flex h-9 w-9 items-center justify-center border border-[#ff1e42]/35 bg-[#0d0a0c] text-[#f4eff1] transition-colors hover:border-[#ff1e42] hover:bg-[#ff1e42]/15 hover:text-[#ff526f]"
          >
            <FaLinkedinIn className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-9 w-9 items-center justify-center border border-[#ff1e42]/40 bg-[#0d0a0c] text-[#f4eff1] md:hidden"
          >
            {menuOpen ? (
              <HiOutlineX className="h-5 w-5" aria-hidden="true" />
            ) : (
              <HiOutlineMenu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen ? (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-t border-[#ff1e42]/25 bg-[#0a0709] px-4 py-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `block px-3 py-2 font-mono text-xs tracking-wider uppercase ${
                      isActive
                        ? 'border-l-2 border-[#ff1e42] bg-[#ff1e42]/12 text-[#ff526f]'
                        : 'text-[#b3a6ab] hover:bg-[#ff1e42]/10 hover:text-[#f4eff1]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
