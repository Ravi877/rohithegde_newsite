import { useState } from 'react';
import { Compass } from 'lucide-react';
import Layout from '../../components/Layout';
import TripCard from '../../components/TripCard';
import { getAllTripsChronological } from '../../lib/trips';

export default function MyJourneysPage({ trips }) {
  const [filter, setFilter] = useState('All');

  const filteredTrips =
    filter === 'All'
      ? trips
      : trips.filter((t) =>
          filter === 'Solo'
            ? t.travelStyle.toLowerCase().includes('solo')
            : t.travelStyle.toLowerCase().includes('group')
        );

  return (
    <Layout
      title="My Journeys | Rohit Hegde"
      description="All mountain treks and solo journeys — Kedarkantha, Himachal Pradesh, and Sikkim & Darjeeling."
      canonicalUrl="https://rohithegde.in/journeys/"
      ogImage="/images/og/home.jpg"
      ogImageAlt="Rohit Hegde Himalayan travel archive"
    >
      <section className="border-b border-mountain-500/20 bg-navy-950 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-mountain-400">
              <Compass className="h-4 w-4 text-burnt-500" />
              <span>Travel Archive</span>
            </div>
            <h1 className="font-editorial text-4xl sm:text-6xl font-medium text-white leading-tight">
              My Journeys
            </h1>
            <p className="text-base sm:text-lg text-skycyan/80 leading-relaxed">
              Every expedition documented chronologically with full day-by-day itineraries, places explored, photo
              galleries, personal notes, and exact INR expense breakdowns.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {['All', 'Solo', 'Group Trek'].map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`rounded-md px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    active
                      ? 'bg-burnt-500 text-white shadow'
                      : 'border border-mountain-500/30 bg-navy-900 text-skycyan hover:border-burnt-400 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-navy-900">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTrips.map((trip) => (
              <TripCard key={trip.slug} trip={trip} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}

export async function getStaticProps() {
  const trips = getAllTripsChronological();
  return {
    props: {
      trips,
    },
  };
}
