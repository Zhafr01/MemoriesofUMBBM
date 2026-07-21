import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const lines = [
  "HI",
  "Zhafier Here",
  "I Make This Website So We Can Remember Our Moment In Tlogosari"
];

// phases: typing → (line1: show-photo → hide-photo) → clearing → typing → ... → done
const IntroAnimation = ({ onComplete, onStart }) => {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [phase, setPhase] = useState('waiting');
  const [showPhoto, setShowPhoto] = useState(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    // When done, call onComplete and exit — no timeout, no stuck screen
    if (phase === 'done') {
      onCompleteRef.current();
      return;
    }
    if (phase === 'waiting') return;

    let timer;

    if (phase === 'typing') {
      const currentLine = lines[lineIndex];
      if (charIndex < currentLine.length) {
        // Type next character
        timer = setTimeout(() => {
          setDisplayedText(prev => prev + currentLine[charIndex]);
          setCharIndex(prev => prev + 1);
        }, 70);
      } else {
        // Finished typing this line
        if (lineIndex === 1) {
          // "Zhafier Here" — show photo then go to show-photo phase
          timer = setTimeout(() => {
            setShowPhoto(true);
            setPhase('show-photo');
          }, 400);
        } else {
          timer = setTimeout(() => setPhase('clearing'), 1500);
        }
      }

    } else if (phase === 'show-photo') {
      // Photo is visible — wait 2.2s then start hiding it
      timer = setTimeout(() => {
        setShowPhoto(false);
        setPhase('hide-photo');
      }, 2200);

    } else if (phase === 'hide-photo') {
      // Wait for photo exit animation (600ms) then start clearing text
      timer = setTimeout(() => setPhase('clearing'), 650);

    } else if (phase === 'clearing') {
      if (displayedText.length > 0) {
        timer = setTimeout(() => {
          setDisplayedText(prev => prev.slice(0, -1));
        }, 30);
      } else {
        // Line fully cleared — move to next or finish
        if (lineIndex < lines.length - 1) {
          setLineIndex(prev => prev + 1);
          setCharIndex(0);
          setPhase('typing');
        } else {
          setPhase('done');
        }
      }
    }

    return () => clearTimeout(timer);
  }, [phase, charIndex, lineIndex, displayedText]);

  const isDone = phase === 'done';
  const fontSize = lineIndex === 2
    ? 'clamp(1.2rem, 3vw, 2rem)'
    : 'clamp(2.5rem, 6vw, 5rem)';

  const handleTap = () => {
    if (phase === 'waiting') {
      if (onStart) onStart();
      setPhase('typing');
    }
  };

  return (
    <motion.div
      className="intro-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      onClick={handleTap}
      style={{ cursor: phase === 'waiting' ? 'pointer' : 'default' }}
    >
      {phase === 'waiting' ? (
        <div className="tap-prompt">
          <div className="tap-button glass">
            <span className="pulse-text">👆 Tap / Klik Layar Untuk Membuka</span>
          </div>
        </div>
      ) : (
        <div style={{ position: 'relative', display: 'inline-block' }}>
          {/* Typing text — always centered, never moves */}
          <div
            className="intro-text"
            style={{ fontSize, maxWidth: '800px' }}
          >
            {!isDone && displayedText}
            {!isDone && <span className="intro-cursor" />}
          </div>

          {/* Photo — absolutely to the right of text, no border, no radius, pure foto */}
          {showPhoto && (
            <img
              src={`${import.meta.env.BASE_URL}zhafier.png`}
              alt="Zhafier"
              style={{
                position: 'absolute',
                left: 'calc(100% + 24px)',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '160px',
                height: 'auto',
              }}
            />
          )}
        </div>
      )}
    </motion.div>
  );
};

export default IntroAnimation;
