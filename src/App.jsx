import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { INVITATION } from './data/invitation';
import Opening from './components/Opening';
import Hero from './components/Hero';
import FamilySection from './components/FamilySection';
import FeaturedMemories from './components/FeaturedMemories';
import PhotoGallery from './components/PhotoGallery';
import Countdown from './components/Countdown';
import VenueSection from './components/VenueSection';
import ClosingDua from './components/ClosingDua';
import RosePetalAtmosphere from './components/RosePetalAtmosphere';
import MusicPlayer from './components/MusicPlayer';
import Lightbox from './components/Lightbox';

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [hasMusicPlayedOnce, setHasMusicPlayedOnce] = useState(false);
  const audioRef = useRef(null);
  const userPausedManually = useRef(false);
  const wasPlayingBeforeLeave = useRef(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24, restDelta: 0.001 });

  useEffect(() => {
    const audio = new Audio(INVITATION.music.src);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0.6;

    const handlePlaying = () => {
      setIsPlaying(true);
      setHasMusicPlayedOnce(true);
    };
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleError = () => {
      setAudioError(true);
      setIsPlaying(false);
    };

    audio.addEventListener('playing', handlePlaying);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handlePause);
    audio.addEventListener('error', handleError);

    audioRef.current = audio;

    // Handle user switching tabs, minimizing app, or leaving the page
    const handleVisibilityChange = () => {
      const currentAudio = audioRef.current;
      if (!currentAudio) return;

      if (document.visibilityState === 'hidden') {
        if (!currentAudio.paused) {
          wasPlayingBeforeLeave.current = true;
          currentAudio.pause();
        }
      } else if (document.visibilityState === 'visible') {
        // Only resume if it was playing before leaving and user didn't manually pause
        if (wasPlayingBeforeLeave.current && !userPausedManually.current) {
          currentAudio.play().catch(() => {});
          wasPlayingBeforeLeave.current = false;
        }
      }
    };

    const handlePageHide = () => {
      const currentAudio = audioRef.current;
      if (currentAudio && !currentAudio.paused) {
        wasPlayingBeforeLeave.current = true;
        currentAudio.pause();
      }
    };

    const handlePageShow = () => {
      const currentAudio = audioRef.current;
      if (currentAudio && wasPlayingBeforeLeave.current && !userPausedManually.current) {
        currentAudio.play().catch(() => {});
        wasPlayingBeforeLeave.current = false;
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', handlePageHide);
    window.addEventListener('pageshow', handlePageShow);
    window.addEventListener('blur', handlePageHide);
    window.addEventListener('focus', handlePageShow);

    return () => {
      audio.pause();
      audio.removeEventListener('playing', handlePlaying);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handlePause);
      audio.removeEventListener('error', handleError);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pagehide', handlePageHide);
      window.removeEventListener('pageshow', handlePageShow);
      window.removeEventListener('blur', handlePageHide);
      window.removeEventListener('focus', handlePageShow);
      audioRef.current = null;
    };
  }, []);

  const startMusicSafely = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || audioError) return;
    try {
      userPausedManually.current = false;
      await audio.play();
    } catch (err) {
      // Browser blocked autoplay or audio file failed; keep state accurate.
      setIsPlaying(false);
      if (err && err.name !== 'NotAllowedError') {
        setAudioError(true);
      }
    }
  }, [audioError]);

  const handleOpenInvitation = useCallback(() => {
    setIsOpened(true);
    startMusicSafely();
  }, [startMusicSafely]);

  const handleToggleMusic = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audioError) {
      setAudioError(false);
      audio.load();
    }

    if (audio.paused) {
      try {
        userPausedManually.current = false;
        wasPlayingBeforeLeave.current = false;
        await audio.play();
      } catch (err) {
        setIsPlaying(false);
        if (err && err.name !== 'NotAllowedError') {
          setAudioError(true);
        }
      }
    } else {
      userPausedManually.current = true;
      wasPlayingBeforeLeave.current = false;
      audio.pause();
    }
  }, [audioError]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="invitation-shell">
        <AnimatePresence mode="wait">
          {!isOpened && (
            <Opening
              key="opening-screen"
              onOpen={handleOpenInvitation}
              onRequestMusic={startMusicSafely}
              hasMusicPlayedOnce={hasMusicPlayedOnce}
              audioError={audioError}
            />
          )}
        </AnimatePresence>

        {isOpened && (
          <>
            <motion.div
              className="royal-scroll-progress"
              style={{ scaleX }}
              aria-hidden="true"
            />
            <RosePetalAtmosphere active={isOpened} />

            <main>
              <Hero />
              <FamilySection />
              <FeaturedMemories onSelectPhoto={setLightboxIndex} />
              <PhotoGallery onSelectPhoto={setLightboxIndex} />
              <Countdown />
              <VenueSection />
              <ClosingDua />
            </main>

            <Lightbox
              activeIndex={lightboxIndex}
              onClose={() => setLightboxIndex(null)}
              onNavigate={setLightboxIndex}
            />
          </>
        )}

        <MusicPlayer
          isPlaying={isPlaying}
          hasError={audioError}
          onToggle={handleToggleMusic}
        />
      </div>
    </MotionConfig>
  );
}
