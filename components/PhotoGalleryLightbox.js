import { useState, useEffect, useCallback, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { getResponsiveImageProps, getThumbnailSrc } from '../lib/media';

export default function PhotoGalleryLightbox({ photos = [], tripName = 'Mountain journey' }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const [dragOffsetX, setDragOffsetX] = useState(0);
  const touchStartRef = useRef({ x: 0, y: 0, active: false, horizontal: null });
  const pointerStartRef = useRef({ x: 0, active: false, moved: false });

  const close = useCallback(() => {
    setActiveIndex(null);
    setDragOffsetX(0);
  }, []);

  const prev = useCallback(() => {
    setActiveIndex((i) => (i === null ? null : (i - 1 + photos.length) % photos.length));
    setDragOffsetX(0);
  }, [photos.length]);

  const next = useCallback(() => {
    setActiveIndex((i) => (i === null ? null : (i + 1) % photos.length));
    setDragOffsetX(0);
  }, [photos.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIndex, close, prev, next]);

  const handleTouchStart = (e) => {
    if (!e.touches || e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      active: true,
      horizontal: null,
    };
  };

  const handleTouchMove = (e) => {
    if (!touchStartRef.current.active || !e.touches || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - touchStartRef.current.x;
    const dy = e.touches[0].clientY - touchStartRef.current.y;

    if (touchStartRef.current.horizontal === null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
      touchStartRef.current.horizontal = Math.abs(dx) > Math.abs(dy);
    }

    if (touchStartRef.current.horizontal) {
      setDragOffsetX(dx);
    }
  };

  const handleTouchEnd = (e) => {
    if (!touchStartRef.current.active) return;
    const endX = e.changedTouches?.[0]?.clientX ?? touchStartRef.current.x;
    const dx = endX - touchStartRef.current.x;
    const wasHorizontal = touchStartRef.current.horizontal !== false;
    touchStartRef.current.active = false;
    touchStartRef.current.horizontal = null;

    if (wasHorizontal && Math.abs(dx) > 45 && photos.length > 1) {
      if (dx < 0) {
        next();
      } else {
        prev();
      }
      return;
    }
    setDragOffsetX(0);
  };

  const handlePointerDown = (e) => {
    if (e.pointerType === 'touch') return;
    if (e.target.closest('button')) return;
    pointerStartRef.current = { x: e.clientX, active: true, moved: false };
  };

  const handlePointerMove = (e) => {
    if (!pointerStartRef.current.active || e.pointerType === 'touch') return;
    const dx = e.clientX - pointerStartRef.current.x;
    if (Math.abs(dx) > 6) {
      pointerStartRef.current.moved = true;
      setDragOffsetX(dx);
    }
  };

  const handlePointerUp = (e) => {
    if (!pointerStartRef.current.active || e.pointerType === 'touch') return;
    const dx = e.clientX - pointerStartRef.current.x;
    pointerStartRef.current.active = false;
    if (Math.abs(dx) > 45 && photos.length > 1) {
      if (dx < 0) next();
      else prev();
      return;
    }
    setDragOffsetX(0);
  };

  if (!photos || photos.length === 0) return null;

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;
  const activeImgProps = activePhoto ? getResponsiveImageProps(activePhoto.src) : null;

  return (
    <>
      {/* Clean Responsive Photo Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
        {photos.map((photo, idx) => {
          const responsiveProps = getResponsiveImageProps(photo.src);
          const thumbSrc = getThumbnailSrc(photo.src);
          const altText = photo.alt || `${tripName} photograph ${idx + 1}`;
          return (
            <button
              key={`${photo.src}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group text-left focus:outline-none cursor-pointer"
              aria-label={`View photo ${idx + 1} of ${photos.length}: ${altText}`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-white/10 bg-navy-900">
                <img
                  src={thumbSrc}
                  srcSet={responsiveProps.srcSet}
                  sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 19vw"
                  width={responsiveProps.width}
                  height={responsiveProps.height}
                  alt={altText}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-navy-950/0 group-hover:bg-navy-950/15 transition-colors" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Fullscreen Lightbox with Keyboard & Mobile Touch Swipe Support */}
      {activeIndex !== null && activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${tripName} photo viewer`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92 backdrop-blur-sm p-4 sm:p-8 touch-pan-y select-none"
          onClick={(e) => {
            if (pointerStartRef.current.moved) {
              pointerStartRef.current.moved = false;
              return;
            }
            close();
          }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
        >
          <div className="absolute top-4 left-4 sm:top-6 sm:left-6 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-cyanlight">
            {activeIndex + 1} / {photos.length}
          </div>

          <button
            type="button"
            onClick={close}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20 transition-colors cursor-pointer"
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
                className="absolute left-2 sm:left-6 z-10 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 transition-colors cursor-pointer"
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
                className="absolute right-2 sm:right-6 z-10 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 transition-colors cursor-pointer"
                aria-label="Next photo"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <div
            className="max-w-5xl w-full flex flex-col items-center space-y-3 transition-transform duration-200 ease-out"
            style={{ transform: `translateX(${dragOffsetX * 0.35}px)` }}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              key={activePhoto.src}
              {...activeImgProps}
              sizes="95vw"
              alt={activePhoto.alt || `${tripName} photograph ${activeIndex + 1}`}
              decoding="async"
              draggable={false}
              className="max-h-[78vh] w-auto max-w-full rounded-lg object-contain shadow-2xl transition-opacity duration-200 select-none"
            />
            <div className="text-center space-y-1 px-4">
              {activePhoto.alt && (
                <p className="text-xs sm:text-sm text-offwhite/85 max-w-2xl">{activePhoto.alt}</p>
              )}
              <p className="text-[11px] font-medium text-skycyan/70">
                {activeIndex + 1} / {photos.length} • Use arrow keys or swipe left / right
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
