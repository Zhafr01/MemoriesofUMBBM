import React from 'react';
import { Pause, Play } from 'lucide-react';

// Pure UI component — audio is managed at App level
const AudioPlayer = ({ audioRef, isPlaying, onToggle }) => {
  return (
    <div className="audio-player" onClick={onToggle}>
      <div className={`audio-disc ${isPlaying ? 'spinning' : ''}`}>
        <img src={`${import.meta.env.BASE_URL}images/sports_event_porseni_1784564695587.jpg`} alt="disc" />
      </div>
      <div className="audio-info">
        <span className="audio-title">Don't Go</span>
        <span className="audio-artist">EXO</span>
      </div>
      <button className="audio-btn" aria-label="Toggle Play">
        {isPlaying ? <Pause size={18} /> : <Play size={18} />}
      </button>
    </div>
  );
};

export default AudioPlayer;
