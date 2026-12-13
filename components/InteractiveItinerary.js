import { useState } from 'react';
import { Calendar, ChevronDown, Train, FileText, Camera, MapPin, BedDouble, Lightbulb } from 'lucide-react';
import { getResponsiveImageProps } from '../lib/media';

export default function InteractiveItinerary({ itinerary = [] }) {
  const [expandedDay, setExpandedDay] = useState(0);

  return (
    <div className="relative space-y-4">
      {/* Vertical timeline spine */}
      <div className="hidden sm:block absolute left-6 top-6 bottom-6 w-px bg-mountain-500/25" />

      {itinerary.map((item, idx) => {
        const isOpen = expandedDay === idx;
        return (
          <div key={item.day ?? idx} className="relative sm:pl-16">
            {/* Day Marker */}
            <div
              className={`hidden sm:flex absolute left-2 top-5 h-8 w-8 items-center justify-center rounded-full border text-xs font-bold transition-colors ${
                isOpen
                  ? 'border-burnt-500 bg-burnt-500 text-white shadow'
                  : 'border-mountain-500/40 bg-navy-800 text-skycyan'
              }`}
            >
              D{item.day ?? idx + 1}
            </div>

            <div className="rounded-xl border border-mountain-500/20 bg-navy-800/75 overflow-hidden transition-colors hover:border-mountain-400/50">
              <button
                type="button"
                onClick={() => setExpandedDay(isOpen ? null : idx)}
                className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer"
                aria-expanded={isOpen}
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="font-bold uppercase tracking-[0.15em] text-burnt-400">
                      Day {item.day ?? idx + 1}
                    </span>
                    <span className="inline-flex items-center gap-1 text-skycyan/75">
                      <Calendar className="h-3 w-3 text-mountain-400" />
                      {item.date}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 font-editorial text-xl sm:text-2xl text-white">
                    <MapPin className="h-4 w-4 text-mountain-400 shrink-0" />
                    <span>{item.location}</span>
                  </div>
                </div>

                <ChevronDown
                  className={`h-5 w-5 text-burnt-400 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="border-t border-white/10 bg-navy-950/50 p-5 sm:p-6 space-y-5">
                  {(item.travelDetails || item.stay) && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                      {item.travelDetails && (
                        <div className="flex items-start gap-3 rounded-lg border border-white/10 bg-navy-900/80 p-3.5">
                          <Train className="h-4 w-4 text-mountain-400 shrink-0 mt-0.5" />
                          <div>
                            <div className="text-[11px] font-semibold uppercase tracking-wider text-skycyan/60">
                              Travel Details
                            </div>
                            <div className="text-offwhite mt-0.5">{item.travelDetails}</div>
                          </div>
                        </div>
                      )}
                      {item.stay && (
                        <div className="flex items-start gap-3 rounded-lg border border-white/10 bg-navy-900/80 p-3.5">
                          <BedDouble className="h-4 w-4 text-burnt-400 shrink-0 mt-0.5" />
                          <div>
                            <div className="text-[11px] font-semibold uppercase tracking-wider text-skycyan/60">
                              Stay / Hostel
                            </div>
                            <div className="text-offwhite mt-0.5">{item.stay}</div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {item.activities && item.activities.length > 0 && (
                    <div className="space-y-2">
                      <div className="text-xs font-semibold uppercase tracking-[0.14em] text-skycyan/70">
                        Activities
                      </div>
                      <ul className="space-y-1.5 text-sm text-offwhite/90">
                        {item.activities.map((act) => (
                          <li key={act} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-burnt-500 shrink-0" />
                            <span>{act}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {item.notes && (
                    <div className="rounded-lg border-l-2 border-burnt-500 bg-navy-900/75 px-4 py-3 space-y-1">
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-burnt-400">
                        <FileText className="h-3.5 w-3.5" />
                        <span>Personal Notes</span>
                      </div>
                      <p className="text-sm leading-relaxed text-offwhite/85">{item.notes}</p>
                    </div>
                  )}

                  {item.tips && item.tips.length > 0 && (
                    <div className="rounded-lg border border-mountain-500/25 bg-navy-900/60 px-4 py-3.5 space-y-2">
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-mountain-400">
                        <Lightbulb className="h-3.5 w-3.5 text-burnt-400" />
                        <span>Practical Travel Tips</span>
                      </div>
                      <ul className="space-y-1 text-xs sm:text-sm text-skycyan/85">
                        {item.tips.map((tip) => (
                          <li key={tip} className="flex items-start gap-2">
                            <span className="mt-2 h-1 w-1 rounded-full bg-mountain-400 shrink-0" />
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {item.photos && item.photos.length > 0 && (
                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-skycyan/70">
                        <Camera className="h-3.5 w-3.5 text-mountain-400" />
                        <span>Day Photos</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {item.photos.map((photoSrc, pIdx) => (
                          <div key={pIdx} className="overflow-hidden rounded-lg border border-white/10">
                            <img
                              {...getResponsiveImageProps(photoSrc)}
                              sizes="(max-width: 640px) 100vw, 420px"
                              alt={`${item.location} — Day ${item.day}`}
                              loading="lazy"
                              decoding="async"
                              className="w-full aspect-[16/10] object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
