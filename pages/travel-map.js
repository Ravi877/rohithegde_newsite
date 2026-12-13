import { Compass } from 'lucide-react';
import Layout from '../components/Layout';
import InteractiveTravelMap from '../components/InteractiveTravelMap';
import { getAllTripsChronological } from '../lib/trips';

export default function TravelMapPage({ trips }) {
  return (
    <Layout
      title="Travel Map | Rohit Hegde"
      description="Interactive Himalayan and India travel map showcasing Rohit Hegde's journeys in Uttarakhand, Himachal Pradesh, and Sikkim & Darjeeling."
      canonicalUrl="https://rohithegde.in/travel-map/"
      ogImage="/images/og/home.jpg"
      ogImageAlt="Interactive India mountain travel map by Rohit Hegde"
    >
      <section className="border-b border-mountain-500/20 bg-navy-950 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-mountain-400">
            <Compass className="h-4 w-4 text-burnt-500" />
            <span>Routes &amp; Destinations</span>
          </div>
          <h1 className="font-editorial text-4xl sm:text-6xl font-medium text-white">
            Interactive Travel Map
          </h1>
          <p className="text-base sm:text-lg text-skycyan/80 max-w-2xl leading-relaxed">
            Every marker represents a completed mountain expedition. Click a pin on the map to preview dates,
            places explored, total cost, and jump into the full journal.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-20 bg-navy-900">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <InteractiveTravelMap trips={trips} />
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
