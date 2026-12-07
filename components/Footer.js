import Link from 'next/link';
import { Compass, ArrowUpRight } from 'lucide-react';
import { SITE_PROFILE } from '../data/trips';

export default function Footer() {
  return (
    <footer className="bg-navy-950 border-t border-mountain-500/20 text-skycyan/75">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="space-y-2 max-w-md">
            <div className="flex items-center gap-2.5 text-offwhite">
              <Compass className="h-4 w-4 text-burnt-500" />
              <span className="font-editorial text-xl font-medium">{SITE_PROFILE.ownerName}</span>
            </div>
            <p className="text-xs leading-relaxed text-skycyan/60">
              Personal travel journal, mountain adventure archive, interactive route map, and INR expense tracker.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm">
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
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-skycyan/50">
          <p>Pack a bag, take the first step, and figure out the rest along the way.</p>
          <p>&copy; {new Date().getFullYear()} {SITE_PROFILE.ownerName}. Personal Travel Journal.</p>
        </div>
      </div>
    </footer>
  );
}
