const BASE = import.meta.env.BASE_URL;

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

export const prokerKel1 = [
  { id: 1, name: 'Penanaman Toga',                date: '27 Juni 2025',    emoji: '🌿', desc: 'Penanaman tanaman obat keluarga (TOGA) bersama warga desa Tlogosari.' },
  { id: 2, name: 'Media Pembelajaran Interaktif', date: '6 Juli 2025',     emoji: '📚', desc: 'Pembuatan dan sosialisasi media pembelajaran interaktif untuk siswa.' },
  { id: 3, name: 'Sosialisasi Web Profil Desa',   date: '9 Juli 2025',     emoji: '🌐', desc: 'Sosialisasi website profil desa kepada perangkat dan warga desa.' },
  { id: 4, name: 'Peta Desa',                     date: '12 Juli 2025',    emoji: '🗺️', desc: 'Pembuatan dan pemasangan peta wilayah desa Tlogosari.' },
  { id: 5, name: 'MPLS SDN 1 Tlogosari',          date: '14–15 Juli 2025', emoji: '🏫', desc: 'Pendampingan Masa Pengenalan Lingkungan Sekolah di SDN 1 Tlogosari.' },
  { id: 6, name: 'Sosialisasi K3 Kebencanaan',    date: '18 Juli 2025',    emoji: '🛡️', desc: 'Sosialisasi Keselamatan dan Kesehatan Kerja (K3) serta mitigasi bencana.' },
];

export const prokerKel2 = [
  { id: 1, name: 'Cahaya Dari Jelantah',               date: '28 Juni 2025',    emoji: '🕯️', desc: 'Pelatihan pembuatan lilin dari minyak jelantah sebagai ekonomi kreatif.' },
  { id: 2, name: 'Sosialisasi Gizi & Cegah Hipertensi', date: '4 Juli 2025',    emoji: '🥗', desc: 'Edukasi gizi seimbang dan pencegahan hipertensi bagi warga desa.' },
  { id: 3, name: 'Sosialisasi Pengelolaan Sampah',      date: '12 Juli 2025',   emoji: '♻️', desc: 'Edukasi pemilahan dan pengelolaan sampah organik & anorganik.' },
  { id: 4, name: 'Les Akademik',                        date: '12–18 Juli 2025', emoji: '✏️', desc: 'Program les akademik untuk siswa-siswi di desa Tlogosari.' },
  { id: 5, name: 'Pojok Baca',                          date: '19 Juli 2025',   emoji: '📖', desc: 'Peresmian dan pengembangan pojok baca sebagai ruang literasi desa.' },
  { id: 6, name: 'Video Profil SDN 2 Tlogosari',        date: '23 Juli 2025',   emoji: '🎬', desc: 'Pembuatan video profil sekolah SDN 2 Tlogosari.' },
];

