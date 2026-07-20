import React, { useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { kelompok1, kelompok2 } from '../data/members';

// Individual card with cycling photo on hover
const BiodataCard = ({ member, index }) => {
  const [photoIndex, setPhotoIndex] = useState(0);
  const intervalRef = useRef(null);

  const handleMouseEnter = () => {
    // Cycle through photos every 700ms while hovering
    intervalRef.current = setInterval(() => {
      setPhotoIndex(prev => (prev + 1) % member.photos.length);
    }, 700);
  };

  const handleMouseLeave = () => {
    clearInterval(intervalRef.current);
    setPhotoIndex(0); // reset to first photo
  };

  return (
    <motion.div
      className="biodata-card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 + index * 0.08 }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ background: 'none', border: 'none', boxShadow: 'none' }}
    >
      {/* Photo — cycles on hover, no wrapper background */}
      <div className="biodata-img-wrap" style={{ background: 'none' }}>
        <img
          src={member.photos[photoIndex]}
          alt={member.name}
          style={{ opacity: 1, position: 'relative', width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* Info below photo */}
      <div className="biodata-info">
        <h3>{member.name}</h3>
        <p className="role">{member.role}</p>
        <p className="quote">"{member.quote}"</p>
      </div>
    </motion.div>
  );
};

const FunMoments = () => {
  const { groupId } = useParams();
  const data = groupId === 'kelompok-1' ? kelompok1 : kelompok2;
  const { groupName, groupPhoto, members, funPhotos } = data;

  return (
    <div className="fun-page">
      <div className="container">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Us and Our Fun Moment — {groupName}
        </motion.h1>

        {/* Group Photo */}
        <motion.div
          className="group-photo-wrap glass"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <img src={groupPhoto} alt={`Foto ${groupName}`} />
        </motion.div>

        {/* Biodata Cards — no background, cycling photos on hover */}
        <h2 className="members-title">Anggota Kami ({members.length} orang)</h2>
        <div className="members-grid">
          {members.map((member, i) => (
            <BiodataCard key={member.id} member={member} index={i} />
          ))}
        </div>

        {/* Fun Moments Slider */}
        <h2 className="fun-slider-title">Fun Moments ✦</h2>
        <motion.div
          className="fun-slider glass"
          style={{ padding: '14px' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          {funPhotos.map((src, i) => (
            <div key={i} className="fun-slide">
              <img src={src} alt={`Fun ${i + 1}`} />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default FunMoments;
