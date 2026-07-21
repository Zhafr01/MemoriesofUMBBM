// Member data for Kelompok 1 (15 anggota)
// photos: array of 3 images that cycle on hover
// Ganti path foto dengan foto asli masing-masing anggota

const BASE = import.meta.env.BASE_URL;

const p1 = `${BASE}images/member_portrait_1_1784564705101.jpg`;
const p2 = `${BASE}images/member_portrait_2_1784564717455.jpg`;
const p3 = `${BASE}images/group_photo_1_1784564683384.jpg`;

export const kelompok1 = {
  groupName: 'Kelompok 1',
  groupPhoto: `${BASE}images/group_photo_1_1784564683384.jpg`,
  members: [
    { id: 1,  name: 'Nama Anggota 1',  role: 'Ketua',       quote: 'Kenangan terbaik ada di Tlogosari.',    photos: [p1, p2, p3] },
    { id: 2,  name: 'Nama Anggota 2',  role: 'Wakil Ketua', quote: 'Setiap momen adalah cerita.',           photos: [p2, p1, p3] },
    { id: 3,  name: 'Nama Anggota 3',  role: 'Sekretaris',  quote: 'Tak terlupakan, tak tergantikan.',      photos: [p1, p3, p2] },
    { id: 4,  name: 'Nama Anggota 4',  role: 'Bendahara',   quote: 'Bersama lebih indah.',                  photos: [p2, p3, p1] },
    { id: 5,  name: 'Nama Anggota 5',  role: 'Anggota',     quote: 'KKN penuh warna dan cerita.',           photos: [p1, p2, p3] },
    { id: 6,  name: 'Nama Anggota 6',  role: 'Anggota',     quote: 'Desa Tlogosari, rumah keduaku.',        photos: [p2, p1, p3] },
    { id: 7,  name: 'Nama Anggota 7',  role: 'Anggota',     quote: 'Pengalaman tak ternilai.',              photos: [p1, p3, p2] },
    { id: 8,  name: 'Nama Anggota 8',  role: 'Anggota',     quote: 'Satu hati, satu tujuan.',               photos: [p2, p3, p1] },
    { id: 9,  name: 'Nama Anggota 9',  role: 'Anggota',     quote: 'Rindu masa-masa KKN.',                  photos: [p1, p2, p3] },
    { id: 10, name: 'Nama Anggota 10', role: 'Anggota',     quote: 'Lelah tapi bahagia.',                   photos: [p2, p1, p3] },
    { id: 11, name: 'Nama Anggota 11', role: 'Anggota',     quote: 'Dari kota ke desa, semua bermakna.',    photos: [p1, p3, p2] },
    { id: 12, name: 'Nama Anggota 12', role: 'Anggota',     quote: 'Kenangan ini akan selalu hidup.',       photos: [p2, p3, p1] },
    { id: 13, name: 'Nama Anggota 13', role: 'Anggota',     quote: 'Kerja keras, hati senang.',             photos: [p1, p2, p3] },
    { id: 14, name: 'Nama Anggota 14', role: 'Anggota',     quote: 'Momen bersama tim terbaik.',            photos: [p2, p1, p3] },
    { id: 15, name: 'Nama Anggota 15', role: 'Anggota',     quote: 'Sukses untuk kita semua!',              photos: [p1, p3, p2] },
  ],
  funPhotos: [
    `${BASE}images/group_photo_1_1784564683384.jpg`,
    `${BASE}images/sports_event_porseni_1784564695587.jpg`,
    `${BASE}images/group_photo_1_1784564683384.jpg`,
    `${BASE}images/sports_event_porseni_1784564695587.jpg`,
    `${BASE}images/group_photo_1_1784564683384.jpg`,
  ],
};

// Member data for Kelompok 2 (16 anggota)
export const kelompok2 = {
  groupName: 'Kelompok 2',
  groupPhoto: `${BASE}images/group_photo_1_1784564683384.jpg`,
  members: [
    { id: 1,  name: 'Nama Anggota 1',  role: 'Ketua',       quote: 'Tlogosari selalu di hatiku.',           photos: [p1, p2, p3] },
    { id: 2,  name: 'Nama Anggota 2',  role: 'Wakil Ketua', quote: 'Bersatu kita teguh.',                   photos: [p2, p1, p3] },
    { id: 3,  name: 'Nama Anggota 3',  role: 'Sekretaris',  quote: 'Setiap hari ada pelajaran baru.',       photos: [p1, p3, p2] },
    { id: 4,  name: 'Nama Anggota 4',  role: 'Bendahara',   quote: 'Uang habis, kenangan tak habis.',       photos: [p2, p3, p1] },
    { id: 5,  name: 'Nama Anggota 5',  role: 'Anggota',     quote: 'Pengabdian dari hati.',                 photos: [p1, p2, p3] },
    { id: 6,  name: 'Nama Anggota 6',  role: 'Anggota',     quote: 'Teman KKN, sahabat selamanya.',         photos: [p2, p1, p3] },
    { id: 7,  name: 'Nama Anggota 7',  role: 'Anggota',     quote: 'Senyum warga adalah upahku.',           photos: [p1, p3, p2] },
    { id: 8,  name: 'Nama Anggota 8',  role: 'Anggota',     quote: 'Indah saat dilalui bersama.',           photos: [p2, p3, p1] },
    { id: 9,  name: 'Nama Anggota 9',  role: 'Anggota',     quote: 'Dari desa kami belajar.',               photos: [p1, p2, p3] },
    { id: 10, name: 'Nama Anggota 10', role: 'Anggota',     quote: 'Kerja ikhlas, berkah melimpah.',        photos: [p2, p1, p3] },
    { id: 11, name: 'Nama Anggota 11', role: 'Anggota',     quote: 'Masa KKN tak kan terlupa.',             photos: [p1, p3, p2] },
    { id: 12, name: 'Nama Anggota 12', role: 'Anggota',     quote: 'Satu keluarga, satu kelompok.',         photos: [p2, p3, p1] },
    { id: 13, name: 'Nama Anggota 13', role: 'Anggota',     quote: 'Capek? Iya. Menyesal? Tidak.',          photos: [p1, p2, p3] },
    { id: 14, name: 'Nama Anggota 14', role: 'Anggota',     quote: 'Bangga bisa mengabdi di sini.',         photos: [p2, p1, p3] },
    { id: 15, name: 'Nama Anggota 15', role: 'Anggota',     quote: 'Terima kasih Tlogosari!',               photos: [p1, p3, p2] },
    { id: 16, name: 'Nama Anggota 16', role: 'Anggota',     quote: 'Sampai jumpa di lain kesempatan.',      photos: [p2, p3, p1] },
  ],
  funPhotos: [
    `${BASE}images/group_photo_1_1784564683384.jpg`,
    `${BASE}images/sports_event_porseni_1784564695587.jpg`,
    `${BASE}images/group_photo_1_1784564683384.jpg`,
    `${BASE}images/sports_event_porseni_1784564695587.jpg`,
    `${BASE}images/group_photo_1_1784564683384.jpg`,
  ],
};
