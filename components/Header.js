import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Compass, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'My Journeys', href: '/journeys' },
  { label: 'Travel Map', href: '/travel-map' },
  { label: 'Trip Expenses', href: '/expenses' },
  { label: 'About Me', href: '/about' },
];

export default function Header() {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [router.asPath]);

  const isActive = (href) => {
    if (href === '/') return router.pathname === '/';
    return router.pathname.startsWith(href);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-navy-900/95 backdrop-blur-md border-b border-mountain-500/20 shadow-[0_8px_28px_rgba(6,21,43,0.45)]'
          : 'bg-navy-900/90 backdrop-blur-sm border-b border-white/10'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="group flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-mountain-500/50 bg-navy-800 text-burnt-500 transition-transform duration-300 group-hover:rotate-12">
              <Compass className="h-4 w-4" />
            </span>
            <div className="flex flex-col">
              <span className="font-editorial text-xl font-medium tracking-tight text-offwhite leading-none">
                Rohit Hegde
              </span>
              <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-mountain-400">
                Mountain &amp; Solo Journal
              </span>
            </div>
          </Link>

          {/* Desktop Navigation — 5 Core Sections */}
          <div className="hidden md:flex items-center gap-7 lg:gap-8">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative text-sm tracking-wide transition-colors duration-200 py-1 whitespace-nowrap ${
                    active ? 'text-white font-semibold' : 'text-skycyan/80 hover:text-white'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-burnt-500" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded text-skycyan hover:text-white hover:bg-white/10 transition-colors"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-navy-950 px-6 py-5 space-y-2">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`block py-2 text-base font-medium ${
                  active ? 'text-burnt-500' : 'text-skycyan/85 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
