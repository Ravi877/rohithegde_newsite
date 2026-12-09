import Link from 'next/link';
import { Compass, ArrowUpRight, Mail } from 'lucide-react';
import { SITE_PROFILE } from '../data/trips';

function InstagramIcon({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-navy-950 border-t border-mountain-500/20 text-skycyan/75">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-2.5">
            <div className="flex items-center gap-2.5 text-offwhite">
              <Compass className="h-4 w-4 text-burnt-500" />
              <span className="font-editorial text-xl font-medium">{SITE_PROFILE.ownerName}</span>
            </div>
            <p className="text-xs leading-relaxed text-skycyan/60 max-w-sm">
              Personal travel journal, mountain adventure archive, interactive route map, and INR expense tracker.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <Link href="/journeys" className="hover:text-white transition-colors">
              My Journeys
            </Link>
            <Link href="/travel-map" className="hover:text-white transition-colors">
              Travel Map
            </Link>
            <Link href="/expenses" className="hover:text-white transition-colors">
              Trip Expenses
            </Link>
            <Link href="/about" className="hover:text-white transition-colors">
              About Me
            </Link>
            <a
              href={SITE_PROFILE.aboutMeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-burnt-400 hover:text-burnt-500 transition-colors"
            >
              <span>info.rohithegde.in</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="lg:col-span-4 space-y-3 lg:text-right">
            <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-mountain-400">
              Connect &amp; Queries
            </div>
            <div className="flex flex-col lg:items-end gap-2 text-xs">
              <a
                href={`mailto:${SITE_PROFILE.email}`}
                className="inline-flex items-center gap-2 text-offwhite hover:text-burnt-400 transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-burnt-500" />
                <span>{SITE_PROFILE.email}</span>
              </a>
              <div className="flex flex-wrap lg:justify-end gap-2.5 pt-0.5">
                {SITE_PROFILE.instagramHandles.map((ig) => (
                  <a
                    key={ig.label}
                    href={ig.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded border border-mountain-500/30 bg-navy-900 px-3 py-1.5 text-xs font-medium text-skycyan hover:border-burnt-500 hover:text-white transition-colors"
                  >
                    <InstagramIcon className="h-3.5 w-3.5 text-burnt-400" />
                    <span>{ig.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-skycyan/50">
          <p>Pack a bag, take the first step, and figure out the rest along the way.</p>
          <p>&copy; {new Date().getFullYear()} {SITE_PROFILE.ownerName}. Personal Travel Journal.</p>
        </div>
      </div>
    </footer>
  );
}
