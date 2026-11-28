import React from 'react';
import { motion } from 'framer-motion';
import { INVITATION } from '../data/invitation';
import {
  DEFAULT_VIEWPORT,
  fadeUp,
  slideFromLeft,
  slideFromRight,
} from '../animations/variants';

export default function FamilySection() {
  return (
    <section id="family" className="section-container" aria-labelledby="family-heading">
      <motion.header
        className="section-header"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={DEFAULT_VIEWPORT}
      >
        <p className="section-eyebrow">Blessed Unions</p>
        <h2 id="family-heading" className="section-title">
          With Family Blessings
        </h2>
        <p className="section-subtitle">
          Two families united in faith, gratitude, and warm hospitality
        </p>
      </motion.header>

      <div className="family-grid">
        {/* Groom Card */}
        <motion.article
          className="family-card emerald-glass"
          variants={slideFromLeft}
          initial="hidden"
          whileInView="visible"
          viewport={DEFAULT_VIEWPORT}
          whileHover={{ y: -3 }}
          transition={{ duration: 0.3 }}
        >
          <span className="mughal-corner mughal-corner-tl" aria-hidden="true" />
          <span className="mughal-corner mughal-corner-tr" aria-hidden="true" />
          <div className="family-card-arch-top" aria-hidden="true" />
          <span className="family-role-badge">The Groom</span>
          <h3 className="family-person-name">{INVITATION.groom.name}</h3>
          <div className="gold-divider" style={{ maxWidth: '170px', margin: '0.9rem auto' }}>
            <span className="gold-divider-line" />
            <span className="gold-divider-diamond" />
            <span className="gold-divider-line" />
          </div>
          <p className="family-relation">{INVITATION.groom.relationLabel}</p>
          <p className="family-parent-name">{INVITATION.groom.fatherName}</p>
        </motion.article>

        {/* Bride Card */}
        <motion.article
          className="family-card emerald-glass"
          variants={slideFromRight}
          initial="hidden"
          whileInView="visible"
          viewport={DEFAULT_VIEWPORT}
          whileHover={{ y: -3 }}
          transition={{ duration: 0.3 }}
        >
          <span className="mughal-corner mughal-corner-tl" aria-hidden="true" />
          <span className="mughal-corner mughal-corner-tr" aria-hidden="true" />
          <div className="family-card-arch-top" aria-hidden="true" />
          <span className="family-role-badge">The Bride</span>
          <h3 className="family-person-name">{INVITATION.bride.name}</h3>
          <div className="gold-divider" style={{ maxWidth: '170px', margin: '0.9rem auto' }}>
            <span className="gold-divider-line" />
            <span className="gold-divider-diamond" />
            <span className="gold-divider-line" />
          </div>
          <p className="family-relation">{INVITATION.bride.relationLabel}</p>
          <p className="family-parent-name">{INVITATION.bride.fatherName}</p>
        </motion.article>
      </div>
    </section>
  );
}
