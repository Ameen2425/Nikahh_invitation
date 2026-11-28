import React, { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { INVITATION } from '../data/invitation';
import { ROYAL_EASE, fadeDown, fadeUp } from '../animations/variants';
import RippleEffect from './RippleEffect';

const envelopeTitleContainer = {
  resting: {},
  visible: {
    transition: {
      staggerChildren: 0.068,
      delayChildren: 0.06,
    },
  },
};

const envelopeCharVariant = {
  resting: {
    opacity: 1,
    y: 0,
    textShadow: '0 1px 2px rgba(2, 16, 13, 0.85), 0 0 6px rgba(198, 164, 90, 0.18)',
  },
  visible: {
    opacity: [0, 1],
    y: [8, 0],
    textShadow: [
      '0 1px 2px rgba(2, 16, 13, 0.8), 0 0 0px rgba(198, 164, 90, 0)',
      '0 1px 2px rgba(2, 16, 13, 0.85), 0 0 12px rgba(198, 164, 90, 0.36)',
    ],
    transition: {
      duration: 0.48,
      ease: ROYAL_EASE,
    },
  },
};

export default function Opening({
  onOpen,
  onRequestMusic,
  hasMusicPlayedOnce = false,
  audioError = false,
}) {
  // Phases: 'idle' | 'opening' | 'card'
  const [phase, setPhase] = useState('idle');
  const hasTriggeredRef = useRef(false);

  const primaryChars = useMemo(() => Array.from(INVITATION.envelopePrimary), []);
  const secondaryChars = useMemo(() => Array.from(INVITATION.envelopeSecondary), []);

  const particles = useMemo(
    () => [
      { id: 1, top: '12%', left: '14%', size: 5, duration: '6.5s', delay: '0s', x: '8px' },
      { id: 2, top: '20%', left: '84%', size: 4, duration: '7.5s', delay: '1.2s', x: '-10px' },
      { id: 3, top: '36%', left: '9%', size: 3, duration: '8s', delay: '0.6s', x: '12px' },
      { id: 4, top: '44%', left: '89%', size: 5, duration: '6.8s', delay: '2.1s', x: '-8px' },
      { id: 5, top: '74%', left: '14%', size: 4, duration: '7.2s', delay: '1.5s', x: '9px' },
      { id: 6, top: '80%', left: '84%', size: 5, duration: '6.4s', delay: '0.4s', x: '-12px' },
      { id: 7, top: '10%', left: '52%', size: 3, duration: '7.8s', delay: '1.9s', x: '6px' },
      { id: 8, top: '88%', left: '48%', size: 4, duration: '7s', delay: '0.9s', x: '-6px' },
    ],
    []
  );

  const handleOpenEnvelope = () => {
    if (hasTriggeredRef.current) return;
    hasTriggeredRef.current = true;
    setPhase('opening');
    onRequestMusic?.();

    // Slide out the invitation card after the flap opens
    setTimeout(() => {
      setPhase('card');
    }, 620);

    // Smoothly transition into the main invitation website
    setTimeout(() => {
      onOpen();
    }, 2900);
  };

  const isOpening = phase !== 'idle';
  const showCard = phase === 'card';
  const shouldAnimateLetters = hasMusicPlayedOnce && !audioError;

  return (
    <motion.div
      className="opening-overlay islamic-lattice-bg"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.03,
        transition: { duration: 0.75, ease: ROYAL_EASE },
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Digital Nikah Invitation Envelope"
    >
      {/* Floating Gold Particles */}
      {particles.map((p) => (
        <span
          key={p.id}
          className="gold-particle"
          aria-hidden="true"
          style={{
            top: p.top,
            left: p.left,
            '--particle-size': `${p.size}px`,
            '--particle-duration': p.duration,
            '--particle-delay': p.delay,
            '--particle-x': p.x,
          }}
        />
      ))}

      <div className="envelope-stage">
        {/* Top Bismillah & "You're Cordially Invited" — NO names or dates */}
        <motion.div
          className="envelope-header"
          animate={{ opacity: showCard ? 0 : 1, y: showCard ? -12 : 0 }}
          transition={{ duration: 0.45, ease: ROYAL_EASE }}
        >
          {/* Ornate Arch Crown */}
          <div aria-hidden="true" style={{ marginBottom: '0.4rem' }}>
            <svg
              width="64"
              height="24"
              viewBox="0 0 64 24"
              fill="none"
              style={{ margin: '0 auto', display: 'block' }}
            >
              <path
                d="M4 20C14 20 20 12 32 4C44 12 50 20 60 20"
                stroke="#ECC880"
                strokeWidth="1.2"
                strokeOpacity="0.8"
              />
              <circle cx="32" cy="11" r="2.5" fill="#ECC880" />
              <circle cx="20" cy="16" r="1.5" fill="#DCC99C" fillOpacity="0.7" />
              <circle cx="44" cy="16" r="1.5" fill="#DCC99C" fillOpacity="0.7" />
            </svg>
          </div>

          <motion.p
            className="opening-bismillah"
            lang="ar"
            dir="rtl"
            variants={fadeDown}
            initial="hidden"
            animate="visible"
            custom={0.1}
          >
            {INVITATION.bismillahArabic}
          </motion.p>
          <motion.p
            className="envelope-cordial-text"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.22}
          >
            You&apos;re Cordially Invited
          </motion.p>
        </motion.div>

        {/* 3D Interactive Digital Envelope */}
        <motion.button
          type="button"
          className={`envelope-button ${isOpening ? 'is-disabled' : ''}`}
          onClick={handleOpenEnvelope}
          disabled={isOpening}
          aria-label="Tap to open Nikah invitation envelope"
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{
            opacity: showCard ? 0.22 : 1,
            scale: showCard ? 0.9 : 1,
            y: showCard ? 32 : 0,
          }}
          transition={{ duration: 0.75, ease: ROYAL_EASE }}
          whileHover={!isOpening ? { y: -3, scale: 1.012 } : undefined}
          whileTap={!isOpening ? { scale: 0.985 } : undefined}
        >
          <div className="envelope-3d-wrapper">
            {/* Soft Golden Light Inside Envelope */}
            <motion.div
              className="envelope-inner-glow"
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.75 }}
              animate={
                isOpening
                  ? { opacity: [0, 0.95, 0.65], scale: [0.8, 1.15, 1.05] }
                  : { opacity: 0 }
              }
              transition={{ duration: 0.85, delay: 0.18, ease: 'easeOut' }}
            />

            {/* Envelope Back & Inner Pocket */}
            <div className="envelope-body" aria-hidden="true">
              <div className="envelope-inner-ornament" />

              {/* Pocket Side & Bottom Folds */}
              <svg
                className="envelope-folds-svg"
                viewBox="0 0 380 250"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="foldLeft" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#0E5A4B" />
                    <stop offset="100%" stopColor="#073B32" />
                  </linearGradient>
                  <linearGradient id="foldBottom" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0A473C" />
                    <stop offset="100%" stopColor="#052C25" />
                  </linearGradient>
                </defs>
                <polygon points="0,0 190,132 0,250" fill="url(#foldLeft)" opacity="0.92" />
                <polygon points="380,0 190,132 380,250" fill="url(#foldLeft)" opacity="0.92" />
                <polygon points="0,250 190,118 380,250" fill="url(#foldBottom)" />
                <path
                  d="M0 0 L190 132 L380 0 M0 250 L190 118 L380 250"
                  stroke="#C6A45A"
                  strokeWidth="1.2"
                  strokeOpacity="0.45"
                  fill="none"
                />
              </svg>

              {/* Mughal Corner Ornaments */}
              <span className="mughal-corner mughal-corner-tl" />
              <span className="mughal-corner mughal-corner-tr" />
              <span className="mughal-corner mughal-corner-bl" />
              <span className="mughal-corner mughal-corner-br" />
            </div>

            {/* 3D Rotating Upper Flap */}
            <motion.div
              className="envelope-flap-3d"
              aria-hidden="true"
              initial={{ rotateX: 0 }}
              animate={{ rotateX: isOpening ? 175 : 0 }}
              transition={{ duration: 0.72, delay: 0.14, ease: ROYAL_EASE }}
            >
              <svg
                className="envelope-flap-svg"
                viewBox="0 0 380 148"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="flapGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#146958" />
                    <stop offset="60%" stopColor="#0B4D40" />
                    <stop offset="100%" stopColor="#063229" />
                  </linearGradient>
                </defs>
                <path
                  d="M14,2 L366,2 Q376,2 376,12 L205,134 Q190,145 175,134 L4,12 Q4,2 14,2 Z"
                  fill="url(#flapGrad)"
                  stroke="#ECC880"
                  strokeWidth="2"
                />
                <path
                  d="M20,9 L360,9 L198,124 Q190,131 182,124 Z"
                  fill="none"
                  stroke="#D8B972"
                  strokeWidth="1"
                  strokeOpacity="0.65"
                />
                <path
                  d="M28,15 L352,15 L196,116 Q190,121 184,116 Z"
                  fill="none"
                  stroke="#C6A45A"
                  strokeWidth="0.6"
                  strokeOpacity="0.4"
                  strokeDasharray="4 3"
                />
              </svg>

              {/* Gold Embossed Title at Top of Envelope */}
              <motion.div
                className="envelope-embossed-title"
                variants={envelopeTitleContainer}
                initial="resting"
                animate={shouldAnimateLetters ? 'visible' : 'resting'}
                aria-label={INVITATION.envelopeTitle}
              >
                <div className="envelope-primary-row">
                  <span className="envelope-ornament-line" aria-hidden="true" />
                  <span className="envelope-embossed-primary">
                    {primaryChars.map((char, idx) => (
                      <motion.span
                        key={`p-${idx}`}
                        className="envelope-char"
                        variants={envelopeCharVariant}
                      >
                        {char === ' ' ? '\u00A0' : char}
                      </motion.span>
                    ))}
                  </span>
                  <span className="envelope-ornament-line" aria-hidden="true" />
                </div>

                <div className="envelope-secondary-row">
                  <span className="envelope-embossed-sparkle" aria-hidden="true">✦</span>
                  <span className="envelope-embossed-secondary">
                    {secondaryChars.map((char, idx) => (
                      <motion.span
                        key={`s-${idx}`}
                        className="envelope-char"
                        variants={envelopeCharVariant}
                      >
                        {char === ' ' ? '\u00A0' : char}
                      </motion.span>
                    ))}
                  </span>
                  <span className="envelope-embossed-sparkle" aria-hidden="true">✦</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Gold Wax Seal — centered via flex wrapper so Framer Motion scale never shifts position */}
            <div className="wax-seal-anchor" aria-hidden="true">
              <motion.div
                className="wax-seal-motion"
                animate={
                  isOpening
                    ? {
                        scale: [1, 1.14, 0.85],
                        opacity: [1, 1, 0],
                      }
                    : { scale: 1, opacity: 1 }
                }
                transition={{ duration: 0.45, ease: 'easeOut' }}
              >
                <RippleEffect size={115} duration="4.4s" />
                {isOpening && (
                  <motion.span
                    className="wax-seal-burst"
                    initial={{ scale: 0.85, opacity: 0.9 }}
                    animate={{ scale: 2.3, opacity: 0 }}
                    transition={{ duration: 0.65, ease: 'easeOut' }}
                  />
                )}
                <div className="gold-wax-seal">
                  <div className="gold-wax-seal-inner">
                    {/* Islamic 8-Point Star Emblem (No names revealed) */}
                    <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                      <polygon
                        points="16,2 19.5,12.5 30,16 19.5,19.5 16,30 12.5,19.5 2,16 12.5,12.5"
                        stroke="#5C4212"
                        strokeWidth="1.4"
                        fill="rgba(92, 66, 18, 0.14)"
                      />
                      <circle cx="16" cy="16" r="3.2" fill="#5C4212" />
                    </svg>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.button>

        {/* Tap to Open Prompt — Luxury Gold Pill Cue */}
        <motion.div
          className="envelope-tap-prompt-wrap"
          animate={{
            opacity: isOpening ? 0 : 1,
            y: isOpening ? 10 : [0, -3, 0],
          }}
          transition={
            isOpening
              ? { duration: 0.25 }
              : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
          }
        >
          <span className="envelope-tap-pill">
            <span className="envelope-tap-sparkle">✦</span>
            TAP ENVELOPE TO OPEN
            <span className="envelope-tap-sparkle">✦</span>
          </span>
        </motion.div>

        {/* Royal Emerald & 24K Gold Card Revealed From Inside Envelope */}
        <AnimatePresence>
          {showCard && (
            <motion.div
              className="revealed-royal-card"
              initial={{ opacity: 0, y: 70, scale: 0.84 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.72, ease: ROYAL_EASE }}
            >
              <div className="revealed-royal-inner">
                {/* Gold Arch Crown */}
                <div aria-hidden="true" style={{ marginBottom: '0.65rem' }}>
                  <svg
                    width="60"
                    height="20"
                    viewBox="0 0 60 20"
                    fill="none"
                    style={{ margin: '0 auto', display: 'block' }}
                  >
                    <path
                      d="M4 18C14 18 20 8 30 2C40 8 46 18 56 18"
                      stroke="#ECC880"
                      strokeWidth="1.2"
                    />
                    <circle cx="30" cy="8" r="2" fill="#ECC880" />
                  </svg>
                </div>

                <motion.p
                  className="revealed-eyebrow revealed-card-heading"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.08, ease: ROYAL_EASE }}
                >
                  {INVITATION.cardTitle}
                </motion.p>

                <motion.h1
                  className="revealed-names"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.16, ease: ROYAL_EASE }}
                >
                  {INVITATION.groom.name}
                  <span className="revealed-amp">&amp;</span>
                  {INVITATION.bride.name}
                </motion.h1>

                <motion.div
                  className="revealed-divider"
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{ duration: 0.35, delay: 0.24, ease: ROYAL_EASE }}
                />

                <motion.p
                  className="revealed-date"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.38, delay: 0.3, ease: ROYAL_EASE }}
                >
                  {INVITATION.ceremony.dateDisplay} · {INVITATION.ceremony.timeDisplay}
                </motion.p>

                <motion.p
                  className="revealed-venue"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.38, delay: 0.36, ease: ROYAL_EASE }}
                >
                  {INVITATION.venue.name}
                </motion.p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