export const kelompok1 = {
  groupName: 'Kelompok 1',
  groupPhoto: `${BASE}images/Fotbar/fotbar kel 1 1.jpg`,
  proker: prokerKel1,
  members: [
    // Baris 1: Bendahara | Koordinator Desa (tengah) | Bendahara
    { id: 1,  name: 'Rossita',  fullName: 'Rossita Dewi Azharine',              prodi: 'Hukum',                                          lahir: '19 Oktober 2005',   divisi: 'Bendahara',           photos: getPhotosK1('rosita') },
    { id: 2,  name: 'Kevin',    fullName: 'Michael Kevin Widianto',             prodi: 'Kesehatan Masyarakat',                           lahir: '27 Maret 2006',     divisi: 'Koordinator Desa',    photos: getPhotosK1('kevin') },
    { id: 3,  name: 'Tatia',    fullName: 'Tatia Ayu Widianingrum',             prodi: 'Pendidikan Fisika',                              lahir: '26 Desember 2005',  divisi: 'Bendahara',           photos: getPhotosK1('tatia') },
    // Baris 2: Acara | Sekretaris (tengah) | Acara
    { id: 4,  name: 'Ahmad',    fullName: 'Ahmad Almubarok Azimatul Islamiyah', prodi: 'Teknologi Rekayasa Sistem Elektronika',          lahir: '10 September 2005', divisi: 'Acara',               photos: getPhotosK1('ahmad') },
    { id: 5,  name: 'Fatma',    fullName: 'Fatma Hidayani Mulya',               prodi: 'Psikologi',                                      lahir: '4 Februari 2006',   divisi: 'Sekretaris',          photos: getPhotosK1('fatma') },
    { id: 6,  name: 'Elisa',    fullName: 'Elisa Putri Rahmawati',              prodi: 'Pendidikan Akuntansi',                           lahir: '26 Februari 2006',  divisi: 'Acara',               photos: getPhotosK1('elisa') },
    // Baris 3: Humas × 3
    { id: 7,  name: 'Hikam',    fullName: 'Mochamad Khikam',                    prodi: 'Teknologi Rekayasa Otomotif',                    lahir: '7 Februari 2005',   divisi: 'Humas',               photos: getPhotosK1('hikam') },
    { id: 8,  name: 'Nabila',   fullName: 'Nabila Salsabila',                   prodi: 'Teknik Informatika',                             lahir: '11 Februari 2006',  divisi: 'Humas',               photos: getPhotosK1('nabila') },
    { id: 9,  name: 'Micha',    fullName: 'Micha Ellya Yolanda',                prodi: 'Pendidikan Bisnis',                              lahir: '-',                 divisi: 'Humas',               photos: getPhotosK1('micha') },
    // Baris 4: PDD × 3
    { id: 10, name: 'Farhan',   fullName: 'Farhan Muzaqi',                      prodi: 'Pendidikan Bahasa Sastra Indonesia dan Daerah',  lahir: '16 Agustus 2005',   divisi: 'PDD',                 photos: getPhotosK1('farhan') },
    { id: 11, name: 'Feny',     fullName: 'Feny Maria. S',                      prodi: 'Pendidikan Sosiologi',                           lahir: '17 Desember',       divisi: 'PDD',                 photos: getPhotosK1('feny') },
    { id: 12, name: 'Hania',    fullName: 'Zainab Hania',                       prodi: 'Pendidikan Tata Busana',                         lahir: '15 Maret 2006',     divisi: 'PDD',                 photos: getPhotosK1('hania') },
    // Baris 5: Perkap × 3
    { id: 13, name: 'Clarista', fullName: 'Clarista Milda Asyafuri',            prodi: 'Bimbingan dan Konseling',                        lahir: '13 April 2006',     divisi: 'Perkap',              photos: getPhotosK1('clarista') },
    { id: 14, name: 'Fahmi',    fullName: 'Muhammad Fahmi Nurul Dzhini',        prodi: 'Matematika',                                     lahir: '18 Desember 2005',  divisi: 'Perkap',              photos: getPhotosK1('fahmi') },
    { id: 15, name: 'Risa',     fullName: 'Risa Lestari',                       prodi: 'Pendidikan Non Formal',                          lahir: '-',                 divisi: 'Perkap',              photos: getPhotosK1('risa') },
  ],
  topPhotos: [
    `${BASE}images/Fotbar/fotbar kel 1 1.jpg`,
    `${BASE}images/Fotbar/fotbar kel 1 2.jpg`,
    `${BASE}images/Fotbar/fotbar kel 1 3.jpg`,
    `${BASE}images/Fotbar/fotbar kel 1 4.jpg`,
    `${BASE}images/Fotbar/fotbar kel 1 5.jpg`,
  ],
  funPhotos: [
    `${BASE}images/fun_moment/kelompok-1/fun-1.jpg`,
    `${BASE}images/fun_moment/kelompok-1/fun-2.jpg`,
    `${BASE}images/fun_moment/kelompok-1/fun-3.jpeg`,
    `${BASE}images/fun_moment/kelompok-1/fun-4.jpeg`,
    `${BASE}images/fun_moment/kelompok-1/fun-5.jpg`,
    `${BASE}images/fun_moment/kelompok-1/fun-6.jpg`,
    `${BASE}images/fun_moment/kelompok-1/fun-7.jpg`,
    `${BASE}images/fun_moment/kelompok-1/fun-8.jpg`,
    `${BASE}images/fun_moment/kelompok-1/fun-9.jpeg`,
    `${BASE}images/fun_moment/kelompok-1/fun-10.jpeg`,
    `${BASE}images/fun_moment/kelompok-1/fun-11.jpeg`,
  ],
};

