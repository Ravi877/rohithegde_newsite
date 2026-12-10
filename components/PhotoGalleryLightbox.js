import { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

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
      {/* Clean Responsive Photo Grid (2 rows of 5 on desktop, 2 per row on mobile) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
        {photos.map((photo, idx) => (
          <button
            key={`${photo.src}-${idx}`}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="group text-left focus:outline-none cursor-pointer"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-white/10 bg-navy-900">
              <img
                src={photo.src}
                alt={photo.caption || photo.location || `Photo ${idx + 1}`}
                className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-navy-950/0 group-hover:bg-navy-950/15 transition-colors" />
            </div>
            {photo.location && (
              <p className="mt-2 text-xs font-medium text-offwhite/85 truncate group-hover:text-burnt-400 transition-colors">
                {photo.location}
              </p>
            )}
          </button>
        ))}
      </div>

      {/* Simple Fullscreen Lightbox */}
      {activeIndex !== null && photos[activeIndex] && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 sm:p-8"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20 transition-colors cursor-pointer"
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
                className="absolute left-3 sm:left-6 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 transition-colors cursor-pointer"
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
                className="absolute right-3 sm:right-6 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 transition-colors cursor-pointer"
                aria-label="Next photo"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <div
            className="max-w-5xl w-full flex flex-col items-center space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={photos[activeIndex].src}
              alt={photos[activeIndex].caption || 'Fullscreen photo'}
              className="max-h-[78vh] w-auto rounded-lg object-contain shadow-2xl"
            />
            <div className="text-center space-y-1 max-w-xl px-4">
              <div className="text-xs font-medium text-skycyan/80">
                {activeIndex + 1} / {photos.length}
                {photos[activeIndex].location ? ` • ${photos[activeIndex].location}` : ''}
              </div>
              {photos[activeIndex].caption && (
                <p className="text-xs sm:text-sm text-white/85">{photos[activeIndex].caption}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
