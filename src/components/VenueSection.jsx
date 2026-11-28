import React from 'react';
import { motion } from 'framer-motion';
import { Compass, ExternalLink, MapPin, Navigation } from 'lucide-react';
import { INVITATION } from '../data/invitation';
import { DEFAULT_VIEWPORT, buttonTapHover, fadeUp, scaleReveal } from '../animations/variants';
import RippleEffect from './RippleEffect';

export default function VenueSection() {
  return (
    <section id="venue" className="section-container" aria-labelledby="venue-heading">
      <motion.header
        className="section-header"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={DEFAULT_VIEWPORT}
      >
        <p className="section-eyebrow">Ceremony Location</p>
        <h2 id="venue-heading" className="section-title">
          Venue &amp; Directions
        </h2>
        <p className="section-subtitle">
          Join us with your family and prayers at this blessed gathering
        </p>
      </motion.header>

      <motion.div
        className="venue-card emerald-glass"
        variants={scaleReveal}
        initial="hidden"
        whileInView="visible"
        viewport={DEFAULT_VIEWPORT}
      >
        {/* Luxury Stylized Royal Emerald & Gold Map Preview */}
        <a
          href={INVITATION.venue.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="venue-map-preview"
          aria-label={`Open ${INVITATION.venue.name} in Google Maps`}
        >
          {/* Stylized Emerald & Gold Map Grid + NH-214 Route */}
          <svg
            className="venue-map-svg"
            viewBox="0 0 640 260"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="mapGlow" cx="50%" cy="50%" r="55%">
                <stop offset="0%" stopColor="#126655" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#04241F" stopOpacity="0.95" />
              </radialGradient>
              <pattern id="mapGrid" width="32" height="32" patternUnits="userSpaceOnUse">
                <path
                  d="M 32 0 L 0 0 0 32"
                  fill="none"
                  stroke="#C6A45A"
                  strokeWidth="0.45"
                  strokeOpacity="0.16"
                />
              </pattern>
            </defs>

            <rect width="640" height="260" fill="url(#mapGlow)" />
            <rect width="640" height="260" fill="url(#mapGrid)" />

            {/* Secondary Roads */}
            <path
              d="M0 190 Q 170 165 320 135 T 640 70"
              stroke="#DCC99C"
              strokeWidth="1.4"
              strokeOpacity="0.22"
              fill="none"
              strokeDasharray="6 6"
            />
            <path
              d="M120 0 Q 190 120 260 260"
              stroke="#C6A45A"
              strokeWidth="1.2"
              strokeOpacity="0.2"
              fill="none"
            />

            {/* Main Highway: NH 214 / Gudivada - Mudinepalli Road */}
            <path
              d="M0 155 C 150 148, 250 130, 320 128 C 410 126, 520 105, 640 92"
              stroke="#C6A45A"
              strokeWidth="4"
              strokeOpacity="0.55"
              fill="none"
            />
            <path
              d="M0 155 C 150 148, 250 130, 320 128 C 410 126, 520 105, 640 92"
              stroke="#F7F0DF"
              strokeWidth="1"
              strokeOpacity="0.55"
              strokeDasharray="8 6"
              fill="none"
            />
          </svg>

          {/* Top-left Highway & Landmark Pills */}
          <div className="venue-map-badges" aria-hidden="true">
            <span className="venue-map-pill">
              <Navigation size={12} />
              NH 214 · Gudivada
            </span>
            <span className="venue-map-pill is-subtle">
              <Compass size={12} />
              Near Indian Gas Co.
            </span>
          </div>

          {/* Center Glowing Gold Pin */}
          <div className="venue-map-pin-wrap" aria-hidden="true">
            <RippleEffect size={92} duration="4.2s" />
            <div className="venue-map-pin">
              <MapPin size={22} />
            </div>
            <span className="venue-map-pin-label">{INVITATION.venue.name}</span>
          </div>

          <span className="venue-map-tap-hint" aria-hidden="true">
            Tap map for live directions
          </span>
        </a>

        <div className="venue-details-body">
          <h3 className="venue-name">{INVITATION.venue.name}</h3>

          <div className="gold-divider" style={{ maxWidth: '220px' }}>
            <span className="gold-divider-line" />
            <span className="gold-divider-diamond" />
            <span className="gold-divider-line" />
          </div>

          <p className="venue-address">{INVITATION.venue.address}</p>

          <motion.a
            href={INVITATION.venue.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="royal-gold-btn"
            {...buttonTapHover}
          >
            <MapPin size={18} aria-hidden="true" />
            <span>Open in Google Maps</span>
            <ExternalLink size={16} aria-hidden="true" />
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
