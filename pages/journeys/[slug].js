import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  MapPin,
  Moon,
  Mountain,
  Sparkles,
  User,
  Wallet,
  ArrowUpRight,
} from 'lucide-react';
import Layout from '../../components/Layout';
import InteractiveItinerary from '../../components/InteractiveItinerary';
import ExpenseDashboard from '../../components/ExpenseDashboard';
import PhotoGalleryLightbox from '../../components/PhotoGalleryLightbox';
import PlanningSection from '../../components/PlanningSection';
import { getResponsiveImageProps } from '../../lib/media';
import {
  computeTripExpenseSummary,
  formatINR,
  getAllTripSlugs,
  getAllTripsChronological,
  getTripBySlug,
} from '../../lib/trips';

export default function TripDetailPage({ trip, prevTrip, nextTrip, canonicalUrl }) {
  const expenseSummary = computeTripExpenseSummary(trip);

  return (
    <Layout
      title={`${trip.destination} | Rohit Hegde`}
      description={trip.shortIntro}
      canonicalUrl={canonicalUrl}
      ogImage={trip.ogImage}
      ogImageAlt={trip.coverAlt || trip.destination}
      ogType="article"
    >
      {/* HERO COVER */}
      <section className="relative min-h-[72vh] flex items-end pb-14 pt-28 overflow-hidden bg-navy-950 border-b border-mountain-500/20">
        <img
          {...getResponsiveImageProps(trip.coverImage)}
          sizes="100vw"
          alt={trip.coverAlt || trip.destination}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-900/60 to-navy-900/25" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full space-y-6">
          <Link
            href="/journeys"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-burnt-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to My Journeys</span>
          </Link>

          <div className="space-y-3 max-w-4xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-sm bg-burnt-500 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-white">
                {trip.tripCode}
              </span>
              <span className="rounded-sm border border-mountain-400/40 bg-navy-900/80 backdrop-blur-sm px-3 py-1 text-[11px] font-semibold text-cyanlight">
                {trip.travelStyle}
              </span>
              <span className="text-xs font-medium uppercase tracking-[0.16em] text-skycyan">
                {trip.region}
              </span>
            </div>

            <h1 className="font-editorial text-4xl sm:text-6xl font-medium text-white leading-tight">
              {trip.destination}
            </h1>
            <p className="text-base sm:text-lg text-offwhite/90 max-w-2xl leading-relaxed">
              {trip.shortIntro}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION QUICK-JUMP BAR */}
      <nav className="sticky top-20 z-30 border-b border-mountain-500/20 bg-navy-950/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-nowrap overflow-x-auto sm:flex-wrap sm:overflow-visible items-center gap-x-6 gap-y-2 py-3.5 text-xs font-bold uppercase tracking-[0.13em] text-skycyan/80 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <a href="#overview" className="hover:text-burnt-400 whitespace-nowrap transition-colors">
              Overview
            </a>
            <a href="#story" className="hover:text-burnt-400 whitespace-nowrap transition-colors">
              Story &amp; Highlights
            </a>
            <a href="#gallery" className="hover:text-burnt-400 whitespace-nowrap transition-colors">
              Photo Gallery
            </a>
            <a href="#itinerary" className="hover:text-burnt-400 whitespace-nowrap transition-colors">
              Day-by-Day Itinerary
            </a>
            <a href="#places" className="hover:text-burnt-400 whitespace-nowrap transition-colors">
              Places Explored ({trip.placesVisited.length})
            </a>
            <a href="#expenses" className="hover:text-burnt-400 whitespace-nowrap transition-colors">
              Expense Breakdown
            </a>
            <a href="#notes" className="hover:text-burnt-400 whitespace-nowrap transition-colors">
              Personal Notes
            </a>
            <a href="#plan" className="hover:text-burnt-400 whitespace-nowrap transition-colors">
              Planning This Trip?
            </a>
          </div>
        </div>
      </nav>

      {/* A. TRIP OVERVIEW */}
      <section id="overview" className="py-16 lg:py-20 bg-navy-900 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-mountain-400">A. Trip Overview</p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-white">{trip.title}</h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="rounded-lg border border-white/10 bg-navy-800/80 p-4 space-y-1">
              <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-skycyan/65">
                <Calendar className="h-3.5 w-3.5 text-burnt-500" />
                <span>Travel Dates</span>
              </div>
              <div className="text-sm font-semibold text-white">{trip.dateLabel}</div>
            </div>

            <div className="rounded-lg border border-white/10 bg-navy-800/80 p-4 space-y-1">
              <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-skycyan/65">
                <Clock className="h-3.5 w-3.5 text-mountain-400" />
                <span>Days</span>
              </div>
              <div className="text-sm font-semibold text-white">{trip.durationDays} Days</div>
            </div>

            <div className="rounded-lg border border-white/10 bg-navy-800/80 p-4 space-y-1">
              <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-skycyan/65">
                <Moon className="h-3.5 w-3.5 text-mountain-400" />
                <span>Nights</span>
              </div>
              <div className="text-sm font-semibold text-white">{trip.nights} Nights</div>
            </div>

            <div className="rounded-lg border border-white/10 bg-navy-800/80 p-4 space-y-1">
              <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-skycyan/65">
                <User className="h-3.5 w-3.5 text-burnt-500" />
                <span>Travel Style</span>
              </div>
              <div className="text-sm font-semibold text-white">{trip.travelStyle}</div>
            </div>

            <div className="rounded-lg border border-white/10 bg-navy-800/80 p-4 space-y-1">
              <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-skycyan/65">
                <MapPin className="h-3.5 w-3.5 text-mountain-400" />
                <span>Route</span>
              </div>
              <div className="text-xs font-semibold text-white leading-snug">{trip.startingLocation}</div>
            </div>

            <div className="rounded-lg border border-burnt-500/40 bg-navy-800 p-4 space-y-1">
              <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-skycyan/65">
                <Wallet className="h-3.5 w-3.5 text-burnt-500" />
                <span>Actual Spend</span>
              </div>
              <div className="text-base font-bold text-burnt-400">
                {formatINR(expenseSummary.totalSpent)}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-xl border border-white/10 bg-navy-800/75 p-6 sm:p-8 space-y-4">
              <h3 className="font-editorial text-2xl text-white">Key Trip Facts &amp; Details</h3>
              <ul className="space-y-2.5 text-sm text-offwhite/90">
                {trip.tripFacts.map((fact) => (
                  <li key={fact} className="flex items-start gap-3">
                    <CheckCircle2 className="h-4 w-4 text-burnt-500 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{fact}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 rounded-xl border border-white/10 bg-navy-800/75 p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-mountain-400">
                <BedDouble className="h-4 w-4 text-burnt-500" />
                <span>Hostels &amp; Stays</span>
              </div>
              <ul className="space-y-3 text-sm text-offwhite/90">
                {(trip.hostelsAndStays || []).map((stay) => (
                  <li key={stay} className="rounded-md border border-white/10 bg-navy-900/70 px-4 py-3">
                    {stay}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* B. STORY & SPECIAL ENCOUNTERS (OFF-WHITE CONTRAST SECTION) */}
      <section id="story" className="py-16 lg:py-24 bg-offwhite text-navy-900 border-b border-skycyan/40">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-14">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-burnt-600">
              Journal Narrative
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-medium text-navy-900">
              Story &amp; Experiences
            </h2>
          </div>

          {trip.story.map((chapter, idx) => (
            <div key={chapter.heading || idx} className="space-y-6">
              {chapter.heading && (
                <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-navy-900">
                  {chapter.heading}
                </h3>
              )}
              <div className="space-y-4 text-base sm:text-lg leading-relaxed text-slateInk">
                {chapter.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
              </div>
              {chapter.image && (
                <figure className="pt-2">
                  <div className="overflow-hidden rounded-xl border border-navy-900/10 shadow-lg">
                    <img
                      {...getResponsiveImageProps(chapter.image)}
                      sizes="(max-width: 768px) 100vw, 800px"
                      alt={chapter.imageAlt || chapter.heading || trip.destination}
                      loading="lazy"
                      decoding="async"
                      className="w-full aspect-[16/9] object-cover"
                    />
                  </div>
                </figure>
              )}
            </div>
          ))}

          {/* Special Highlight Cards for Sikkim & Darjeeling */}
          {trip.specialStories && (
            <div className="space-y-8 pt-4">
              {/* Darjeeling Marathon */}
              {trip.specialStories.marathon && (
                <div className="rounded-xl border border-mountain-500/40 bg-skycyan/25 p-7 sm:p-9 space-y-4">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-navy-900">
                    <span className="rounded bg-navy-900 px-3 py-1 text-cyanlight">Special Experience</span>
                    <span>{trip.specialStories.marathon.wakeUp}</span>
                    <span>•</span>
                    <span>{trip.specialStories.marathon.altitude}</span>
                    <span>•</span>
                    <span>{trip.specialStories.marathon.temperature}</span>
                  </div>
                  <h3 className="font-editorial text-3xl text-navy-900">
                    {trip.specialStories.marathon.title}
                  </h3>
                  <p className="text-base leading-relaxed text-slateInk">
                    {trip.specialStories.marathon.summary}
                  </p>
                </div>
              )}

              {/* Nim Dorjee Sherpa Encounter */}
              {trip.specialStories.sherpaEncounter && (
                <div className="rounded-xl bg-navy-900 text-white p-7 sm:p-10 shadow-xl space-y-5 border border-mountain-500/30">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-burnt-400">
                    <Mountain className="h-4 w-4" />
                    <span>Unexpected Encounter on the Road</span>
                  </div>
                  <h3 className="font-editorial text-3xl sm:text-4xl text-white">
                    {trip.specialStories.sherpaEncounter.title}
                  </h3>
                  <p className="text-base leading-relaxed text-skycyan/90">
                    {trip.specialStories.sherpaEncounter.story}
                  </p>
                  <div className="pt-2 border-t border-white/10">
                    <div className="text-xs font-bold uppercase tracking-[0.14em] text-mountain-400 mb-3">
                      Achievements Shared During Our Conversation:
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      {trip.specialStories.sherpaEncounter.achievements.map((ach) => (
                        <span
                          key={ach}
                          className="rounded-md border border-burnt-500/40 bg-navy-800 px-3.5 py-1.5 text-xs font-semibold text-white"
                        >
                          {ach}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* B2. PHOTO GALLERY */}
      <section id="gallery" className="py-16 lg:py-24 bg-navy-950 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-mountain-400">
              B. Photo Gallery
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-white">Photo Gallery</h2>
            <p className="text-sm text-skycyan/70">
              Click any photo to view full screen.
            </p>
          </div>
          <PhotoGalleryLightbox photos={trip.gallery} tripName={trip.destination} />
        </div>
      </section>

      {/* C. DAY-BY-DAY ITINERARY */}
      <section id="itinerary" className="py-16 lg:py-24 bg-navy-900 border-b border-white/10">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-mountain-400">
              C. Day-by-Day Timeline
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-white">
              Itinerary ({trip.itinerary.length} Days)
            </h2>
          </div>
          <InteractiveItinerary itinerary={trip.itinerary} />
        </div>
      </section>

      {/* PLACES EXPLORED */}
      <section id="places" className="py-16 lg:py-20 bg-navy-950 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-mountain-400">
                Places Explored
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl text-white">
                {trip.placesVisited.length} Stops Along This Journey
              </h2>
            </div>
            <Link
              href="/travel-map"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-burnt-400 hover:text-white transition-colors"
            >
              <span>View on Interactive Travel Map</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {trip.placesVisited.map((place, idx) => (
              <div
                key={place.name}
                className="rounded-lg border border-white/10 bg-navy-900/90 p-4 space-y-2 hover:border-mountain-400/50 transition-colors"
              >
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.14em] text-burnt-400">
                  <span>
                    {String(idx + 1).padStart(2, '0')} • {place.category}
                  </span>
                  <MapPin className="h-3.5 w-3.5 text-mountain-400" />
                </div>
                <h3 className="font-editorial text-xl text-white">{place.name}</h3>
                <p className="text-xs leading-relaxed text-skycyan/70">{place.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* D. EXPENSE BREAKDOWN */}
      <section id="expenses" className="py-16 lg:py-24 bg-navy-900 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-mountain-400">
                D. Expense Breakdown (INR ₹)
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl text-white">
                How Much This Trip Cost
              </h2>
            </div>
            <Link
              href="/expenses"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-burnt-400 hover:text-white transition-colors"
            >
              <span>Compare All Trips</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <ExpenseDashboard trip={trip} />
        </div>
      </section>

      {/* E. PERSONAL NOTES & EXPERIENCES */}
      <section id="notes" className="py-16 lg:py-24 bg-offwhite text-navy-900 border-b border-skycyan/40">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-burnt-600">
              <Sparkles className="h-4 w-4" />
              <span>E. Personal Notes &amp; Experiences</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-5xl font-medium text-navy-900">
              Moments, Lessons &amp; Reflections
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { label: 'Best Moments', items: trip.personalNotes?.bestMoments },
              { label: 'Unexpected Experiences', items: trip.personalNotes?.unexpectedExperiences },
              { label: 'People I Met', items: trip.personalNotes?.peopleIMet },
              { label: 'Places I Loved', items: trip.personalNotes?.placesILoved },
              { label: 'Challenges', items: trip.personalNotes?.challenges },
              { label: 'Lessons Learned', items: trip.personalNotes?.lessonsLearned },
              { label: 'Things I Would Do Differently', items: trip.personalNotes?.doDifferently },
            ]
              .filter((section) => section.items && section.items.length > 0)
              .map((section) => (
                <div
                  key={section.label}
                  className="rounded-xl border border-navy-900/10 bg-white p-6 shadow-xs space-y-3"
                >
                  <span className="font-hand text-2xl text-burnt-600 block">{section.label}</span>
                  <ul className="space-y-2 text-sm leading-relaxed text-slateInk">
                    {section.items.map((note) => (
                      <li key={note} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-mountain-500 shrink-0" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* PLANNING THIS TRIP? */}
      <PlanningSection trip={trip} expenseSummary={expenseSummary} />

      {/* PREV / NEXT JOURNEY NAVIGATION */}
      <section className="py-12 bg-navy-950">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {prevTrip ? (
              <Link
                href={`/journeys/${prevTrip.slug}`}
                className="group rounded-xl border border-white/10 bg-navy-900 p-6 hover:border-burnt-500/60 transition-colors"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-burnt-400">
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                  <span>Previous Journey</span>
                </div>
                <div className="mt-2 font-editorial text-2xl text-white">{prevTrip.destination}</div>
              </Link>
            ) : (
              <div />
            )}

            {nextTrip ? (
              <Link
                href={`/journeys/${nextTrip.slug}`}
                className="group rounded-xl border border-white/10 bg-navy-900 p-6 text-right hover:border-burnt-500/60 transition-colors"
              >
                <div className="flex items-center justify-end gap-2 text-xs font-bold uppercase tracking-[0.14em] text-burnt-400">
                  <span>Next Journey</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
                <div className="mt-2 font-editorial text-2xl text-white">{nextTrip.destination}</div>
              </Link>
            ) : (
              <Link
                href="/journeys"
                className="group rounded-xl border border-white/10 bg-navy-900 p-6 text-right hover:border-burnt-500/60 transition-colors"
              >
                <div className="flex items-center justify-end gap-2 text-xs font-bold uppercase tracking-[0.14em] text-mountain-400">
                  <Compass className="h-3.5 w-3.5" />
                  <span>All Journeys</span>
                </div>
                <div className="mt-2 font-editorial text-2xl text-white">Back to Archive</div>
              </Link>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
}

export async function getStaticPaths() {
  const paths = getAllTripSlugs();
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const allTrips = getAllTripsChronological();
  const trip = getTripBySlug(params.slug);
  const index = allTrips.findIndex((t) => t.slug === params.slug);
  const prevTrip = index > 0 ? allTrips[index - 1] : null;
  const nextTrip = index >= 0 && index < allTrips.length - 1 ? allTrips[index + 1] : null;

  return {
    props: {
      trip,
      prevTrip,
      nextTrip,
      canonicalUrl: `https://rohithegde.in/journeys/${params.slug}/`,
    },
  };
}
