import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BASE = import.meta.env.BASE_URL;

const SECRET_WORD = 'sevia';
const SECRET_WORD_2 = 'sephia';

const sidePhotos = [
  { src: `${BASE}images/Fotbar/fotbar cewe.png`, side: 'left' },
  { src: `${BASE}images/Fotbar/fotbar cowo.png`, side: 'left' },
  { src: `${BASE}images/Fotbar/fotbar keseluruhan 1.png`, side: 'right' },
  { src: `${BASE}images/Fotbar/fotbar keseluruhan 2.png`, side: 'right' },
];

const porseniImages = [
  `${BASE}images/porseni/porseni-1.jpg`,
  `${BASE}images/porseni/porseni-2.jpg`,
  `${BASE}images/porseni/porseni-3.jpg`,
  `${BASE}images/porseni/porseni-4.jpg`,
  `${BASE}images/porseni/porseni-5.jpg`,
  `${BASE}images/porseni/porseni-6.jpg`,
  `${BASE}images/porseni/porseni-7.jpg`,
  `${BASE}images/porseni/porseni-8.jpg`,
];

const Home = ({ onVideoPlay, onChangeMusic }) => {
  useEffect(() => {
    const handleBlur = () => {
      setTimeout(() => {
        if (document.activeElement && document.activeElement.tagName === 'IFRAME') {
          if (onVideoPlay) onVideoPlay();
        }
      }, 50);
    };
    window.addEventListener('blur', handleBlur);
    return () => window.removeEventListener('blur', handleBlur);
  }, [onVideoPlay]);
  const leftPhotos = sidePhotos.filter(p => p.side === 'left');
  const rightPhotos = sidePhotos.filter(p => p.side === 'right');
  
  const [buffer, setBuffer] = useState('');
  const [showSecret, setShowSecret] = useState(false);
  const [showHeartAnim, setShowHeartAnim] = useState(false);
  const [videoClicked, setVideoClicked] = useState(false);
  const [video1Clicked, setVideo1Clicked] = useState(false);
  const [video2Clicked, setVideo2Clicked] = useState(false);

  const handleKey = useCallback((e) => {
    // Ignore if user is typing in an actual input
    if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;

    const maxLen = Math.max(SECRET_WORD.length, SECRET_WORD_2.length);
    const next = (buffer + e.key.toLowerCase()).slice(-maxLen);
    setBuffer(next);

    if (next.endsWith(SECRET_WORD)) {
      setShowSecret(true);
      setBuffer('');
    } else if (next.endsWith(SECRET_WORD_2)) {
      setShowHeartAnim(true);
      if (onChangeMusic) onChangeMusic();
      setBuffer('');
      
      // Animation stays for 7s before unmounting
      setTimeout(() => {
        setShowHeartAnim(false);
      }, 7000);
    }
  }, [buffer, onChangeMusic]);

  useEffect(() => {
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [handleKey]);

  return (
    <div className="homepage" style={{ backgroundImage: `url("${BASE}Gapura Tlogosari.jpg")` }}>

      {/* Hero strip */}
      <motion.div
        className="hero-strip"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        <div className="hero-photos left-photos">
          {leftPhotos.map((p, i) => (
            <div key={i} className="hero-thumb">
              <img src={p.src} alt={`Left ${i + 1}`} />
            </div>
          ))}
        </div>

        <div className="hero-title glass">
          <h1>Memories of UMBBM</h1>
          <h2>Desa Tlogosari 2026</h2>
        </div>

        <div className="hero-photos right-photos">
          {rightPhotos.map((p, i) => (
            <div key={i} className="hero-thumb">
              <img src={p.src} alt={`Right ${i + 1}`} />
            </div>
          ))}
        </div>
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

      {/* After Movie Section */}
      <motion.div
        className="after-movie-section"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <h2 className="section-title">✦ After Movie Keseluruhan</h2>
        
        <div className="after-movie-container glass" style={{ position: 'relative' }}>
          {!videoClicked && (
            <div 
              style={{
                position: 'absolute', inset: 0, zIndex: 10, cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'rgba(0,0,0,0.4)'
              }}
              onClick={() => {
                setVideoClicked(true);
                if (onVideoPlay) onVideoPlay();
              }}
            >
              <div style={{
                background: 'rgba(255,255,255,0.2)', padding: '15px 30px', 
                borderRadius: '30px', color: 'white', fontWeight: 'bold', backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.3)', letterSpacing: '1px'
              }}>
                ▶ KLIK UNTUK AKSES VIDEO
              </div>
            </div>
          )}
          <iframe 
            src="https://drive.google.com/file/d/17m9uoCM8UUf87PrdxQT7I1fRoi3itBQZ/preview" 
            allow="autoplay"
            allowFullScreen
          ></iframe>
        </div>

        {/* Kelompok video - side by side, no class conflict */}
        <div style={{ display: 'flex', flexDirection: 'row', gap: '20px', width: '100%', marginTop: '16px' }}>
          {/* Kelompok 1 */}
          <div style={{
            flex: 1, minWidth: 0, borderRadius: '16px', overflow: 'hidden',
            background: 'rgba(255,255,255,0.06)', backdropFilter: 'blur(16px)',
            border: '1px solid rgba(255,255,255,0.12)', boxShadow: '0 8px 32px rgba(0,0,0,0.3)'
          }}>
            <h3 style={{
              padding: '14px 20px 10px', margin: 0, textAlign: 'center',
              fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)'
            }}>After Movie Kelompok 1</h3>
            {/* Proper 16:9 container — iframe uses inset:0 to fill padding space */}
            <div style={{ position: 'relative', width: '100%', paddingTop: '56.25%' }}>
              {!video1Clicked && (
                <div
                  style={{
                    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                    zIndex: 10, cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: 'rgba(0,0,0,0.5)'
                  }}
                  onClick={() => { setVideo1Clicked(true); if (onVideoPlay) onVideoPlay(); }}
                >
                  <div style={{
                    background: 'rgba(255,255,255,0.18)', padding: '10px 24px',
                    borderRadius: '30px', color: 'white', fontWeight: 'bold',
                    backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.3)',
                    letterSpacing: '1px', fontSize: '0.85rem'
                  }}>▶ KLIK UNTUK AKSES VIDEO</div>
                </div>
              )}
              <iframe
                src="https://drive.google.com/file/d/1zdmOeiDgC3tV3UIB-OUNbVc6eZaDxG5o/preview"
                allow="autoplay"
                allowFullScreen
                style={{
                  position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                  width: '100%', height: '100%', border: 'none', display: 'block'
                }}
              />
            </div>
          </div>

          {/* Kelompok 2 */}
          <div style={{
            flex: 1, minWidth: 0, borderRadius: '16px', overflow: 'hidden',
            background: 'rgba(255,255,255,0.06)', backdropFilter: 'blur(16px)',
            border: '1px solid rgba(255,255,255,0.12)', boxShadow: '0 8px 32px rgba(0,0,0,0.3)'
          }}>
            <h3 style={{
              padding: '14px 20px 10px', margin: 0, textAlign: 'center',
              fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)'
            }}>After Movie Kelompok 2</h3>
            {/* Proper 16:9 container */}
            <div style={{ position: 'relative', width: '100%', paddingTop: '56.25%' }}>
              {!video2Clicked && (
                <div
                  style={{
                    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                    zIndex: 10, cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: 'rgba(0,0,0,0.5)'
                  }}
                  onClick={() => { setVideo2Clicked(true); if (onVideoPlay) onVideoPlay(); }}
                >
                  <div style={{
                    background: 'rgba(255,255,255,0.18)', padding: '10px 24px',
                    borderRadius: '30px', color: 'white', fontWeight: 'bold',
                    backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.3)',
                    letterSpacing: '1px', fontSize: '0.85rem'
                  }}>▶ KLIK UNTUK AKSES VIDEO</div>
                </div>
              )}
              <iframe
                src="https://drive.google.com/file/d/1bpRh8TqWpvxU82wizkz-w7irml6kuZYx/preview"
                allow="autoplay"
                allowFullScreen
                style={{
                  position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                  width: '100%', height: '100%', border: 'none', display: 'block'
                }}
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Secret message overlay */}
      <AnimatePresence>
        {showSecret && (
          <motion.div
            className="secret-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowSecret(false)}
          >
            <motion.div
              className="secret-card glass"
              initial={{ opacity: 0, scale: 0.7, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              onClick={e => e.stopPropagation()}
            >
              <div className="secret-heart">💌</div>
              <p className="secret-message">
                Hai Cantik <br />
                Kurang Panjang Ya Kata Katanya <br />
                Wkwkwk <br />
                Well Kayak Yang Tadi <br />
                Makasih Atas Semua Kerja Keras <br />
                Dan Semua Memori Selama KKN <br />
                Terima Kasih Sudah Menambah Warna Hidupku <br />
                ANDDD I LIKE YOUUUUU &lt;3 <br />
                Kalau Harus Di Spesifikasikan <br />
                I Like Your Cute Smile <br />
                Your Cheerful Personality <br />
                Your Beautiful Eyes <br />
                Your Long Hair <br />
                Your Voice <br />
                All The Things About You <br />
                Jujur Ga Espek Bisa Sejauh Ini <br />
                Awal Karena Sama Sama Suka Exo <br />
                Yang Awalnya Agak Kecewa Karena Kukira Beda Server <br />
                Eh Ternyata Kamu Sholat Jir Tb Tb WKWK <br />
                Mungkin Klo Lagi Rame Aku Ga Akan Seberani Itu Ngomong Samamu <br />
                Ga Kayak Di Chat <br />
                Jujurr Aku Pemalu <br />
                Pas KKN Kan Lebih Ke What I Could Do To Help You <br />
                Daripada What Should I Say To you <br />
                Yaaa <br />
                Intinya <br />
                Im Glad That I Get To Know You <br />
                And Im Glad Sudah Dipamerin Juga Ke Penghuni Kamar Tengah <br />
                Maybe Thats All <br />
                Bye Sweetie Pie
              </p>
              <p className="secret-from">— Your Developer —</p>
              <button className="secret-close" onClick={() => setShowSecret(false)}>
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Combined Animation Overlay */}
      {showHeartAnim && (
        <div className="heart-anim-overlay">
          <svg viewBox="0 0 24 24" className="animated-heart">
            <path 
              className="heart-full"
              d="M 12 21.23 L 3.16 12.39 A 5.5 5.5 0 0 1 10.94 4.61 L 12 5.67 L 13.06 4.61 A 5.5 5.5 0 0 1 20.84 12.39 Z"
            />
            <path 
              className="heart-line left" 
              pathLength="100"
              d="M 12 21.23 L 3.16 12.39 A 5.5 5.5 0 0 1 10.94 4.61 L 12.2 5.87" 
            />
            <path 
              className="heart-line right" 
              pathLength="100"
              d="M 12 21.23 L 20.84 12.39 A 5.5 5.5 0 0 0 13.06 4.61 L 11.8 5.87" 
            />
            <text x="12" y="10" textAnchor="middle" dominantBaseline="middle" className="cursive-text">for sevia</text>
          </svg>
        </div>
      )}
    </div>
  );
};

export default Home;
