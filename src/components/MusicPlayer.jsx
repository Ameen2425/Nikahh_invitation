import React from 'react';
import { motion } from 'framer-motion';
import { Pause, Play, VolumeX } from 'lucide-react';
import { INVITATION } from '../data/invitation';

export default function MusicPlayer({ isPlaying, hasError, onToggle }) {
  return (
    <motion.button
      type="button"
      className="music-player-float"
      onClick={onToggle}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.25 }}
      whileTap={{ scale: 0.95 }}
      aria-label={
        hasError
          ? 'Background audio unavailable'
          : isPlaying
          ? 'Pause background music'
          : 'Play background music'
      }
      aria-pressed={isPlaying}
    >
      <span className="music-player-icon" aria-hidden="true">
        {hasError ? (
          <VolumeX size={16} />
        ) : isPlaying ? (
          <Pause size={16} />
        ) : (
          <Play size={16} style={{ marginLeft: '1px' }} />
        )}
      </span>

      <span className="music-bars" aria-hidden="true">
        <span className={`music-bar ${isPlaying ? 'is-playing' : ''}`} />
        <span className={`music-bar ${isPlaying ? 'is-playing' : ''}`} />
        <span className={`music-bar ${isPlaying ? 'is-playing' : ''}`} />
      </span>

      <span className="music-label">
        {hasError ? 'Audio Offline' : isPlaying ? 'Playing' : INVITATION.music.label}
      </span>
    </motion.button>
  );
}
