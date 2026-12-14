import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Download, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { profileConfig } from '../../data/profile';

interface NavItem {
  label: string;
  to: string;
}

const navItems: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Skills', to: '/skills' },
  { label: 'Experience', to: '/experience' },
  { label: 'Projects', to: '/projects' },
  { label: 'Architecture', to: '/architecture' },
  { label: 'Education', to: '/education' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const nameParts = profileConfig.name.split(' ');
  const firstName = nameParts[0];
  const lastName = nameParts.slice(1).join(' ');

  return (
    <header className="no-print sticky top-0 z-50 border-b border-[#1c2d3f] bg-[#0b0f14]/90 backdrop-blur-xl">
      <nav
        aria-label="Primary navigation"
        className="section-container flex h-14 items-center justify-between gap-4"
      >
        {/* Clean Editorial Logo */}
        <Link
          to="/"
          className="font-display text-[15px] font-semibold tracking-tight text-[#e8f2ff] transition-opacity hover:opacity-90"
        >
          {firstName}{' '}
          <span className="text-[#4a9eff]">{lastName}</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded px-2.5 py-1.5 text-[13px] font-medium transition-colors ${
                  isActive
                    ? 'text-[#4a9eff]'
                    : 'text-[#5e7c96] hover:text-[#e8f2ff]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          {profileConfig.resumePdfPath ? (
            <a
              href={profileConfig.resumePdfPath}
              download
              className="hidden sm:inline-flex items-center gap-1.5 rounded bg-[#4a9eff] px-3.5 py-1.5 text-xs font-semibold text-[#05090d] transition-opacity hover:opacity-90"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Resume
            </a>
          ) : (
            <Link
              to="/resume"
              className="hidden sm:inline-flex items-center gap-1.5 rounded bg-[#4a9eff] px-3.5 py-1.5 text-xs font-semibold text-[#05090d] transition-opacity hover:opacity-90"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Resume
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#1c2d3f] bg-[#0f1520] text-[#b8cfe0] transition-colors hover:border-[#4a9eff]/50 hover:text-[#e8f2ff] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-[#1c2d3f] bg-[#0f1520] lg:hidden"
          >
            <div className="section-container flex flex-col gap-1 py-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `rounded px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#4a9eff]/12 text-[#4a9eff]'
                        : 'text-[#7a9ab8] hover:bg-[#141e2c] hover:text-[#e8f2ff]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="mt-2 border-t border-[#1c2d3f] pt-3">
                {profileConfig.resumePdfPath ? (
                  <a
                    href={profileConfig.resumePdfPath}
                    download
                    className="flex w-full items-center justify-center gap-2 rounded bg-[#4a9eff] px-4 py-2 text-sm font-semibold text-[#05090d]"
                  >
                    <Download className="h-4 w-4" />
                    Download Resume
                  </a>
                ) : (
                  <Link
                    to="/resume"
                    className="flex w-full items-center justify-center gap-2 rounded bg-[#4a9eff] px-4 py-2 text-sm font-semibold text-[#05090d]"
                  >
                    <Download className="h-4 w-4" />
                    View / Print Resume
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
