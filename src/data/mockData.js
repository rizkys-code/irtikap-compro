// Reusable mock data for Karang Taruna Website
export const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Tentang', href: '#tentang' },
  { name: 'Struktur', href: '#struktur' },
  { name: 'Program', href: '#program' },
  { name: 'Kegiatan', href: '#kegiatan' },
  { name: 'Galeri', href: '#galeri' },
  { name: 'Testimoni', href: '#testimoni' },
  { name: 'Kontak', href: '#kontak' },
];

export const heroStats = [
  { id: 'members', value: '25+', label: 'Anggota Aktif' },
  { id: 'programs', value: '5+', label: 'Program Berkelanjutan' },
  { id: 'impacts', value: '100+', label: 'Warga Terbantu' },
];

export const visionMission = {
  vision: 'Menjadi wadah kepemudaan yang inklusif untuk tumbuh, berkarya, dan saling menguatkan demi kemajuan lingkungan RT.003/RW.004.',
  missions: [
    {
      id: 1,
      title: 'Pemberdayaan Pemuda',
      desc: 'Membina potensi minat bakat dan kepemimpinan anggota pemuda.',
    },
    {
      id: 2,
      title: 'Aksi Sosial Peduli',
      desc: 'Menggalang solidaritas dan kepedulian sosial bagi warga sekitar.',
    },
    {
      id: 3,
      title: 'Kebersamaan & Kegiatan Positif',
      desc: 'Menyelenggarakan kegiatan yang mempererat kebersamaan dan memberikan manfaat bagi masyarakat.',
    },
  ],
};

export const historyTimeline = [
  {
    year: '2020',
    title: 'Awal Gerakan',
    desc: 'Semua bermula dari pandemi, remaja RT.003/RW.004 memilih bergerak: berkeliling, menyemprot disinfektan, menjaga warga karena peduli.',
  },
  {
    year: '04 Sep 2024',
    title: 'Pendirian IRTIKAP',
    desc: 'Dari kebersamaan kecil, lahirlah IRTIKAP (Ikatan Remaja Tiga Kampung Kapuk) sebagai rumah bagi remaja RT.003 untuk tumbuh, berkarya, dan saling menguatkan.',
  },
  {
    year: '2025',
    title: 'Kebaikan Menjadi Identitas',
    desc: 'Kebaikan yang dimulai dari lorong kampung, kini menjadi identitas kita bersama.',
  },
];

export const programs = [
  {
    id: 'sosial',
    title: 'Bakti Sosial & Tanggap',
    desc: 'Penyaluran sembako bulanan, bantuan bencana alam, dan program mengajar anak-anak jalanan secara berkala.',
    icon: 'Heart',
    gradient: 'from-orange-500 to-rose-500',
    glowColor: 'rgba(249, 115, 22, 0.15)',
  },
  {
    id: 'pelatihan',
    title: 'Pelatihan Kepemimpinan',
    desc: 'Latihan Dasar Kepemimpinan (LDK), seminar public speaking, dan workshop manajemen organisasi modern.',
    icon: 'Award',
    gradient: 'from-emerald-500 to-teal-500',
    glowColor: 'rgba(16, 185, 129, 0.15)',
  },
  {
    id: 'umkm',
    title: 'Inkubasi UMKM Pemuda',
    desc: 'Membimbing pemuda merintis usaha, membantu perizinan, branding digital, dan pameran industri kreatif lokal.',
    icon: 'TrendingUp',
    gradient: 'from-blue-500 to-indigo-500',
    glowColor: 'rgba(59, 130, 246, 0.15)',
  },
  {
    id: 'lingkungan',
    title: 'Gerakan Ekologi Hijau',
    desc: 'Pengolahan sampah mandiri, penanaman pohon kota, pembersihan sungai, dan kampanye bebas plastik.',
    icon: 'Leaf',
    gradient: 'from-green-500 to-emerald-500',
    glowColor: 'rgba(16, 185, 129, 0.15)',
  },
  {
    id: 'event',
    title: 'Event Seni & Olahraga',
    desc: 'Menyelenggarakan turnamen olahraga tahunan, pentas seni budaya, dan festival pemuda kreatif nasional.',
    icon: 'Calendar',
    gradient: 'from-orange-500 to-yellow-500',
    glowColor: 'rgba(249, 115, 22, 0.15)',
  },
  {
    id: 'digital',
    title: 'Digital Kreatif Camp',
    desc: 'Kelas gratis UI/UX, pemrograman web, videografi sosial media, dan literasi digital era modern.',
    icon: 'Laptop',
    gradient: 'from-purple-500 to-pink-500',
    glowColor: 'rgba(168, 85, 247, 0.15)',
  },
];

