import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { INVITATION } from '../data/invitation';
import { fadeDown, fadeUp, scaleReveal } from '../animations/variants';
import RippleEffect from './RippleEffect';

export default function Hero() {
  return (
    <section
      id="hero"
      className="hero-section islamic-lattice-bg"
      aria-label="Nikah Invitation Hero"
    >
      <RippleEffect size={340} duration="7.2s" />

      <motion.div
        className="hero-arch-frame emerald-glass"
        variants={scaleReveal}
        initial="hidden"
        animate="visible"
      >
        <div className="hero-arch-inner" aria-hidden="true" />

        {/* Subtle Islamic Geometric Arch Ornament */}
        <motion.div
          variants={fadeDown}
          initial="hidden"
          animate="visible"
          custom={0.12}
          aria-hidden="true"
          style={{ marginBottom: '1rem' }}
        >
          <svg
            width="104"
            height="38"
            viewBox="0 0 104 38"
            fill="none"
            style={{ margin: '0 auto', display: 'block' }}
          >
            <path
              d="M4 32C18 32 30 20 42 10C48 5 56 5 62 10C74 20 86 32 100 32"
              stroke="#ECC880"
              strokeWidth="1.4"
            />
            <path
              d="M14 32C26 32 36 22 46 14C49 11 55 11 58 14C68 22 78 32 90 32"
              stroke="#C6A45A"
              strokeWidth="0.8"
              strokeOpacity="0.6"
            />
            <polygon points="52,2 56,8 52,14 48,8" fill="#ECC880" />
            <circle cx="52" cy="8" r="1.5" fill="#052620" />
            <circle cx="32" cy="24" r="2.5" fill="#ECC880" fillOpacity="0.85" />
            <circle cx="72" cy="24" r="2.5" fill="#ECC880" fillOpacity="0.85" />
          </svg>
        </motion.div>

        <motion.p
          className="hero-card-heading"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.15}
        >
          {INVITATION.cardTitle}
        </motion.p>

        <motion.p
          className="hero-bismillah-ar"
          lang="ar"
          dir="rtl"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.18}
        >
          {INVITATION.bismillahArabic}
        </motion.p>

        <motion.p
          className="hero-bismillah-en"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.26}
        >
          {INVITATION.bismillahEnglish}
        </motion.p>

        <motion.p
          className="hero-invite-copy"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.34}
        >
          {INVITATION.subtitle}
        </motion.p>

        <motion.h1
          className="hero-couple-name"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.44}
        >
          {INVITATION.groom.name}
          <br />
          <span className="hero-amp">&amp;</span>
          <br />
          {INVITATION.bride.name}
        </motion.h1>

        <motion.div
          className="gold-divider"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.54}
        >
          <span className="gold-divider-line" />
          <span className="gold-divider-diamond" />
          <span className="gold-divider-line" />
        </motion.div>

        <motion.div
          className="hero-date-pill"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.62}
        >
          <span className="hero-date-main">{INVITATION.ceremony.dateDisplay}</span>
          <span className="hero-time-sub">
            {INVITATION.ceremony.label} · {INVITATION.ceremony.timeDisplay}
          </span>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.72}
        >
          <a href="#family" className="scroll-indicator" aria-label="Scroll to Family Introduction">
            <span>Scroll to Explore</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown size={18} aria-hidden="true" />
            </motion.span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