export const kelompok2 = {
  proker: prokerKel2,
  groupName: 'Kelompok 2',
  groupPhoto: `${BASE}images/Fotbar/fotbar kel 2 1.jpg`,
  members: [
    // Baris 1: Bendahara | Koordinator Kelompok (tengah) | Sekretaris
    { id: 1,  name: 'Melly',   fullName: 'Mellynda Firdianti',                    prodi: 'Pendidikan Matematika',                          lahir: '29 April 2006',     divisi: 'Bendahara',              photos: getPhotosK2('melly') },
    { id: 2,  name: 'Regita',  fullName: 'Pramesti Regita Cahyani Warsito Kahar', prodi: 'Psikologi',                                      lahir: '16 Juni 2006',      divisi: 'Koordinator Kelompok 2', photos: getPhotosK2('regita') },
    { id: 3,  name: 'Aulia',   fullName: 'Aulia Shabrinabila',                    prodi: 'Pendidikan Bahasa Jerman',                       lahir: '16 September 2005', divisi: 'Sekretaris',             photos: getPhotosK2('aulia') },
    // Baris 2: Acara × 3
    { id: 4,  name: 'Nana',    fullName: 'Azwa Anashifa',                         prodi: 'Pendidikan Bahasa Inggris',                      lahir: '23 Mei 2005',       divisi: 'Acara',                  photos: getPhotosK2('nana') },
    { id: 5,  name: 'Hanan',   fullName: "Daffa' Fuad Hanan",                     prodi: 'Teknologi Rekayasa Pembangkit Energi',            lahir: '15 Juli 2005',      divisi: 'Acara',                  photos: getPhotosK2('hanan') },
    { id: 6,  name: 'Terry',   fullName: 'Claodia Terry Luana Widyasari Noviar',  prodi: 'Kimia',                                          lahir: '3 Maret 2006',      divisi: 'Acara',                  photos: getPhotosK2('terry') },
    // Baris 3: Humas × 3
    { id: 7,  name: 'Sevia',   fullName: 'Devy Sevia Venata',                     prodi: 'Pendidikan Bahasa, Sastra Indonesia dan Daerah', lahir: '8 Januari 2005',    divisi: 'Humas',                  photos: getPhotosK2('Sevia') },
    { id: 8,  name: 'Jihan',   fullName: 'Dalilah Nurjihan Sofyan',               prodi: 'Kesehatan Masyarakat',                           lahir: '15 September 2006', divisi: 'Humas',                  photos: getPhotosK2('jihan') },
    { id: 9,  name: 'Kia',     fullName: 'Nabila Zahro Zakia',                    prodi: 'Pendidikan Sejarah',                             lahir: '17 Desember 2005',  divisi: 'Humas',                  photos: getPhotosK2('kia') },
    // Baris 4: PDD | Perkap (tengah) | PDD
    { id: 10, name: 'Gideon',  fullName: 'Gidian Bikam Merang',                   prodi: 'Manajemen',                                      lahir: '24 Juni 2006',      divisi: 'PDD',                    photos: getPhotosK2('gideon') },
    { id: 11, name: 'Khoirul', fullName: 'Mohammad Khairul Akmalil Qirom',        prodi: 'Pendidikan Ilmu Pengetahuan Sosial',              lahir: '4 September 2004',  divisi: 'Perkap',                 photos: getPhotosK2('khoirul') },
    { id: 12, name: 'Rani',    fullName: 'Rani Febriana Saputri',                 prodi: 'Biologi',                                        lahir: '2 Februari',        divisi: 'PDD',                    photos: getPhotosK2('rani') },
    // Baris 5: Perkap × 3
    { id: 13, name: 'Amirul',  fullName: 'Muhammad Amirul Darusman',              prodi: 'Manajemen Pemasaran',                            lahir: '19 September 2005', divisi: 'Perkap',                 photos: getPhotosK2('amirul') },
    { id: 14, name: 'Sashi',   fullName: 'Nur Eka Sashi',                         prodi: 'Ekonomi Pembangunan',                            lahir: '26 Juni 2005',      divisi: 'Perkap',                 photos: getPhotosK2('sashi') },
    { id: 15, name: 'Tian',    fullName: 'Eka Putri Septiana Dewi',               prodi: 'Akuntansi',                                      lahir: '16 September',      divisi: 'Perkap',                 photos: getPhotosK2('tian') },
    // Baris 6: CO PDD / Developer (sendiri, center)
    { id: 16, name: 'Zhafier', fullName: 'Muhammad Zhafier Ardine Yudhistira',    prodi: 'Pendidikan Teknik Informatika',                  lahir: '10 Agustus 2006',   divisi: 'PDD',                    photos: getPhotosK2('zhafier') },
  ],
  topPhotos: [
    `${BASE}images/Fotbar/fotbar kel 2 1.jpg`,
    `${BASE}images/Fotbar/fotbar kel 2 2.jpg`,
    `${BASE}images/Fotbar/fotbar kel 2 3.jpg`,
    `${BASE}images/Fotbar/fotbar kel 2 4.jpg`,
    `${BASE}images/Fotbar/fotbar kel 2 5.jpg`,
  ],
  funPhotos: [
    `${BASE}images/fun_moment/kelompok-2/fun-1.jpg`,
    `${BASE}images/fun_moment/kelompok-2/fun-2.jpg`,
    `${BASE}images/fun_moment/kelompok-2/fun-3.jpg`,
    `${BASE}images/fun_moment/kelompok-2/fun-4.jpg`,
    `${BASE}images/fun_moment/kelompok-2/fun-5.jpg`,
    `${BASE}images/fun_moment/kelompok-2/fun-6.jpg`,
    `${BASE}images/fun_moment/kelompok-2/fun-7.jpeg`,
  ],
};
