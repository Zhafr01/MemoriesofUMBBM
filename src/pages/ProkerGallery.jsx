import React from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { prokerKel1, prokerKel2 } from '../data/members';

const ProkerGallery = () => {
  const { groupId } = useParams();
  const isKel1 = groupId === 'kelompok-1';
  const groupName = isKel1 ? 'Kelompok 1' : 'Kelompok 2';
  const prokerList = isKel1 ? prokerKel1 : prokerKel2;

  const BASE = import.meta.env.BASE_URL;

  // Foto proker asli — urutan sesuai prokerList
  const prokerPhotosK1 = [
    `${BASE}images/proker/kelompok-1/foto proker tanaman toga.jpg`,
    `${BASE}images/proker/kelompok-1/foto proker media pembelajaran interaktif.jpg`,
    `${BASE}images/proker/kelompok-1/foto proker website desa.jpg`,
    `${BASE}images/proker/kelompok-1/foto proker peta desa.jpg`,
    `${BASE}images/proker/kelompok-1/foto proker mpls.jpg`,
    `${BASE}images/proker/kelompok-1/foto proker k3.jpg`,
  ];

  const prokerPhotosK2 = [
    `${BASE}images/proker/kelompok-2/foto proker cahaya dari jelantah.jpg`,
    `${BASE}images/proker/kelompok-2/foto proker sosialisasi gizi.jpg`,
    `${BASE}images/proker/kelompok-2/foto proker sosialisasi pengelolaan sampah.jpg`,
    `${BASE}images/proker/kelompok-2/foto proker les akademik.jpg`,
    `${BASE}images/proker/kelompok-2/foto proker pojok baca.jpg`,
    `${BASE}images/proker/kelompok-2/foto proker video profil.jpg`,
  ];

  const photos = isKel1 ? prokerPhotosK1 : prokerPhotosK2;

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
          {photos.map((src, i) => {
            const proker = prokerList[i];
            return (
              <motion.div
                key={i}
                className="gallery-item glass"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <img src={src} alt={proker ? proker.name : `Proker ${i + 1}`} />
                {proker && (
                  <div className="gallery-caption">
                    <div>
                      <p className="gallery-caption-name">{proker.name}</p>
                      <p className="gallery-caption-date">{proker.date}</p>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProkerGallery;
