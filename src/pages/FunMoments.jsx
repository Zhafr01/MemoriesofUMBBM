import React, { useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { kelompok1, kelompok2 } from '../data/members';

const BiodataCard = ({ member, index, isLast }) => {
  const [photoIndex, setPhotoIndex] = useState(0);
  const intervalRef = useRef(null);

  const handleMouseEnter = () => {
    intervalRef.current = setInterval(() => {
      setPhotoIndex(prev => (prev + 1) % member.photos.length);
    }, 700);
  };

  const handleMouseLeave = () => {
    clearInterval(intervalRef.current);
    setPhotoIndex(0);
  };

  return (
    <motion.div
      className="biodata-card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 + index * 0.06 }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={isLast ? { gridColumn: 2 } : {}}
    >
      <div className="biodata-img-wrap">
        <img
          src={member.photos[photoIndex]}
          alt={member.name}
        />
      </div>

      <div className="biodata-info">
        <h3>{member.name}</h3>
        <p className="full-name">{member.fullName}</p>
        <p className="prodi">{member.prodi}</p>
        <div className="biodata-tags">
          <span className="tag-divisi">{member.divisi}</span>
          {member.lahir !== '-' && (
            <span className="tag-lahir">🎂 {member.lahir}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const FunMoments = () => {
  const { groupId } = useParams();
  const data = groupId === 'kelompok-1' ? kelompok1 : kelompok2;
  const { groupName, funPhotos, topPhotos, members } = data;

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

        {/* Group Photos — 1 tengah + 4 pojok */}
        {(() => {
          const positions = ['photo-center', 'photo-tl', 'photo-tr', 'photo-bl', 'photo-br'];
          return (
            <motion.div
              className="group-photos-grid"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              {(topPhotos || funPhotos.slice(0, 5)).map((src, i) => (
                <div key={i} className={`group-photo-item ${positions[i] || ''}`}>
                  <img src={src} alt={`Foto ${groupName} ${i + 1}`} />
                </div>
              ))}
            </motion.div>
          );
        })()}

        {/* Biodata Cards */}
        <h2 className="members-title">Anggota Kelompok ({members.length} orang)</h2>
        <div className="members-grid">
          {members.map((member, i) => (
            <BiodataCard
              key={member.id}
              member={member}
              index={i}
              isLast={i === members.length - 1 && members.length % 3 !== 0}
            />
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
