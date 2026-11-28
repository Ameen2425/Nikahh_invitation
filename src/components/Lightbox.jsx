import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ALL_GALLERY_ITEMS } from '../data/photos';
import { ROYAL_EASE } from '../animations/variants';

export default function Lightbox({ activeIndex, onClose, onNavigate }) {
  const touchStartX = useRef(null);
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < ALL_GALLERY_ITEMS.length;
  const current = isOpen ? ALL_GALLERY_ITEMS[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + ALL_GALLERY_ITEMS.length) % ALL_GALLERY_ITEMS.length);
      }
      if (e.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % ALL_GALLERY_ITEMS.length);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, onClose, onNavigate]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta > 0) {
        onNavigate((activeIndex - 1 + ALL_GALLERY_ITEMS.length) % ALL_GALLERY_ITEMS.length);
      } else {
        onNavigate((activeIndex + 1) % ALL_GALLERY_ITEMS.length);
      }
    }
    touchStartX.current = null;
  };

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          className="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: ROYAL_EASE }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Photo Lightbox"
        >
          <button
            type="button"
            className="lightbox-close-btn"
            onClick={onClose}
            aria-label="Close photo lightbox"
          >
            <X size={20} aria-hidden="true" />
          </button>

          <div
            className="lightbox-stage"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <motion.img
              key={current.id}
              src={current.src}
              alt={current.alt}
              className="lightbox-img"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.32, ease: ROYAL_EASE }}
            />
          </div>

          <div className="lightbox-footer" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="swiper-nav-btn"
              onClick={() =>
                onNavigate((activeIndex - 1 + ALL_GALLERY_ITEMS.length) % ALL_GALLERY_ITEMS.length)
              }
              aria-label="Previous image"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>

            <p className="lightbox-caption">
              {current.caption} · {activeIndex + 1} / {ALL_GALLERY_ITEMS.length}
            </p>

            <button
              type="button"
              className="swiper-nav-btn"
              onClick={() => onNavigate((activeIndex + 1) % ALL_GALLERY_ITEMS.length)}
              aria-label="Next image"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
