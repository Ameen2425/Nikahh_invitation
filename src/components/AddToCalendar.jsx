import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Check } from 'lucide-react';
import { INVITATION } from '../data/invitation';
import { buttonTapHover } from '../animations/variants';

export default function AddToCalendar({ shareButton = null }) {
  const [added, setAdded] = useState(false);

  const handleAddToCalendar = () => {
    // Nikah event details: 3 Jan 2027, 11:30 AM - 2:30 PM IST (UTC+5:30)
    // 2027-01-03 11:30 AM IST = 2027-01-03 06:00:00 UTC
    // 2027-01-03 02:30 PM IST = 2027-01-03 09:00:00 UTC
    const startTimeUtc = '20270103T060000Z';
    const endTimeUtc = '20270103T090000Z';

    const title = encodeURIComponent(
      `Nikah Ceremony: ${INVITATION.groom.name} & ${INVITATION.bride.name}`
    );
    const details = encodeURIComponent(
      `Assalamu Alaikum. You are warmly invited to celebrate the blessed Nikah ceremony of SHAIK MAHABOOB BASHA and KHURSHEED BEE.\n\nVenue: ${INVITATION.venue.address}\n\nMap: ${INVITATION.venue.mapsUrl}`
    );
    const location = encodeURIComponent(INVITATION.venue.address);

    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startTimeUtc}/${endTimeUtc}&details=${details}&location=${location}`;

    // Open Google Calendar or trigger .ics download
    window.open(googleCalendarUrl, '_blank', 'noopener,noreferrer');
    setAdded(true);
    setTimeout(() => setAdded(false), 3000);
  };

  return (
    <div className="closing-actions-wrap">
      <div className="closing-cta-row">
        <motion.button
          type="button"
          className="royal-gold-btn calendar-btn"
          onClick={handleAddToCalendar}
          aria-label="Add Nikah ceremony to Google Calendar"
          {...buttonTapHover}
        >
          {added ? (
            <>
              <Check size={18} aria-hidden="true" />
              <span>Event Opened</span>
            </>
          ) : (
            <>
              <Calendar size={18} aria-hidden="true" />
              <span>Save to Calendar</span>
            </>
          )}
        </motion.button>

        {shareButton}
      </div>

      {/* Royal Monogram & Family Blessing Seal */}
      <div className="royal-family-seal" aria-hidden="true">
        <div className="royal-seal-emblem">
          <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
            <circle cx="22" cy="22" r="20" stroke="#ECC880" strokeWidth="1.2" strokeOpacity="0.75" />
            <circle cx="22" cy="22" r="17" stroke="#C6A45A" strokeWidth="0.8" strokeDasharray="3 3" />
            <text
              x="22"
              y="27"
              textAnchor="middle"
              fontFamily="Cinzel, serif"
              fontSize="14"
              fontWeight="600"
              fill="#ECC880"
              letterSpacing="1"
            >
              MK
            </text>
          </svg>
        </div>
        <p className="royal-seal-text">
          With Warmest Duas &amp; Regards
          <br />
          <span>Shaik &amp; Abdul Families</span>
        </p>
      </div>
    </div>
  );
}
