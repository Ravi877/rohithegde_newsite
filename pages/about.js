import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Compass, Mail, Mountain } from 'lucide-react';
import Layout from '../components/Layout';
import { SITE_PROFILE } from '../data/trips';
import { getResponsiveImageProps } from '../lib/media';

function InstagramIcon({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function AboutPage() {
  const portraitProps = getResponsiveImageProps(SITE_PROFILE.profileImage);

  return (
    <Layout
      title="About Me | Rohit Hegde"
      description="About Rohit Hegde — solo travelling, trekking, mountains, camping, and exploring local places."
      canonicalUrl="https://rohithegde.in/about/"
      ogImage="/images/og/home.jpg"
      ogImageAlt="Rohit Hegde — Mountain Travel Journal"
    >
      <section className="py-16 lg:py-24 bg-navy-900">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Portrait & Connect Card */}
            <div className="lg:col-span-5 space-y-5">
              <div className="overflow-hidden rounded-xl border border-mountain-500/30 bg-navy-800 shadow-2xl">
                <img
                  {...portraitProps}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  alt="Portrait of Rohit Hegde"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full aspect-[4/5] object-cover object-top"
                />
              </div>

              <div className="rounded-xl border border-white/10 bg-navy-800/80 p-5 space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-mountain-400">
                  <Compass className="h-3.5 w-3.5 text-burnt-500" />
                  <span>Connect &amp; Queries</span>
                </div>

                <a
                  href={`mailto:${SITE_PROFILE.email}`}
                  className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-navy-900/75 px-3.5 py-2.5 text-xs sm:text-sm text-offwhite hover:border-burnt-500 transition-colors break-all"
                >
                  <Mail className="h-4 w-4 text-burnt-400 shrink-0" />
                  <span>{SITE_PROFILE.email}</span>
                </a>

                <div className="grid grid-cols-2 gap-2.5">
                  {SITE_PROFILE.instagramHandles.map((ig) => (
                    <a
                      key={ig.label}
                      href={ig.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-mountain-500/30 bg-navy-900/75 px-3 py-2 text-xs font-semibold text-skycyan hover:border-burnt-500 hover:text-white transition-colors"
                    >
                      <InstagramIcon className="h-3.5 w-3.5 text-burnt-400 shrink-0" />
                      <span>{ig.label}</span>
                    </a>
                  ))}
                </div>

                <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="text-skycyan/65">Existing Profile</span>
                  <a
                    href={SITE_PROFILE.aboutMeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-burnt-400 hover:text-white transition-colors"
                  >
                    <span>info.rohithegde.in</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Personal About Me Text + Travel Interests */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-mountain-400">About Me</p>
                <h1 className="font-editorial text-4xl sm:text-5xl font-medium text-white leading-tight">
                  {SITE_PROFILE.ownerName}
                </h1>
              </div>

              <div className="space-y-5 text-base sm:text-lg leading-relaxed text-offwhite/90">
                {SITE_PROFILE.aboutParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="rounded-xl border border-mountain-500/25 bg-navy-800/70 p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-burnt-400">
                  <Mountain className="h-4 w-4" />
                  <span>What Draws Me Out There</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {SITE_PROFILE.travelPassions.map((passion) => (
                    <span
                      key={passion}
                      className="rounded-md border border-white/10 bg-navy-900 px-3.5 py-1.5 text-xs font-medium text-skycyan"
                    >
                      {passion}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/journeys"
                  className="inline-flex items-center gap-2 rounded-md bg-burnt-500 px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-burnt-600 transition-colors"
                >
                  <span>Explore My Journeys</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/travel-map"
                  className="inline-flex items-center gap-2 rounded-md border border-mountain-500/40 px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-skycyan hover:border-white hover:text-white transition-colors"
                >
                  <span>View Travel Map</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
