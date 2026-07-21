const BASE = import.meta.env.BASE_URL;

// Helper function to create photo array
const getPhotosK1 = (name) => [
  `${BASE}images/foto_personal/Kelompok 1/${name} 1.jpg`,
  `${BASE}images/foto_personal/Kelompok 1/${name} 2.jpg`,
  `${BASE}images/foto_personal/Kelompok 1/${name} 3.jpg`
];

const getPhotosK2 = (name) => [
  `${BASE}images/foto_personal/Kelompok 2/${name} 1.jpg`,
  `${BASE}images/foto_personal/Kelompok 2/${name} 2.jpg`,
  `${BASE}images/foto_personal/Kelompok 2/${name} 3.jpg`
];

export const kelompok1 = {
  groupName: 'Kelompok 1',
  groupPhoto: `${BASE}images/Fotbar/fotbar kel 1 (1).jpg`,
  members: [
    { id: 1,  name: 'Ahmad',    role: 'Anggota', quote: 'Kenangan terbaik ada di Tlogosari.',    photos: getPhotosK1('ahmad') },
    { id: 2,  name: 'Clarista', role: 'Anggota', quote: 'Setiap momen adalah cerita.',           photos: getPhotosK1('clarista') },
    { id: 3,  name: 'Elisa',    role: 'Anggota', quote: 'Tak terlupakan, tak tergantikan.',      photos: getPhotosK1('elisa') },
    { id: 4,  name: 'Fahmi',    role: 'Anggota', quote: 'Bersama lebih indah.',                  photos: getPhotosK1('fahmi') },
    { id: 5,  name: 'Farhan',   role: 'Anggota', quote: 'KKN penuh warna dan cerita.',           photos: getPhotosK1('farhan') },
    { id: 6,  name: 'Fatma',    role: 'Anggota', quote: 'Desa Tlogosari, rumah keduaku.',        photos: getPhotosK1('fatma') },
    { id: 7,  name: 'Feny',     role: 'Anggota', quote: 'Pengalaman tak ternilai.',              photos: getPhotosK1('feny') },
    { id: 8,  name: 'Hania',    role: 'Anggota', quote: 'Satu hati, satu tujuan.',               photos: getPhotosK1('hania') },
    { id: 9,  name: 'Hikam',    role: 'Anggota', quote: 'Rindu masa-masa KKN.',                  photos: getPhotosK1('hikam') },
    { id: 10, name: 'Kevin',    role: 'Anggota', quote: 'Lelah tapi bahagia.',                   photos: getPhotosK1('kevin') },
    { id: 11, name: 'Micha',    role: 'Anggota', quote: 'Dari kota ke desa, semua bermakna.',    photos: getPhotosK1('micha') },
    { id: 12, name: 'Nabila',   role: 'Anggota', quote: 'Kenangan ini akan selalu hidup.',       photos: getPhotosK1('nabila') },
    { id: 13, name: 'Risa',     role: 'Anggota', quote: 'Kerja keras, hati senang.',             photos: getPhotosK1('risa') },
    { id: 14, name: 'Rosita',   role: 'Anggota', quote: 'Momen bersama tim terbaik.',            photos: getPhotosK1('rosita') },
    { id: 15, name: 'Tatia',    role: 'Anggota', quote: 'Sukses untuk kita semua!',              photos: getPhotosK1('tatia') },
  ],
  funPhotos: [
    `${BASE}images/Fotbar/fotbar kel 1 (1).jpg`,
    `${BASE}images/Fotbar/fotbar kel 1 (2).jpg`,
    `${BASE}images/Fotbar/fotbar kel 1 (3).jpg`,
    `${BASE}images/Fotbar/fotbar kel 1 (4).jpg`,
    `${BASE}images/Fotbar/fotbar kel 1 (5).jpg`,
  ],
};

export const kelompok2 = {
  groupName: 'Kelompok 2',
  groupPhoto: `${BASE}images/Fotbar/fotbar kel 2 (1).jpg`,
  members: [
    { id: 1,  name: 'Sevia',   role: 'Anggota', quote: 'Tlogosari selalu di hatiku.',           photos: getPhotosK2('Sevia') },
    { id: 2,  name: 'Amirul',  role: 'Anggota', quote: 'Bersatu kita teguh.',                   photos: getPhotosK2('amirul') },
    { id: 3,  name: 'Aulia',   role: 'Anggota', quote: 'Setiap hari ada pelajaran baru.',       photos: getPhotosK2('aulia') },
    { id: 4,  name: 'Gideon',  role: 'Anggota', quote: 'Uang habis, kenangan tak habis.',       photos: getPhotosK2('gideon') },
    { id: 5,  name: 'Hanan',   role: 'Anggota', quote: 'Pengabdian dari hati.',                 photos: getPhotosK2('hanan') },
    { id: 6,  name: 'Jihan',   role: 'Anggota', quote: 'Teman KKN, sahabat selamanya.',         photos: getPhotosK2('jihan') },
    { id: 7,  name: 'Khoirul', role: 'Anggota', quote: 'Senyum warga adalah upahku.',           photos: getPhotosK2('khoirul') },
    { id: 8,  name: 'Kia',     role: 'Anggota', quote: 'Indah saat dilalui bersama.',           photos: getPhotosK2('kia') },
    { id: 9,  name: 'Melly',   role: 'Anggota', quote: 'Dari desa kami belajar.',               photos: getPhotosK2('melly') },
    { id: 10, name: 'Nana',    role: 'Anggota', quote: 'Kerja ikhlas, berkah melimpah.',        photos: getPhotosK2('nana') },
    { id: 11, name: 'Rani',    role: 'Anggota', quote: 'Masa KKN tak kan terlupa.',             photos: getPhotosK2('rani') },
    { id: 12, name: 'Regita',  role: 'Anggota', quote: 'Satu keluarga, satu kelompok.',         photos: getPhotosK2('regita') },
    { id: 13, name: 'Sashi',   role: 'Anggota', quote: 'Capek? Iya. Menyesal? Tidak.',          photos: getPhotosK2('sashi') },
    { id: 14, name: 'Terry',   role: 'Anggota', quote: 'Bangga bisa mengabdi di sini.',         photos: getPhotosK2('terry') },
    { id: 15, name: 'Tian',    role: 'Anggota', quote: 'Terima kasih Tlogosari!',               photos: getPhotosK2('tian') },
    { id: 16, name: 'Zhafier', role: 'Anggota', quote: 'Sampai jumpa di lain kesempatan.',      photos: getPhotosK2('zhafier') },
  ],
  funPhotos: [
    `${BASE}images/Fotbar/fotbar kel 2 (1).jpg`,
    `${BASE}images/Fotbar/fotbar kel 2 (2).jpg`,
    `${BASE}images/Fotbar/fotbar kel 2 (3).jpg`,
    `${BASE}images/Fotbar/fotbar kel 2 (4).jpg`,
    `${BASE}images/Fotbar/fotbar kel 2 (5).jpg`,
  ],
};
