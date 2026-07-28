import React from 'react';
import { Pause, Play } from 'lucide-react';

// Pure UI component — audio is managed at App level
const AudioPlayer = ({ audioRef, isPlaying, onToggle, track }) => {
  return (
    <div className="audio-player" onClick={onToggle}>
      <div className={`audio-disc ${isPlaying ? 'spinning' : ''}`}>
        <img src={`${import.meta.env.BASE_URL}${track.img}`} alt="disc" />
      </div>
      <div className="audio-info">
        <span className="audio-title">{track.title}</span>
        <span className="audio-artist">{track.artist}</span>
      </div>
      <button className="audio-btn" aria-label="Toggle Play">
        {isPlaying ? <Pause size={18} /> : <Play size={18} />}
      </button>
    </div>
  );
};

export default AudioPlayer;