export const activities = [
  {
    id: 1,
    title: 'Buka Bersama & Santunan Anak Yatim',
    category: 'Sosial',
    date: '15 April 2024',
    location: 'Lebak Bulus, Cilandak',
    desc: 'Acara buka bersama dan santunan anak yatim piatu di lingkungan RT.003/RW.004.',
    image: 'https://images.unsplash.com/photo-1511688878353-3a0008814838?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 2,
    title: 'Pesta Rakyat 17 Agustus',
    category: 'Event',
    date: '17 Agustus 2024',
    location: 'Lapangan RT.003',
    desc: 'Lomba-lomba 17 Agustus: Tarik Tambang, Makan Kerupuk, Lomba Memasak, dan lainnya.',
    image: 'https://images.unsplash.com/photo-1489710437720-ebb67ec84dd2?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 3,
    title: 'Turnamen Futsal IRTIKAP Cup',
    category: 'Olahraga',
    date: '25 September 2024',
    location: 'Sport Center Lebak Bulus',
    desc: 'Turnamen futsal antar RT dan komunitas pemuda untuk memupuk sportifitas.',
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 4,
    title: 'Bakti Sosial & Gotong Royong',
    category: 'Sosial',
    date: '05 Januari 2025',
    location: 'Sekitar RT.003/RW.004',
    desc: 'Gotong royong membersihkan lingkungan dan membagikan sembako ke warga membutuhkan.',
    image: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 5,
    title: 'Lomba Cerdas Cermat Islami',
    category: 'Pendidikan',
    date: '20 November 2024',
    location: 'Sekretariat IRTIKAP',
    desc: 'Lomba cerdas cermat agama Islam untuk anak-anak di lingkungan sekitar.',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 6,
    title: 'Pesta Akhir Tahun Bersama',
    category: 'Event',
    date: '31 Desember 2024',
    location: 'Lapangan RT.003',
    desc: 'Pesta akhir tahun bersama warga, pemuda, dan anak-anak dengan games dan hiburan.',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800',
  },
];

export const statistics = [
  { id: 1, label: 'Anggota Aktif', count: 25, suffix: '+', icon: 'Users' },
  { id: 2, label: 'Program Sosial', count: 5, suffix: '', icon: 'HeartHandshake' },
  { id: 3, label: 'Event Tahunan', count: 10, suffix: '+', icon: 'Sparkles' },
  { id: 4, label: 'Relawan Terdaftar', count: 100, suffix: '+', icon: 'Smile' },
];

export const teamMembers = [
  {
    id: 1,
    name: 'Rian Hidayat',
    role: 'Ketua Umum',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
    social: { instagram: '#', linkedin: '#', twitter: '#' },
  },
  {
    id: 2,
    name: 'Siti Sarah',
    role: 'Wakil Ketua',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400',
    social: { instagram: '#', linkedin: '#', twitter: '#' },
  },
  {
    id: 3,
    name: 'Aditya Pratama',
    role: 'Sekretaris Jenderal',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
    social: { instagram: '#', linkedin: '#', twitter: '#' },
  },
  {
    id: 4,
    name: 'Nadia Utami',
    role: 'Bendahara Umum',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400',
    social: { instagram: '#', linkedin: '#', twitter: '#' },
  },
  {
    id: 5,
    name: 'Bimo Wicaksono',
    role: 'Kabid Ekonomi Kreatif & UMKM',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400',
    social: { instagram: '#', linkedin: '#', twitter: '#' },
  },
  {
    id: 6,
    name: 'Clarissa Amanda',
    role: 'Kabid Digital & Humas',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
    social: { instagram: '#', linkedin: '#', twitter: '#' },
  },
];

