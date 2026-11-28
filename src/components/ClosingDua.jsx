import React from 'react';
import { motion } from 'framer-motion';
import { INVITATION } from '../data/invitation';
import { DEFAULT_VIEWPORT, fadeUp, scaleReveal } from '../animations/variants';
import AddToCalendar from './AddToCalendar';
import ShareButton from './ShareButton';

export default function ClosingDua() {
  return (
    <section
      id="closing-dua"
      className="closing-section islamic-lattice-bg"
      aria-labelledby="closing-heading"
    >
      <div className="section-container">
        <motion.div
          className="closing-dua-card emerald-glass"
          variants={scaleReveal}
          initial="hidden"
          whileInView="visible"
          viewport={DEFAULT_VIEWPORT}
          style={{ maxWidth: '720px', margin: '0 auto' }}
        >
          {/* Islamic Geometric Mihrab Arch Ornament */}
          <div aria-hidden="true" style={{ marginBottom: '1.35rem' }}>
            <svg
              width="88"
              height="42"
              viewBox="0 0 88 42"
              fill="none"
              style={{ margin: '0 auto', display: 'block' }}
            >
              <path
                d="M4 36H28M60 36H84"
                stroke="#ECC880"
                strokeWidth="1.2"
                strokeOpacity="0.75"
              />
              <path
                d="M28 36C28 20 36 10 44 4C52 10 60 20 60 36"
                stroke="#ECC880"
                strokeWidth="1.4"
                fill="none"
              />
              <polygon
                points="44,8 48,16 44,24 40,16"
                stroke="#ECC880"
                strokeWidth="1.2"
                fill="rgba(236,200,128,0.2)"
              />
              <circle cx="44" cy="16" r="2.5" fill="#ECC880" />
            </svg>
          </div>

          <p className="section-eyebrow">Heartfelt Prayer</p>

          <h2 id="closing-heading" className="sr-only">
            Closing Dua and Invitation
          </h2>

          <motion.p
            className="closing-dua-arabic"
            lang="ar"
            dir="rtl"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={DEFAULT_VIEWPORT}
          >
            {INVITATION.closing.duaArabic}
          </motion.p>

          <motion.p
            className="closing-dua-translation"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={DEFAULT_VIEWPORT}
          >
            “{INVITATION.closing.duaTranslation}”
          </motion.p>

          <div className="gold-divider">
            <span className="gold-divider-line" />
            <span className="gold-divider-diamond" />
            <span className="gold-divider-line" />
          </div>

          <motion.p
            className="closing-message"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={DEFAULT_VIEWPORT}
          >
            {INVITATION.closing.message}
          </motion.p>

          <motion.p
            className="closing-couple-signoff"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={DEFAULT_VIEWPORT}
          >
            {INVITATION.groom.name} &amp; {INVITATION.bride.name}
          </motion.p>

          <AddToCalendar shareButton={<ShareButton />} />
        </motion.div>
      </div>
    </section>
  );
}
