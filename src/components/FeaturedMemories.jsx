import React from 'react';
import { motion } from 'framer-motion';
import { FEATURED_RING_MEMORIES } from '../data/photos';
import { DEFAULT_VIEWPORT, fadeUp, imageReveal, scaleReveal } from '../animations/variants';

export default function FeaturedMemories({ onSelectPhoto }) {
  return (
    <section
      id="ring-exchange"
      className="section-container"
      aria-labelledby="ring-memories-heading"
    >
      <motion.header
        className="section-header"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={DEFAULT_VIEWPORT}
      >
        <p className="section-eyebrow">Cherished Milestones</p>
        <h2 id="ring-memories-heading" className="section-title">
          Sacred Ring Exchange
        </h2>
        <p className="section-subtitle">
          Moments of grace, commitment, and timeless joy captured forever
        </p>
      </motion.header>

      <div className="ring-memories-grid">
        {FEATURED_RING_MEMORIES.map((memory, index) => {
          const isPortrait = memory.orientation === 'portrait';
          return (
            <motion.article
              key={memory.id}
              className="ring-memory-card"
              variants={scaleReveal}
              initial="hidden"
              whileInView="visible"
              viewport={DEFAULT_VIEWPORT}
              custom={index * 0.12}
            >
              <div
                className={`ring-frame-inner ${
                  isPortrait ? 'ring-frame-portrait' : 'ring-frame-landscape'
                }`}
                onClick={() => onSelectPhoto(index)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectPhoto(index);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`View full photo: ${memory.title}`}
              >
                <span className="mughal-corner mughal-corner-tl" aria-hidden="true" />
                <span className="mughal-corner mughal-corner-tr" aria-hidden="true" />
                <span className="mughal-corner mughal-corner-bl" aria-hidden="true" />
                <span className="mughal-corner mughal-corner-br" aria-hidden="true" />

                <motion.img
                  src={memory.src}
                  alt={memory.alt}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  style={{ objectPosition: memory.objectPosition }}
                  variants={imageReveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={DEFAULT_VIEWPORT}
                />
              </div>

              <div className="ring-memory-caption">
                <p className="ring-memory-badge">{memory.subtitle}</p>
                <h3 className="ring-memory-title">{memory.title}</h3>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
