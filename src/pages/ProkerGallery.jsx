import React from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';

const ProkerGallery = () => {
  const { groupId } = useParams();
  const groupName = groupId === 'kelompok-1' ? 'Kelompok 1' : 'Kelompok 2';

  const BASE = import.meta.env.BASE_URL;
  const photos = [
    `${BASE}images/sports_event_porseni_1784564695587.jpg`,
    `${BASE}images/group_photo_1_1784564683384.jpg`,
    `${BASE}images/sports_event_porseni_1784564695587.jpg`,
    `${BASE}images/group_photo_1_1784564683384.jpg`,
    `${BASE}images/sports_event_porseni_1784564695587.jpg`,
    `${BASE}images/group_photo_1_1784564683384.jpg`,
  ];

  return (
    <div className="gallery-page">
      <div className="container">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Foto Proker — {groupName}
        </motion.h1>

        <div className="gallery-grid">
          {photos.map((src, i) => (
            <motion.div
              key={i}
              className="gallery-item glass"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <img src={src} alt={`Proker ${i + 1}`} />
              <p>Kegiatan Proker {i + 1}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProkerGallery;
