import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Album } from './components/Album';
import { IntroFilm } from './components/IntroFilm';
import { useAmbientAudio } from './hooks/useAmbientAudio';

export function App() {
  const [filmActive, setFilmActive] = useState(true);
  const [filmKey, setFilmKey] = useState(0);
  const audio = useAmbientAudio();

  // Lock body scroll while the intro film is playing
  useEffect(() => {
    if (filmActive) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [filmActive]);

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setFilmKey((k) => k + 1);
    setFilmActive(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Main album is mounted underneath from the start — zero route change */}
      <Album
        onReplay={handleReplay}
        onToggleAudio={audio.toggleMute}
        isMuted={audio.isMuted}
        revealed={!filmActive}
      />

      {filmActive && (
        <IntroFilm
          key={filmKey}
          onStartAudio={audio.start}
          onToggleAudio={audio.toggleMute}
          isMuted={audio.isMuted}
          onComplete={() => setFilmActive(false)}
        />
      )}
    </MotionConfig>
  );
}
