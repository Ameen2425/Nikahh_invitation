import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { INVITATION } from '../data/invitation';
import { DEFAULT_VIEWPORT, fadeUp, scaleReveal } from '../animations/variants';

function getRemainingTime(targetIso) {
  const targetMs = new Date(targetIso).getTime();
  const nowMs = Date.now();
  const diff = Math.max(0, targetMs - nowMs);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
    completed: diff === 0,
  };
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(() => getRemainingTime(INVITATION.ceremony.isoTarget));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getRemainingTime(INVITATION.ceremony.isoTarget));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const units = [
    { key: 'days', label: 'Days', value: timeLeft.days },
    { key: 'hours', label: 'Hours', value: timeLeft.hours },
    { key: 'minutes', label: 'Mins', value: timeLeft.minutes },
    { key: 'seconds', label: 'Secs', value: timeLeft.seconds },
  ];

  return (
    <section
      id="countdown"
      className="section-container"
      aria-labelledby="countdown-heading"
    >
      <motion.div
        className="countdown-card emerald-glass"
        variants={scaleReveal}
        initial="hidden"
        whileInView="visible"
        viewport={DEFAULT_VIEWPORT}
      >
        <motion.p
          className="section-eyebrow"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={DEFAULT_VIEWPORT}
        >
          Counting Every Moment
        </motion.p>

        <h2 id="countdown-heading" className="section-title">
          Nikah Countdown
        </h2>

        <p className="section-subtitle">
          {INVITATION.ceremony.dateDisplay} · {INVITATION.ceremony.timeDisplay} (IST)
        </p>

        {timeLeft.completed ? (
          <p
            style={{
              marginTop: '1.5rem',
              fontFamily: 'var(--font-serif)',
              fontSize: '1.35rem',
              color: 'var(--antique-gold-bright)',
            }}
          >
            Alhamdulillah — The Blessed Nikah Day Has Arrived
          </p>
        ) : (
          /* Gilded Mughal Arched Niche Colonnade */
          <div className="countdown-arch-colonnade" role="timer" aria-live="off">
            {units.map((unit, idx) => (
              <React.Fragment key={unit.key}>
                <div className="countdown-niche-unit">
                  {/* Miniature Mughal Arch Top */}
                  <div className="countdown-niche-arch" aria-hidden="true">
                    <svg viewBox="0 0 70 24" preserveAspectRatio="none">
                      <path
                        d="M2 24 C2 10 18 2 35 2 C52 2 68 10 68 24"
                        stroke="#ECC880"
                        strokeWidth="1.2"
                        fill="none"
                      />
                      <polygon points="35,1 38,5 35,9 32,5" fill="#ECC880" />
                    </svg>
                  </div>

                  <div className="countdown-niche-body">
                    <div style={{ overflow: 'hidden' }}>
                      <AnimatePresence mode="popLayout" initial={false}>
                        <motion.div
                          key={unit.value}
                          className="countdown-niche-value"
                          initial={{ y: 8, opacity: 0.4 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -8, opacity: 0 }}
                          transition={{ duration: 0.25, ease: 'easeOut' }}
                        >
                          {unit.value}
                        </motion.div>
                      </AnimatePresence>
                    </div>
                    <div className="countdown-niche-label">{unit.label}</div>
                  </div>
                </div>

                {/* Colonnade Separator (dots between units) */}
                {idx < units.length - 1 && (
                  <div className="countdown-colonnade-sep" aria-hidden="true">
                    <span className="sep-diamond" />
                    <span className="sep-diamond" />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        )}
      </motion.div>
    </section>
  );
}
