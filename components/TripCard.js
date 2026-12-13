import Link from 'next/link';
import { ArrowRight, Calendar, Clock, MapPin, Wallet } from 'lucide-react';
import { computeTripExpenseSummary, formatINR } from '../lib/trips';
import { getResponsiveImageProps } from '../lib/media';

export default function TripCard({ trip }) {
  const expenseSummary = computeTripExpenseSummary(trip);
  const coverProps = getResponsiveImageProps(trip.coverImage);

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-mountain-500/20 bg-navy-800/75 transition-all duration-300 hover:border-burnt-500/70 hover:-translate-y-1 hover:shadow-[0_24px_48px_rgba(6,21,43,0.5)]">
      {/* Cover Photograph */}
      <Link href={`/journeys/${trip.slug}`} className="relative aspect-[16/10] w-full overflow-hidden block">
        <img
          {...coverProps}
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          alt={trip.coverAlt || trip.destination}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/30 to-transparent" />

        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
          <span className="rounded-sm bg-navy-950/85 backdrop-blur-sm border border-mountain-500/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-cyanlight">
            {trip.tripCode}
          </span>
          <span className="rounded-sm bg-burnt-500 px-2.5 py-1 text-[11px] font-semibold text-white">
            {trip.travelStyle}
          </span>
        </div>

        <div className="absolute bottom-4 left-5 right-5">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-skycyan/85">{trip.region}</p>
          <h3 className="mt-1 font-editorial text-2xl sm:text-3xl font-medium text-white leading-tight group-hover:text-burnt-400 transition-colors">
            {trip.destination}
          </h3>
        </div>
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col justify-between p-6 space-y-5">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-skycyan/80">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-burnt-500" />
              {trip.dateLabel}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-mountain-400" />
              {trip.durationDays} Days • {trip.nights} Nights
            </span>
          </div>

          <p className="text-sm leading-relaxed text-offwhite/80 line-clamp-3">{trip.shortIntro}</p>
        </div>

        <div className="pt-4 border-t border-white/10 space-y-4">
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-md bg-navy-900/80 px-3.5 py-2.5 border border-white/10">
              <div className="flex items-center gap-1.5 text-skycyan/60">
                <Wallet className="h-3 w-3 text-burnt-500" />
                <span>Total Expenses</span>
              </div>
              <div className="mt-1 text-sm font-bold text-white">
                {formatINR(expenseSummary.totalSpent)}
              </div>
            </div>
            <div className="rounded-md bg-navy-900/80 px-3.5 py-2.5 border border-white/10">
              <div className="flex items-center gap-1.5 text-skycyan/60">
                <MapPin className="h-3 w-3 text-mountain-400" />
                <span>Places Visited</span>
              </div>
              <div className="mt-1 text-sm font-bold text-white">
                {trip.placesVisited.length} Places
              </div>
            </div>
          </div>

          <Link
            href={`/journeys/${trip.slug}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-burnt-500 px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-burnt-600"
          >
            <span>Explore Full Journey</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
