import { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, MapPin, Maximize2 } from 'lucide-react';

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
    <>
      {/* Masonry-style Responsive Photo Grid */}
      <div className="columns-1 md:columns-2 gap-6 space-y-6">
        {photos.map((photo, idx) => (
          <button
            key={`${photo.src}-${idx}`}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="group relative block w-full break-inside-avoid overflow-hidden rounded-xl border border-mountain-500/20 bg-navy-800 text-left cursor-pointer shadow-lg"
          >
            <img
              src={photo.src}
              alt={photo.caption || photo.location || 'Trip photograph'}
              className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent to-transparent opacity-85 group-hover:opacity-100 transition-opacity" />
            <div className="absolute top-3.5 right-3.5 rounded-full bg-navy-950/75 p-2 text-white opacity-0 group-hover:opacity-100 transition-opacity">
              <Maximize2 className="h-4 w-4" />
            </div>
            <div className="absolute bottom-4 left-5 right-5 space-y-1">
              {photo.location && (
                <div className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.14em] text-burnt-400">
                  <MapPin className="h-3 w-3" />
                  <span>{photo.location}</span>
                </div>
              )}
              {photo.caption && (
                <p className="text-xs sm:text-sm text-offwhite/90 leading-snug">{photo.caption}</p>
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Fullscreen Lightbox */}
      {activeIndex !== null && photos[activeIndex] && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-950/95 backdrop-blur-md p-4 sm:p-8"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            className="absolute top-5 right-5 rounded-full border border-white/20 bg-navy-900 p-2.5 text-white hover:border-burnt-500 hover:text-burnt-400 transition-colors cursor-pointer"
            aria-label="Close lightbox"
          >
            <X className="h-5 w-5" />
          </button>

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
                className="absolute left-4 sm:left-8 rounded-full border border-white/20 bg-navy-900 p-3 text-white hover:border-burnt-500 hover:text-burnt-400 transition-colors cursor-pointer"
                aria-label="Previous photo"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                className="absolute right-4 sm:right-8 rounded-full border border-white/20 bg-navy-900 p-3 text-white hover:border-burnt-500 hover:text-burnt-400 transition-colors cursor-pointer"
                aria-label="Next photo"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <div
            className="max-w-5xl w-full flex flex-col items-center space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={photos[activeIndex].src}
              alt={photos[activeIndex].caption || 'Fullscreen photo'}
              className="max-h-[78vh] w-auto rounded-lg object-contain shadow-2xl border border-white/10"
            />
            <div className="text-center space-y-1 max-w-2xl">
              {photos[activeIndex].location && (
                <div className="text-xs font-bold uppercase tracking-[0.16em] text-burnt-400">
                  {photos[activeIndex].location}
                </div>
              )}
              {photos[activeIndex].caption && (
                <p className="text-sm text-offwhite/90">{photos[activeIndex].caption}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
