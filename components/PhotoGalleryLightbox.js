import { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, MapPin, Film, Maximize2 } from 'lucide-react';

export default function PhotoGalleryLightbox({ photos = [] }) {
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
    <div className="space-y-6">
      {/* Filmstrip Header Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-mountain-500/20 bg-navy-900/75 px-5 py-3.5">
        <div className="flex items-center gap-3 text-xs">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-burnt-500/15 text-burnt-400">
            <Film className="h-4 w-4" />
          </span>
          <div>
            <div className="font-bold uppercase tracking-[0.16em] text-white">
              35mm Expedition Filmstrip • {photos.length} Frames
            </div>
            <div className="text-[11px] text-skycyan/65">
              Scroll sideways and click any frame to view full screen
            </div>
          </div>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-wider text-mountain-400">
          KODAK / EXP 01 – {String(photos.length).padStart(2, '0')}
        </span>
      </div>

      {/* 35MM DARKROOM FILMSTRIP REEL */}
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
              key={`${photo.src}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group snap-start shrink-0 w-72 sm:w-80 rounded-lg border border-white/15 bg-navy-900 p-2.5 text-left transition-all hover:border-burnt-500 hover:-translate-y-0.5 cursor-pointer"
            >
              <div className="flex items-center justify-between text-[10px] font-mono text-burnt-400 mb-2 px-1">
                <span>EXP {String(idx + 1).padStart(2, '0')}A</span>
                <span className="text-mountain-400 truncate max-w-[170px]">
                  {photo.location || 'EXPEDITION'}
                </span>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded bg-navy-950">
                <img
                  src={photo.src}
                  alt={photo.caption || `Frame ${idx + 1}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-2.5 right-2.5 rounded-full bg-burnt-500 p-1.5 text-white opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                  <Maximize2 className="h-3 w-3" />
                </span>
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
