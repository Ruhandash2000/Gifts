import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Album } from './components/Album';
import { IntroFilm } from './components/IntroFilm';
import { useAmbientAudio } from './hooks/useAmbientAudio';

export function App() {
  const [filmActive, setFilmActive] = useState(true);
  const [filmKey, setFilmKey] = useState(0);
  const audio = useAmbientAudio();

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const handleReplay = () => {
    setFilmKey((k) => k + 1);
    setFilmActive(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Album stays mounted underneath for zero-flash handover, marked inert while intro is active */}
      <div aria-hidden={filmActive} inert={filmActive || undefined}>
        <Album
          onReplay={handleReplay}
          onToggleAudio={audio.toggleMute}
          isMuted={audio.isMuted}
          revealed={!filmActive}
        />
      </div>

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
