import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Share2 } from 'lucide-react';
import { INVITATION } from '../data/invitation';
import { buttonTapHover } from '../animations/variants';

export default function ShareButton() {
  const [sharedFeedback, setSharedFeedback] = useState(false);

  const handleShare = async () => {
    const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
    const shareTitle = INVITATION.share.title;
    const shareText = INVITATION.share.text;

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl,
        });
        setSharedFeedback(true);
        setTimeout(() => setSharedFeedback(false), 2500);
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') {
          return;
        }
      }
    }

    // WhatsApp sharing fallback
    const encodedMessage = encodeURIComponent(`${shareText}\n\n${shareUrl}`);
    window.open(`https://wa.me/?text=${encodedMessage}`, '_blank', 'noopener,noreferrer');
    setSharedFeedback(true);
    setTimeout(() => setSharedFeedback(false), 2500);
  };

  return (
    <motion.button
      type="button"
      className="royal-outline-btn"
      onClick={handleShare}
      aria-label="Share Nikah Invitation on WhatsApp"
      {...buttonTapHover}
    >
      {sharedFeedback ? (
        <>
          <Check size={17} aria-hidden="true" />
          <span>Ready to Share</span>
        </>
      ) : (
        <>
          <Share2 size={17} aria-hidden="true" />
          <span>Share Invitation</span>
        </>
      )}
    </motion.button>
  );
}
