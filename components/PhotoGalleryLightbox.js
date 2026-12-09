import { useState, useEffect, useCallback } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Maximize2,
  Film,
  LayoutGrid,
  Camera,
} from 'lucide-react';

export default function PhotoGalleryLightbox({ photos = [] }) {
  const [viewMode, setViewMode] = useState('scrapbook');
  const [activeIndex, setActiveIndex] = useState(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const prev = useCallback(() => {
    setActiveIndex((i) => (i === null ? null : (i - 1 + photos.length) % photos.length));
  }, [photos.length]);
  const next = useCallback(() => {
    setActiveIndex((i) => (i === null ? null : (i + 1) % photos.length));
  }, [photos.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, close, prev, next]);

  if (!photos || photos.length === 0) return null;

  return (
    <div className="space-y-7">
      {/* Creative Toolbar: Frame Counter + Mode Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-mountain-500/20 bg-navy-900/75 px-5 py-3.5">
        <div className="flex items-center gap-3 text-xs">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-burnt-500/15 text-burnt-400">
            <Camera className="h-4 w-4" />
          </span>
          <div>
            <div className="font-bold uppercase tracking-[0.16em] text-white">
              Expedition Roll • {photos.length} Frames
            </div>
            <div className="text-[11px] text-skycyan/65">
              Click any frame to open fullscreen &amp; browse the filmstrip
            </div>
          </div>
        </div>

        <div className="inline-flex rounded-lg border border-white/10 bg-navy-950 p-1">
          <button
            type="button"
            onClick={() => setViewMode('scrapbook')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
              viewMode === 'scrapbook'
                ? 'bg-burnt-500 text-white shadow'
                : 'text-skycyan/75 hover:text-white'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            <span>Scrapbook Mosaic</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('filmstrip')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
              viewMode === 'filmstrip'
                ? 'bg-burnt-500 text-white shadow'
                : 'text-skycyan/75 hover:text-white'
            }`}
          >
            <Film className="h-3.5 w-3.5" />
            <span>35mm Filmstrip</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: SCRAPBOOK MOSAIC */}
      {viewMode === 'scrapbook' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 items-start">
          {photos.map((photo, idx) => {
            // Creative asymmetric editorial spans across 12 columns
            let colSpan = 'lg:col-span-4';
            if (idx === 0) colSpan = 'sm:col-span-2 lg:col-span-8';
            else if (idx === 1) colSpan = 'lg:col-span-4';
            else if (idx === 4) colSpan = 'lg:col-span-6';
            else if (idx === 5) colSpan = 'lg:col-span-6';
            else if (idx === 9 && photos.length >= 10) colSpan = 'sm:col-span-2 lg:col-span-8';

            const tiltHover =
              idx % 2 === 0 ? 'hover:-rotate-[0.6deg]' : 'hover:rotate-[0.6deg]';

            return (
              <button
                key={`${photo.src}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group relative ${colSpan} flex flex-col overflow-hidden rounded-xl border border-mountain-500/25 bg-navy-900 p-2.5 pb-4 text-left shadow-xl transition-all duration-300 hover:border-burnt-500 hover:-translate-y-1 ${tiltHover} cursor-pointer`}
              >
                {/* Photo Window */}
                <div className="relative w-full overflow-hidden rounded-lg bg-navy-950 aspect-[16/10]">
                  <img
                    src={photo.src}
                    alt={photo.caption || photo.location || `Frame ${idx + 1}`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent opacity-60 group-hover:opacity-85 transition-opacity" />

                  {/* Frame Stamp Badge */}
                  <span className="absolute top-3 left-3 rounded bg-navy-950/85 border border-white/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-cyanlight">
                    #{String(idx + 1).padStart(2, '0')}
                  </span>

                  <span className="absolute top-3 right-3 rounded-full bg-burnt-500 p-2 text-white opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-lg">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </div>

                {/* Polaroid-style Scrapbook Caption Strip */}
                <div className="px-2 pt-3 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    {photo.location && (
                      <div className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.14em] text-burnt-400">
                        <MapPin className="h-3 w-3 shrink-0" />
                        <span className="truncate">{photo.location}</span>
                      </div>
                    )}
                    <span className="font-hand text-lg text-mountain-400 leading-none shrink-0">
                      Roll {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  {photo.caption && (
                    <p className="text-xs sm:text-sm text-offwhite/85 leading-snug line-clamp-2">
                      {photo.caption}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* VIEW 2: 35MM DARKROOM FILMSTRIP REEL */}
      {viewMode === 'filmstrip' && (
        <div className="rounded-xl border border-white/15 bg-[#050E1D] p-5 space-y-4 shadow-2xl">
          {/* Top Film Sprockets */}
          <div className="flex items-center justify-between gap-2 overflow-hidden px-1">
            {Array.from({ length: 24 }).map((_, i) => (
              <span key={i} className="h-2.5 w-4 rounded-[2px] bg-white/15 shrink-0" />
            ))}
          </div>

          {/* Horizontal Scrollable Reel */}
          <div className="flex gap-5 overflow-x-auto pb-2 snap-x">
            {photos.map((photo, idx) => (
              <button
                key={`${photo.src}-film-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="group snap-start shrink-0 w-72 sm:w-80 rounded-lg border border-white/15 bg-navy-900 p-2.5 text-left transition-all hover:border-burnt-500 cursor-pointer"
              >
                <div className="flex items-center justify-between text-[10px] font-mono text-burnt-400 mb-2 px-1">
                  <span>EXP {String(idx + 1).padStart(2, '0')}A</span>
                  <span className="text-mountain-400">{photo.location || 'HIMALAYAS'}</span>
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded bg-navy-950">
                  <img
                    src={photo.src}
                    alt={photo.caption || `Frame ${idx + 1}`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="mt-2.5 px-1 text-xs text-offwhite/85 line-clamp-2 leading-relaxed">
                  {photo.caption}
                </p>
              </button>
            ))}
          </div>

          {/* Bottom Film Sprockets */}
          <div className="flex items-center justify-between gap-2 overflow-hidden px-1">
            {Array.from({ length: 24 }).map((_, i) => (
              <span key={i} className="h-2.5 w-4 rounded-[2px] bg-white/15 shrink-0" />
            ))}
          </div>
        </div>
      )}

      {/* FULLSCREEN LIGHTBOX WITH THUMBNAIL STRIP */}
      {activeIndex !== null && photos[activeIndex] && (
        <div
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-navy-950/95 backdrop-blur-md p-4 sm:p-6"
          onClick={close}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-4 max-w-6xl w-full mx-auto">
            <div className="flex items-center gap-3">
              <span className="rounded bg-burnt-500 px-2.5 py-1 font-mono text-xs font-bold text-white">
                {String(activeIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
              </span>
              {photos[activeIndex].location && (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-cyanlight">
                  <MapPin className="h-3.5 w-3.5 text-burnt-400" />
                  {photos[activeIndex].location}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={close}
              className="rounded-full border border-white/20 bg-navy-900 p-2.5 text-white hover:border-burnt-500 hover:text-burnt-400 transition-colors cursor-pointer"
              aria-label="Close lightbox"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Main Image Stage */}
          <div
            className="relative flex-1 flex items-center justify-center my-3 max-w-6xl w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {photos.length > 1 && (
              <button
                type="button"
                onClick={prev}
                className="absolute left-2 sm:left-4 z-10 rounded-full border border-white/20 bg-navy-900/90 p-3 text-white hover:border-burnt-500 hover:text-burnt-400 transition-colors cursor-pointer"
                aria-label="Previous photo"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <div className="flex flex-col items-center space-y-3 max-w-4xl px-10">
              <img
                src={photos[activeIndex].src}
                alt={photos[activeIndex].caption || 'Fullscreen photo'}
                className="max-h-[64vh] w-auto rounded-lg object-contain shadow-2xl border border-white/15"
              />
              {photos[activeIndex].caption && (
                <p className="text-center text-xs sm:text-sm text-offwhite/90 max-w-2xl">
                  {photos[activeIndex].caption}
                </p>
              )}
            </div>

            {photos.length > 1 && (
              <button
                type="button"
                onClick={next}
                className="absolute right-2 sm:right-4 z-10 rounded-full border border-white/20 bg-navy-900/90 p-3 text-white hover:border-burnt-500 hover:text-burnt-400 transition-colors cursor-pointer"
                aria-label="Next photo"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Clickable Bottom Thumbnail Strip */}
          {photos.length > 1 && (
            <div
              className="max-w-5xl w-full mx-auto flex items-center justify-start sm:justify-center gap-2.5 overflow-x-auto py-1"
              onClick={(e) => e.stopPropagation()}
            >
              {photos.map((thumb, tIdx) => (
                <button
                  key={`${thumb.src}-thumb-${tIdx}`}
                  type="button"
                  onClick={() => setActiveIndex(tIdx)}
                  className={`relative shrink-0 h-14 w-20 overflow-hidden rounded border-2 transition-all cursor-pointer ${
                    tIdx === activeIndex
                      ? 'border-burnt-500 scale-105 opacity-100'
                      : 'border-white/15 opacity-55 hover:opacity-90'
                  }`}
                >
                  <img
                    src={thumb.src}
                    alt={`Thumbnail ${tIdx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
