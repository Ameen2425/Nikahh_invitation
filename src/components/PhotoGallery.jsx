import React from 'react';
import { motion } from 'framer-motion';
import { FEATURED_RING_MEMORIES, GALLERY_PHOTOS } from '../data/photos';
import { DEFAULT_VIEWPORT, fadeUp, imageReveal, scaleReveal } from '../animations/variants';

/**
 * Editorial portrait-focused photography showcase.
 * Displays large vertical portrait compositions (and full-width landscape where appropriate)
 * with antique-gold frames, generous spacing, and decorative captions.
 */
export default function PhotoGallery({ onSelectPhoto }) {
  const ringOffset = FEATURED_RING_MEMORIES.length;

  return (
    <section
      id="portraits"
      className="section-container"
      aria-labelledby="portraits-heading"
    >
      <motion.header
        className="section-header"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={DEFAULT_VIEWPORT}
      >
        <p className="section-eyebrow">Editorial Portraits</p>
        <h2 id="portraits-heading" className="section-title">
          Moments of Grace
        </h2>
        <p className="section-subtitle">
          A curated collection of timeless portraits from our journey together
        </p>
      </motion.header>

      <div className="editorial-portraits-list">
        {GALLERY_PHOTOS.map((photo, index) => {
          const isLandscape = photo.orientation === 'landscape';

          return (
            <motion.article
              key={photo.id}
              className={`editorial-portrait-card ${isLandscape ? 'is-landscape' : 'is-portrait'}`}
              variants={scaleReveal}
              initial="hidden"
              whileInView="visible"
              viewport={DEFAULT_VIEWPORT}
              custom={(index % 2) * 0.08}
            >
              <div
                className={`editorial-frame ${
                  isLandscape ? 'editorial-frame-landscape' : 'editorial-frame-portrait'
                }`}
                onClick={() => onSelectPhoto(ringOffset + index)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectPhoto(ringOffset + index);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`View portrait: ${photo.caption}`}
              >
                <span className="mughal-corner mughal-corner-tl" aria-hidden="true" />
                <span className="mughal-corner mughal-corner-tr" aria-hidden="true" />
                <span className="mughal-corner mughal-corner-bl" aria-hidden="true" />
                <span className="mughal-corner mughal-corner-br" aria-hidden="true" />

                <motion.img
                  src={photo.src}
                  alt={photo.alt}
                  loading={index < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                  style={{ objectPosition: photo.objectPosition }}
                  variants={imageReveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={DEFAULT_VIEWPORT}
                />
              </div>

              <div className="editorial-caption-wrap">
                <span className="editorial-caption-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p className="editorial-caption-text">{photo.caption}</p>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
