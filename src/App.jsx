import React, { useState, useEffect, useRef, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import IntroAnimation from './components/IntroAnimation';
import Navbar from './components/Navbar';
import AudioPlayer from './components/AudioPlayer';
import Home from './pages/Home';
import GroupMenu from './pages/GroupMenu';
import ProkerGallery from './pages/ProkerGallery';
import FunMoments from './pages/FunMoments';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

function AppContent() {
  const [showIntro, setShowIntro] = useState(true);
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [track, setTrack] = useState({
    src: '나비소녀 Don\'t Go - EXO.mp3',
    img: 'Dont go.jpg',
    title: "Don't Go",
    artist: "EXO"
  });

  const changeToSempurna = () => {
    setTrack({
      src: 'Sempurna - Andra and the backbone.mp3',
      img: 'sempurna.jpeg',
      title: "Sempurna",
      artist: "Andra and the Backbone"
    });
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (audio && track.src && !showIntro) {
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  }, [track.src, showIntro]);

  useEffect(() => {
    const hasSeenIntro = sessionStorage.getItem('hasSeenIntro');
    if (hasSeenIntro) setShowIntro(false);
  }, []);

  // Called as early as possible — during intro or on first interaction
  const startMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !audio.paused) return; // Use native .paused instead of state

    // Attempt 1: Direct play (works if user arrived via clicked link)
    audio.play()
      .then(() => setIsPlaying(true))
      .catch(() => {
        // Attempt 2: Muted → unmute trick
        audio.muted = true;
        audio.play()
          .then(() => {
            audio.muted = false;
            setIsPlaying(true);
          })
          .catch(() => {
            // Chrome hard-blocked — register for next user gesture
            const onGesture = () => {
              audio.muted = false;
              audio.play().then(() => setIsPlaying(true)).catch(() => {});
              ['pointerdown', 'keydown', 'touchstart'].forEach(e =>
                document.removeEventListener(e, onGesture)
              );
            };
            ['pointerdown', 'keydown', 'touchstart'].forEach(e =>
              document.addEventListener(e, onGesture, { once: true })
            );
          });
      });
  }, []);

  // Try to start music immediately on page load
  useEffect(() => {
    startMusic();
  }, [startMusic]);

  const handleIntroComplete = () => {
    sessionStorage.setItem('hasSeenIntro', 'true');
    setShowIntro(false);
    // Also try to start music when intro ends (another attempt)
    startMusic();
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.muted = false;
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const pauseMusic = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      setIsPlaying(false);
    }
  };

  return (
    <>
      <ScrollToTop />

      {/* Hidden shared audio element — controlled from App level */}
      <audio
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}${track.src}`}
        loop
        preload="auto"
      />

      {/* Intro overlay */}
      <AnimatePresence>
        {showIntro && <IntroAnimation onComplete={handleIntroComplete} onStart={startMusic} />}
      </AnimatePresence>

      {/* Main content */}
      <Navbar />
      <Routes>
        <Route path="/" element={<Home onVideoPlay={pauseMusic} onChangeMusic={changeToSempurna} />} />
        <Route path="/:groupId" element={<GroupMenu />} />
        <Route path="/:groupId/proker" element={<ProkerGallery />} />
        <Route path="/:groupId/fun-moment" element={<FunMoments />} />
      </Routes>
      <footer className="site-footer">
        <p>Made With ❤️ By CO PDD Kalian (Zhafier)</p>
      </footer>

      {/* Player UI — just controls, audio managed above */}
      <AudioPlayer audioRef={audioRef} isPlaying={isPlaying} onToggle={togglePlay} track={track} />
    </>
  );
}

function App() {
  return (
    <Router basename={import.meta.env.BASE_URL}>
      <AppContent />
    </Router>
  );
}

export default App;
