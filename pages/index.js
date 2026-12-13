import Link from 'next/link';
import { ArrowRight, Calendar, Compass, MapPin, Mountain, Wallet } from 'lucide-react';
import Layout from '../components/Layout';
import MountainHeroIllustration from '../components/MountainHeroIllustration';
import TripCard from '../components/TripCard';
import { SITE_PROFILE } from '../data/trips';
import { computeOverallDashboard, formatINR, getAllTripsChronological } from '../lib/trips';

export default function Home({ trips, dashboard }) {
  const destinationSummary = dashboard.perTrip.map((t) => t.destination).join(' · ');

  return (
    <Layout
      title={SITE_PROFILE.siteTitle}
      description="Hello, I'm Rohit. Collecting mountains, memories and stories, one journey at a time."
      canonicalUrl="https://rohithegde.in/"
      ogImage="/images/og/home.jpg"
      ogImageAlt="Rohit Hegde — Himalayan Travel Journal"
    >
      {/* 1. ILLUSTRATED HIMALAYAN MOUNTAIN HERO (Inspired by attached screenshot) */}
      <MountainHeroIllustration />

      {/* 2. CLEAN TRAVEL SNAPSHOT STRIP (ACTUAL RECORDED DATA ONLY) */}
      <section className="bg-navy-900 border-y border-mountain-500/20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-mountain-400">
                <Compass className="h-3.5 w-3.5 text-burnt-500" />
                <span>Journeys</span>
              </div>
              <div className="font-editorial text-4xl sm:text-5xl text-white">
                {dashboard.numberOfTrips}
              </div>
              <p className="text-xs text-skycyan/65">Documented mountain trips</p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-mountain-400">
                <Calendar className="h-3.5 w-3.5 text-burnt-500" />
                <span>Days Travelled</span>
              </div>
              <div className="font-editorial text-4xl sm:text-5xl text-white">
                {dashboard.totalDays}
              </div>
              <p className="text-xs text-skycyan/65">{dashboard.dayBreakdown} days on the road</p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-mountain-400">
                <MapPin className="h-3.5 w-3.5 text-burnt-500" />
                <span>Places Explored</span>
              </div>
              <div className="font-editorial text-4xl sm:text-5xl text-white">
                {dashboard.uniquePlacesCount}
              </div>
              <p className="text-xs text-skycyan/65">Passes, valleys, trails &amp; cities</p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-mountain-400">
                <Wallet className="h-3.5 w-3.5 text-burnt-500" />
                <span>Total Logged Spend</span>
              </div>
              <div className="font-editorial text-4xl sm:text-5xl text-white">
                {formatINR(dashboard.totalExpenditure)}
              </div>
              <p className="text-xs text-skycyan/65">Tracked across all {dashboard.numberOfTrips} {dashboard.numberOfTrips === 1 ? 'trip' : 'trips'}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED JOURNEYS SHOWCASE */}
      <section className="py-20 lg:py-28 bg-offwhite text-navy-900">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-burnt-600">
                <Mountain className="h-4 w-4" />
                <span>My Journeys</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-5xl font-medium text-navy-900 leading-tight">
                {dashboard.tripCountWord} {dashboard.numberOfTrips === 1 ? 'Travel Chapter' : 'Travel Chapters'} So Far
              </h2>
              <p className="text-sm sm:text-base text-slateInk leading-relaxed">
                {destinationSummary} — {dashboard.numberOfTrips}{' '}
                {dashboard.numberOfTrips === 1 ? 'logged expedition' : 'logged expeditions'} spanning{' '}
                {dashboard.totalDays} days and {dashboard.uniquePlacesCount} documented places.
              </p>
            </div>

            <Link
              href="/journeys"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-burnt-600 hover:text-navy-900 transition-colors shrink-0"
            >
              <span>View All Journeys</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trips.map((trip) => (
              <TripCard key={trip.slug} trip={trip} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. QUICK EXPLORE: INTERACTIVE MAP & EXPENSE TRACKER LINKS */}
      <section className="py-16 lg:py-20 bg-navy-950 border-t border-mountain-500/20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            <Link
              href="/travel-map"
              className="group rounded-xl border border-mountain-500/25 bg-navy-900 p-8 space-y-3 transition-all hover:border-burnt-500/70"
            >
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-mountain-400">
                Interactive Route Archive
              </span>
              <h3 className="font-editorial text-3xl text-white group-hover:text-burnt-400 transition-colors">
                Explore the Travel Map
              </h3>
              <p className="text-sm text-skycyan/75 leading-relaxed">
                Click markers across {destinationSummary} to inspect routes, dates, and stops explored.
              </p>
              <div className="pt-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-burnt-500">
                <span>Open Travel Map</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>

            <Link
              href="/expenses"
              className="group rounded-xl border border-mountain-500/25 bg-navy-900 p-8 space-y-3 transition-all hover:border-burnt-500/70"
            >
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-mountain-400">
                Transparent Trip Ledger
              </span>
              <h3 className="font-editorial text-3xl text-white group-hover:text-burnt-400 transition-colors">
                My Travel Expenses ({formatINR(dashboard.totalExpenditure)})
              </h3>
              <p className="text-sm text-skycyan/75 leading-relaxed">
                Compare spending across all {dashboard.numberOfTrips} trips and {dashboard.totalDays} days — flights,
                stays, food, transport, and gear in INR (₹).
              </p>
              <div className="pt-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-burnt-500">
                <span>Open Expense Dashboard</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export async function getStaticProps() {
  const trips = getAllTripsChronological();
  const dashboard = computeOverallDashboard();

  return {
    props: {
      trips,
      dashboard,
    },
  };
}
