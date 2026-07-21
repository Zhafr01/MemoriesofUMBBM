import React from 'react';
import { motion } from 'framer-motion';

const BASE = import.meta.env.BASE_URL;

const cornerPhotos = [
  { src: `${BASE}images/corner_photo_1_1784565295954.jpg`, className: 'top-left' },
  { src: `${BASE}images/corner_photo_2_1784565306038.jpg`, className: 'top-right' },
  { src: `${BASE}images/corner_photo_3_1784565316623.jpg`, className: 'bottom-left' },
  { src: `${BASE}images/corner_photo_4_1784565326535.jpg`, className: 'bottom-right' },
];

const porseniImages = [
  `${BASE}images/sports_event_porseni_1784564695587.jpg`,
  `${BASE}images/group_photo_1_1784564683384.jpg`,
  `${BASE}images/sports_event_porseni_1784564695587.jpg`,
  `${BASE}images/group_photo_1_1784564683384.jpg`,
  `${BASE}images/sports_event_porseni_1784564695587.jpg`,
];

const Home = () => {
  return (
    <div className="homepage">
      {/* Title Box with Corner Photos */}
      <motion.div
        className="title-box glass"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        {cornerPhotos.map((photo, i) => (
          <div key={i} className={`corner-photo ${photo.className}`}>
            <img src={photo.src} alt={`Corner ${i + 1}`} />
          </div>
        ))}
        <h1>Memories of UMBBM</h1>
        <h2>Desa Tlogosari 2026</h2>
      </motion.div>

      {/* Porseni Slider */}
      <motion.div
        className="porseni-section"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.7 }}
      >
        <h2 className="section-title">✦ Kegiatan Porseni</h2>
        <div className="porseni-slider glass" style={{ padding: '14px' }}>
          {porseniImages.map((src, i) => (
            <div key={i} className="porseni-card">
              <img src={src} alt={`Porseni ${i + 1}`} />
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Home;
