import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Album } from './components/Album';
import { IntroFilm } from './components/IntroFilm';
import { WaterRippleLayer } from './components/WaterRippleLayer';
import { useAmbientAudio } from './hooks/useAmbientAudio';
import { usePageTurnSound } from './hooks/usePageTurnSound';

export function App() {
  const [filmActive, setFilmActive] = useState(true);
  const [filmKey, setFilmKey] = useState(0);
  const audio = useAmbientAudio();
  const pageTurn = usePageTurnSound(audio.isMuted);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const handleStartAudio = useCallback(() => {
    audio.start();
    pageTurn.unlock();
  }, [audio, pageTurn]);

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
          isMuted={audio.isMuted}
          volume={audio.volume}
          trackIndex={audio.trackIndex}
          onToggleAudio={audio.toggleMute}
          onVolumeChange={audio.setVolume}
          onSelectTrack={audio.selectTrack}
          onVideoAudioStart={audio.pauseForVideo}
          onVideoAudioStop={audio.resumeAfterVideo}
          onPageTurn={pageTurn.playPageTurn}
          revealed={!filmActive}
        />
      </div>

      {filmActive && (
        <IntroFilm
          key={filmKey}
          onStartAudio={handleStartAudio}
          isMuted={audio.isMuted}
          volume={audio.volume}
          trackIndex={audio.trackIndex}
          onToggleAudio={audio.toggleMute}
          onVolumeChange={audio.setVolume}
          onSelectTrack={audio.selectTrack}
          onPageTurn={pageTurn.playPageTurn}
          onComplete={() => setFilmActive(false)}
        />
      )}

      <WaterRippleLayer />
    </MotionConfig>
  );
}
