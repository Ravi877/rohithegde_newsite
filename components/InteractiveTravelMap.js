import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Calendar, Clock, MapPin, Navigation, Wallet, ArrowUpRight } from 'lucide-react';
import { computeTripExpenseSummary, formatINR } from '../lib/trips';
import { getResponsiveImageProps } from '../lib/media';

export default function InteractiveTravelMap({ trips }) {
  const [selectedSlug, setSelectedSlug] = useState(trips[0]?.slug || '');
  const selectedTrip = trips.find((t) => t.slug === selectedSlug) || trips[0];
  const expenseSummary = computeTripExpenseSummary(selectedTrip);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left: Interactive Illustrated India Expedition Map */}
      <div className="lg:col-span-7 rounded-xl border border-mountain-500/25 bg-navy-950 p-4 sm:p-6 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-mountain-400">
            <Navigation className="h-4 w-4 text-burnt-500" />
            <span>Click any expedition marker to explore</span>
          </div>
          <div className="flex items-center gap-3 text-[11px] text-skycyan/75">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-burnt-500" />
              Selected Trip
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-mountain-500" />
              Explored Region
            </span>
          </div>
        </div>

        {/* SVG India & Himalayan Contour Map */}
        <div className="relative w-full aspect-[4/4.3] rounded-lg bg-gradient-to-b from-[#091D3A] via-[#0E2952] to-[#081933] overflow-hidden border border-white/10">
          <svg viewBox="0 0 600 640" className="h-full w-full" aria-label="Interactive travel map of India">
            {/* Subtle Latitude/Longitude Grid */}
            <g stroke="#58BDCA" strokeOpacity="0.1" strokeWidth="1" strokeDasharray="4 4">
              <line x1="0" y1="120" x2="600" y2="120" />
              <line x1="0" y1="240" x2="600" y2="240" />
              <line x1="0" y1="360" x2="600" y2="360" />
              <line x1="0" y1="480" x2="600" y2="480" />
              <line x1="150" y1="0" x2="150" y2="640" />
              <line x1="300" y1="0" x2="300" y2="640" />
              <line x1="450" y1="0" x2="450" y2="640" />
            </g>

            {/* Stylized India Silhouette */}
            <path
              d="M210 38 L248 26 L282 44 L298 68 L272 95 L292 122 L322 146 L360 162 L405 170 L432 162 L462 178 L496 168 L534 190 L518 228 L482 246 L450 232 L434 258 L412 278 L392 316 L354 344 L318 396 L285 455 L268 515 L252 578 L234 596 L216 560 L195 496 L180 434 L162 372 L134 328 L96 296 L110 264 L138 242 L130 202 L156 172 L175 135 L164 96 L188 64 Z"
              fill="#123261"
              stroke="#58BDCA"
              strokeWidth="2"
              strokeOpacity="0.45"
            />

            {/* Himalayan Mountain Arc Highlight */}
            <path
              d="M180 88 Q260 128 345 155 T470 175"
              fill="none"
              stroke="#96FFFF"
              strokeWidth="2"
              strokeOpacity="0.35"
              strokeDasharray="5 5"
            />

            {/* Home Origin Pin: Bengaluru, Karnataka */}
            <g transform="translate(226, 512)">
              <circle r="5" fill="#C8EFF9" />
              <circle r="11" fill="none" stroke="#C8EFF9" strokeOpacity="0.35" strokeWidth="1.5" />
              <text
                x="14"
                y="4"
                fill="#C8EFF9"
                fontSize="11"
                fontWeight="600"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                Bengaluru (Home)
              </text>
            </g>

            {/* Dashed Journey Flight/Route Arcs from Bengaluru */}
            {trips.map((trip) => {
              const tx = (trip.mapPin.xPercent / 100) * 600;
              const ty = (trip.mapPin.yPercent / 100) * 640;
              const isSelected = trip.slug === selectedTrip?.slug;
              const ctrlX = (226 + tx) / 2 - 25;
              const ctrlY = (512 + ty) / 2;
              return (
                <path
                  key={`arc-${trip.slug}`}
                  d={`M226 512 Q${ctrlX} ${ctrlY} ${tx} ${ty}`}
                  fill="none"
                  stroke={isSelected ? '#F27D42' : '#58BDCA'}
                  strokeWidth={isSelected ? '2.5' : '1.4'}
                  strokeOpacity={isSelected ? '0.9' : '0.35'}
                  strokeDasharray={isSelected ? '6 4' : '3 5'}
                />
              );
            })}
          </svg>

          {/* Interactive HTML Pins Layered Over SVG for Crisp Accessibility */}
          {trips.map((trip) => {
            const isSelected = trip.slug === selectedTrip?.slug;
            return (
              <button
                key={trip.slug}
                type="button"
                onClick={() => setSelectedSlug(trip.slug)}
                style={{
                  left: `${trip.mapPin.xPercent}%`,
                  top: `${trip.mapPin.yPercent}%`,
                }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer focus:outline-none"
                aria-label={`Select ${trip.destination}`}
              >
                <span className="relative flex h-7 w-7 items-center justify-center">
                  {isSelected && (
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-burnt-500 opacity-60" />
                  )}
                  <span
                    className={`relative flex h-5 w-5 items-center justify-center rounded-full border-2 border-white shadow-lg transition-transform duration-200 ${
                      isSelected ? 'bg-burnt-500 scale-125' : 'bg-mountain-500 group-hover:scale-110'
                    }`}
                  />
                </span>
                <span
                  className={`mt-1.5 whitespace-nowrap rounded px-2.5 py-0.5 text-[11px] font-semibold shadow-md transition-colors ${
                    isSelected
                      ? 'bg-burnt-500 text-white'
                      : 'bg-navy-900/90 text-skycyan border border-white/15 group-hover:border-burnt-400'
                  }`}
                >
                  {trip.destination}
                </span>
              </button>
            );
          })}
        </div>

        {/* Quick Trip Marker Selector Bar */}
        <div className="mt-4 flex flex-wrap gap-2.5">
          {trips.map((trip) => {
            const active = trip.slug === selectedTrip?.slug;
            return (
              <button
                key={trip.slug}
                type="button"
                onClick={() => setSelectedSlug(trip.slug)}
                className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-burnt-500 text-white shadow'
                    : 'bg-navy-900 text-skycyan/80 border border-white/10 hover:border-mountain-500/60 hover:text-white'
                }`}
              >
                <MapPin className="h-3.5 w-3.5" />
                <span>{trip.mapPin.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Selected Trip Preview Card */}
      {selectedTrip && (
        <div className="lg:col-span-5 rounded-xl border border-mountain-500/25 bg-navy-800/80 overflow-hidden shadow-2xl">
          <div className="relative aspect-[16/10] w-full overflow-hidden">
            <img
              {...getResponsiveImageProps(selectedTrip.coverImage)}
              sizes="(max-width: 1024px) 100vw, 42vw"
              alt={selectedTrip.coverAlt || selectedTrip.destination}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-transparent" />
            <div className="absolute top-4 left-4">
              <span className="rounded-sm bg-burnt-500 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                {selectedTrip.tripCode}
              </span>
            </div>
            <div className="absolute bottom-4 left-5 right-5">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-cyanlight">
                {selectedTrip.region}
              </p>
              <h3 className="font-editorial text-3xl text-white mt-0.5">{selectedTrip.destination}</h3>
            </div>
          </div>

          <div className="p-6 space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mountain-400">
                {selectedTrip.title}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-offwhite/85">{selectedTrip.shortIntro}</p>
            </div>

            <div className="grid grid-cols-3 gap-3 text-xs">
              <div className="rounded bg-navy-900/90 p-3 border border-white/10">
                <div className="flex items-center gap-1 text-skycyan/60">
                  <Calendar className="h-3 w-3 text-burnt-500" />
                  <span>Dates</span>
                </div>
                <div className="mt-1 font-semibold text-white">{selectedTrip.dateLabel}</div>
              </div>
              <div className="rounded bg-navy-900/90 p-3 border border-white/10">
                <div className="flex items-center gap-1 text-skycyan/60">
                  <Clock className="h-3 w-3 text-mountain-400" />
                  <span>Duration</span>
                </div>
                <div className="mt-1 font-semibold text-white">
                  {selectedTrip.durationDays} Days / {selectedTrip.nights} Nights
                </div>
              </div>
              <div className="rounded bg-navy-900/90 p-3 border border-white/10">
                <div className="flex items-center gap-1 text-skycyan/60">
                  <Wallet className="h-3 w-3 text-burnt-500" />
                  <span>Spent</span>
                </div>
                <div className="mt-1 font-semibold text-white">
                  {formatINR(expenseSummary.totalSpent)}
                </div>
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-skycyan/70 mb-2">
                Places Explored ({selectedTrip.placesVisited.length})
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selectedTrip.placesVisited.slice(0, 8).map((place) => (
                  <span
                    key={place.name}
                    className="rounded border border-white/10 bg-navy-900/70 px-2.5 py-1 text-[11px] text-offwhite/85"
                  >
                    {place.name}
                  </span>
                ))}
                {selectedTrip.placesVisited.length > 8 && (
                  <span className="rounded bg-navy-900/50 px-2.5 py-1 text-[11px] text-mountain-400">
                    +{selectedTrip.placesVisited.length - 8} more
                  </span>
                )}
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <Link
                href={`/journeys/${selectedTrip.slug}`}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-md bg-burnt-500 px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-burnt-600 transition-colors"
              >
                <span>Open Full Trip Journal</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(selectedTrip.destination)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-md border border-mountain-500/40 px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-skycyan hover:border-mountain-400 hover:text-white transition-colors"
              >
                <span>Google Maps</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
