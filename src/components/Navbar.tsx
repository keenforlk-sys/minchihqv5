import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import Logo from './Logo';

const links = [
  { label: 'Business', to: '/business' },
  { label: 'Apps', to: '/apps' },
  { label: 'Pro', to: '/pro' },
  { label: 'AI', to: '/ai' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-white/85 backdrop-blur-xl border-b border-navy-100' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex h-16 lg:h-20 items-center justify-between">
          <Link to="/" className="transition-transform duration-300 hover:scale-[1.02]" aria-label="Minchi home">
            <Logo />
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `relative px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                    isActive ? 'text-navy-800' : 'text-navy-500 hover:text-navy-800'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {l.label}
                    <span
                      className={`absolute left-4 right-4 -bottom-px h-px gradient-brand transition-transform duration-300 origin-left ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href="https://business.minchihq.com/login"
              className="text-sm font-medium text-navy-500 transition-colors duration-300 hover:text-navy-800"
            >
              Log in
            </a>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-navy-800 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-navy-700 hover:gap-3"
            >
              Let's Talk
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-full text-navy-800 hover:bg-navy-50 transition-colors"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-500 bg-white border-b border-navy-100 ${
          open ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-5 py-6 space-y-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `block rounded-xl px-4 py-3.5 text-base font-medium transition-colors ${
                  isActive ? 'bg-navy-50 text-navy-800' : 'text-navy-600 hover:bg-navy-50'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <a
            href="https://business.minchihq.com/login"
            className="mt-3 flex items-center justify-center gap-2 rounded-full border border-navy-100 px-5 py-3.5 text-sm font-semibold text-navy-800 transition-colors hover:bg-navy-50"
          >
            Log in
          </a>
          <Link
            to="/contact"
            className="flex items-center justify-center gap-2 rounded-full gradient-brand px-5 py-3.5 text-sm font-semibold text-white"
          >
            Let's Talk
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}