export const galleryPhotos = [
  {
    id: 1,
    category: 'Sosial',
    title: 'Penyaluran Sembako Lebaran',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 2,
    category: 'Lingkungan',
    title: 'Penanaman Mangrove di Pesisir',
    image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 3,
    category: 'UMKM',
    title: 'Pelatihan Pengemasan Produk',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 4,
    category: 'Digital',
    title: 'Mentorship UI/UX Design',
    image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 5,
    category: 'Event',
    title: 'Malam Puncak Pentas Seni',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 6,
    category: 'Sosial',
    title: 'Donasi Buku Perpustakaan Mini',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=800',
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'Bapak H. Mulyono',
    role: 'Kepala Kelurahan',
    comment: 'Karang Taruna saat ini sungguh luar biasa. Diisi oleh anak-anak muda kreatif yang melek teknologi, program kerja mereka sangat nyata terasa manfaatnya bagi perekonomian warga lokal.',
    avatar: 'https://images.unsplash.com/photo-1500048993953-d23a436266cf?auto=format&fit=crop&q=80&w=150',
  },
  {
    id: 2,
    name: 'Faisal Basri',
    role: 'Pemilik Kopi Pemuda (UMKM Binaan)',
    comment: 'Sangat terbantu dengan program Inkubasi UMKM. Kedai saya didesainkan logo baru, didaftarkan online, dan dibantu promosi sosmed hingga penjualan naik 200%. Terima kasih Karang Taruna!',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=150',
  },
  {
    id: 3,
    name: 'Amelia Kartika',
    role: 'Alumni Digital Camp 2025',
    comment: 'Kelas coding gratis mereka adalah titik balik hidup saya. Sekarang saya bisa mendapatkan magang di salah satu software house nasional berkat bekal sertifikat dan portofolio di sini.',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150',
  },
];

export const contactInfo = {
  address: 'Jl. Nangka RT.003/RW.004, Lebak Bulus, Cilandak, Jakarta Selatan',
  phone: '+62 838-9675-1038',
  emails: ['remajairtikap003@gmail.com', 'irtikapsponsorship@gmail.com'],
  instagram: 'https://instagram.com/karangtaruna.irtikap',
  youtube: 'https://youtube.com/karangtaruna.irtikap',
  linkedin: 'https://linkedin.com/company/karangtaruna.irtikap',
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.9564818048657!2d106.78013927410294!3d-6.288666761414251!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f1f3a6830e3b%3A0x4e4c7d2d4a9c8a3f!2sLebak%20Bulus%2C%20Cilandak%2C%20South%20Jakarta%20City%2C%20Jakarta!5e0!3m2!1sid!2sid!4v1717094400000!5m2!1sid!2sid',
};

export const strukturOrganisasi = [
  {
    id: 1,
    title: 'Badan Pengurus Harian',
    desc: 'Ketua, Sekretaris, Bendahara. Tulang punggung organisasi.',
    icon: 'Hexagon',
    color: 'bg-green-500',
  },
  {
    id: 2,
    title: 'Pembina',
    desc: 'Penasihat yang selalu ada di balik setiap langkah kami.',
    icon: 'Hexagon',
    color: 'bg-sky-400',
  },
  {
    id: 3,
    title: 'Kreatif',
    desc: 'Inovatif, otentik, dan jadi yang terdepan dalam berkarya.',
    icon: 'Hexagon',
    color: 'bg-pink-500',
  },
  {
    id: 4,
    title: 'Komunikasi & Informasi',
    desc: 'Yang bikin konten IRTIKAP selalu hidup dan informatif.',
    icon: 'Hexagon',
    color: 'bg-slate-700',
  },
  {
    id: 5,
    title: 'Pemuda & Olahraga',
    desc: 'Badminton, futsal, senam, jogging — gerak bareng, sehat bareng.',
    icon: 'Hexagon',
    color: 'bg-cyan-500',
  },
  {
    id: 6,
    title: 'Pengajian',
    desc: 'Pengajian rutin tiap minggu dan perayaan hari besar keagamaan.',
    icon: 'Hexagon',
    color: 'bg-orange-500',
  },
  {
    id: 7,
    title: 'Pendidikan',
    desc: 'Diskusi bareng, karena ilmu makin bermakna kalau dibagi.',
    icon: 'Hexagon',
    color: 'bg-yellow-400',
  },
];
