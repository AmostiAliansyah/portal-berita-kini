const API_PRIMARY = 'https://api-berita-indonesia-iota.vercel.app';
const API_BACKUP = 'https://berita-indo-api-next.vercel.app/api';

// null = sumber tersebut memang tidak punya kanal kategori ini (akan dialihkan ke sumber lain yang punya)
const PRIMARY_CATEGORY_MAP = {
  cnn: {
    terbaru: ['terbaru'],
    nasional: ['nasional'],
    internasional: ['internasional'],
    ekonomi: ['ekonomi'],
    olahraga: ['olahraga'],
    teknologi: ['teknologi'],
    hiburan: ['hiburan'],
    'gaya-hidup': ['gayaHidup', 'gayahidup']
  },
  antara: {
    terbaru: ['terbaru'],
    nasional: ['politik'],
    internasional: ['dunia'],
    ekonomi: ['ekonomi'],
    olahraga: ['olahraga', 'sepakbola'],
    teknologi: ['tekno'],
    hiburan: ['hiburan'],
    'gaya-hidup': ['lifestyle']
  },
  cnbc: {
    terbaru: ['terbaru'],
    nasional: ['news'],
    internasional: null,
    ekonomi: ['market', 'investment'],
    olahraga: null,
    teknologi: ['tech'],
    hiburan: null,
    'gaya-hidup': ['lifestyle']
  }
};

const BACKUP_CATEGORY_MAP = {
  cnn: {
    terbaru: '',
    nasional: 'nasional',
    internasional: 'internasional',
    ekonomi: 'ekonomi',
    olahraga: 'olahraga',
    teknologi: 'teknologi',
    hiburan: 'hiburan',
    'gaya-hidup': 'gaya-hidup'
  },
  antara: {
    terbaru: 'terkini',
    nasional: 'politik',
    internasional: 'dunia',
    ekonomi: 'ekonomi',
    olahraga: 'olahraga',
    teknologi: 'tekno',
    hiburan: 'hiburan',
    'gaya-hidup': 'lifestyle'
  },
  cnbc: {
    terbaru: '',
    nasional: 'news',
    internasional: null,
    ekonomi: 'market',
    olahraga: null,
    teknologi: 'tech',
    hiburan: null,
    'gaya-hidup': 'lifestyle'
  }
};

// Fallback lokal terpisah per kategori (dipakai hanya jika semua server API gagal)
const FALLBACK_BY_CATEGORY = {
  nasional: [
    { title: 'Pembangunan Infrastruktur Transportasi Publik Dipercepat di Sejumlah Kota Besar', description: 'Integrasi transportasi massal diperluas untuk meningkatkan mobilitas warga dan mengurangi kemacetan.', thumbnail: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&q=80' },
    { title: 'Program Digitalisasi Layanan Administrasi Daerah Mulai Diterapkan Merata', description: 'Pemerintah daerah mempercepat integrasi layanan publik berbasis daring agar pengurusan dokumen lebih cepat.', thumbnail: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80' },
    { title: 'Kementerian Perkuat Mitigasi Cuaca Ekstrem Memasuki Puncak Musim Hujan', description: 'Koordinasi lintas instansi dilakukan untuk memastikan kesiapan posko dan informasi dini bagi masyarakat.', thumbnail: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800&q=80' },
    { title: 'Penguatan Sektor Pendidikan Vokasi Dorong Kesiapan Tenaga Kerja Muda', description: 'Kolaborasi kampus dan industri ditingkatkan melalui program magang terstruktur di berbagai bidang.', thumbnail: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80' }
  ],
  internasional: [
    { title: 'Forum Kerja Sama Kawasan Bahas Stabilitas Rantai Pasok dan Energi Bersih', description: 'Para pemimpin negara menyepakati langkah bersama memperkuat perdagangan lintas kawasan.', thumbnail: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800&q=80' },
    { title: 'Negara-Negara Eropa Percepat Target Transisi Energi Terbarukan', description: 'Investasi pembangkit tenaga surya dan angin meningkat signifikan sepanjang tahun ini.', thumbnail: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80' },
    { title: 'Konferensi Teknologi Global Soroti Tata Kelola Kecerdasan Buatan', description: 'Delegasi dari puluhan negara merumuskan standar keamanan dan transparansi penggunaan AI.', thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80' },
    { title: 'Pariwisata Lintas Negara Kembali Menguat di Kawasan Asia Pasifik', description: 'Peningkatan konektivitas penerbangan mendorong lonjakan kunjungan wisatawan mancanegara.', thumbnail: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80' }
  ],
  ekonomi: [
    { title: 'Pasar Keuangan Menguat Seiring Stabilitas Inflasi dan Kebijakan Moneter', description: 'Pelaku pasar merespons positif rilis data pertumbuhan ekonomi pada kuartal berjalan.', thumbnail: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80' },
    { title: 'Ekspor Produk Manufaktur dan Ekonomi Kreatif Catat Kinerja Positif', description: 'Permintaan pasar global terhadap produk olahan lokal terus menunjukkan tren peningkatan.', thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80' },
    { title: 'UMKM Digital Perluas Akses Pembiayaan Lewat Ekosistem Pembayaran Nontunai', description: 'Adopsi transaksi digital mempermudah pencatatan usaha dan ekspansi ke pasar yang lebih luas.', thumbnail: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80' },
    { title: 'Investasi Sektor Hilirisasi dan Energi Hijau Jadi Motor Pertumbuhan Baru', description: 'Sejumlah proyek strategis nasional mulai memasuki tahap operasional di berbagai wilayah.', thumbnail: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80' }
  ],
  olahraga: [
    { title: 'Timnas Indonesia Matangkan Persiapan Taktik Jelang Laga Internasional', description: 'Skuad utama fokus meningkatkan transisi permainan dan kekompakan lini tengah dalam sesi latihan intensif.', thumbnail: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80' },
    { title: 'Atlet Bulu Tangkis Tanah Air Melaju Mulus ke Babak Perempat Final', description: 'Permainan agresif sejak gim pertama memastikan tiket ke fase berikutnya dalam dua set langsung.', thumbnail: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800&q=80' },
    { title: 'Persaingan Klasemen Liga Domestik Kian Ketat Memasuki Paruh Musim', description: 'Selisih poin tipis di papan atas membuat setiap laga kandang maupun tandang menjadi krusial.', thumbnail: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&q=80' },
    { title: 'Antusiasme Ajang Lari Maraton Nasional Meningkat Pesat di Akhir Tahun', description: 'Ribuan pelari dari berbagai komunitas ambil bagian dalam kategori 10K hingga full marathon.', thumbnail: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800&q=80' }
  ],
  teknologi: [
    { title: 'Inovasi Cloud dan AI Percepat Transformasi Digital di Berbagai Industri', description: 'Perusahaan teknologi menghadirkan solusi otomatisasi baru untuk meningkatkan efisiensi operasional.', thumbnail: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80' },
    { title: 'Keamanan Siber Jadi Prioritas Utama Pengembang Aplikasi Web Modern', description: 'Penerapan autentikasi berlapis dan audit rutin semakin gencar dilakukan untuk melindungi data pengguna.', thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80' },
    { title: 'Perkembangan Perangkat Wearable Hadirkan Fitur Pemantauan Kesehatan Lebih Akurat', description: 'Generasi terbaru sensor pintar mampu membaca pola tidur dan detak jantung secara real-time.', thumbnail: 'https://images.unsplash.com/photo-1510017803434-a899398421b3?w=800&q=80' },
    { title: 'Ekosistem Open Source Mendorong Kolaborasi Developer Muda di Indonesia', description: 'Komunitas pengembang lokal aktif berkontribusi membangun pustaka perangkat lunak berskala global.', thumbnail: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80' }
  ],
  hiburan: [
    { title: 'Deretan Film Lokal Siap Ramaikan Layar Lebar dengan Beragam Genre', description: 'Sineas tanah air menghadirkan karya terbaru mulai dari drama keluarga hingga aksi laga.', thumbnail: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80' },
    { title: 'Festival Musik Indie Kembali Digelar dengan Panggung Kolaborasi Musisi Lintas Generasi', description: 'Ribuan penonton memadati arena konser untuk menyaksikan penampilan spesial musisi favorit.', thumbnail: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80' },
    { title: 'Pameran Seni Kontemporer Hadirkan Instalasi Interaktif di Pusat Kota', description: 'Pengunjung dapat menikmati perpaduan karya visual digital dan seni rupa tradisional.', thumbnail: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=800&q=80' },
    { title: 'Serial Adaptasi Novel Populer Curi Perhatian Penonton di Platform Streaming', description: 'Alur cerita yang kuat dan sinematografi apik membuat serial ini bertahan di daftar terpopuler.', thumbnail: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=800&q=80' }
  ],
  'gaya-hidup': [
    { title: 'Tren Wisata Alam dan Edukasi Kian Diminati untuk Liburan Akhir Pekan', description: 'Destinasi luar ruang yang asri menjadi pilihan favorit untuk melepas penat dari rutinitas harian.', thumbnail: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80' },
    { title: 'Pola Makan Seimbang dan Rutinitas Jalan Kaki Jadi Kunci Kebugaran Harian', description: 'Kebiasaan sederhana yang dilakukan konsisten terbukti membantu menjaga stamina sepanjang hari.', thumbnail: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80' },
    { title: 'Desain Interior Minimalis dengan Pencahayaan Alami Jadi Favorit Hunian Modern', description: 'Pemilihan warna netral dan tata ruang fungsional menciptakan suasana rumah yang lebih nyaman.', thumbnail: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80' },
    { title: 'Budaya Kedai Kopi Lokal Terus Berkembang dengan Konsep Ruang Kerja Nyaman', description: 'Banyak kedai kini memadukan racikan biji kopi nusantara dengan suasana kondusif untuk produktivitas.', thumbnail: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80' }
  ]
};

function requestPrimary(source, mappedSlug, displayCat) {
  return $.ajax({
    url: `${API_PRIMARY}/${source}/${mappedSlug}/`,
    method: 'GET',
    dataType: 'json',
    timeout: 4500
  }).then(function (res) {
    const posts = res?.data?.posts || [];
    if (!posts.length) return $.Deferred().reject().promise();
    return posts.map(item => ({
      title: item.title || 'Tanpa Judul',
      link: item.link || '#',
      pubDate: item.pubDate || '',
      description: item.description || 'Tidak ada ringkasan berita.',
      thumbnail: item.thumbnail || 'https://placehold.co/600x400?text=Berita+Kini',
      source: source.toUpperCase(),
      category: displayCat
    }));
  });
}

function requestBackup(source, backupSlug, displayCat) {
  const path = backupSlug ? `/${backupSlug}` : '';
  return $.ajax({
    url: `${API_BACKUP}/${source}-news${path}`,
    method: 'GET',
    dataType: 'json',
    timeout: 4500
  }).then(function (res) {
    const posts = res?.data || [];
    if (!posts.length) return $.Deferred().reject().promise();
    return posts.map(item => ({
      title: item.title || 'Tanpa Judul',
      link: item.link || '#',
      pubDate: item.isoDate || '',
      description: item.contentSnippet || 'Tidak ada ringkasan berita.',
      thumbnail: item.image?.large || item.image?.small || 'https://placehold.co/600x400?text=Berita+Kini',
      source: source.toUpperCase(),
      category: displayCat
    }));
  });
}

function runAttempts(attempts, index, onSuccess, onAllFailed) {
  if (index >= attempts.length) {
    onAllFailed();
    return;
  }

  attempts[index]()
    .done(function (data) {
      if (data && data.length > 0) {
        onSuccess(data);
      } else {
        runAttempts(attempts, index + 1, onSuccess, onAllFailed);
      }
    })
    .fail(function () {
      runAttempts(attempts, index + 1, onSuccess, onAllFailed);
    });
}

function getLocalFallback(source, category) {
  const rawList =
    category === 'terbaru'
      ? [
          FALLBACK_BY_CATEGORY.nasional[0],
          FALLBACK_BY_CATEGORY.ekonomi[0],
          FALLBACK_BY_CATEGORY.olahraga[0],
          FALLBACK_BY_CATEGORY.teknologi[0],
          FALLBACK_BY_CATEGORY.hiburan[0],
          FALLBACK_BY_CATEGORY['gaya-hidup'][0]
        ]
      : FALLBACK_BY_CATEGORY[category] || FALLBACK_BY_CATEGORY.nasional;

  return rawList.map(item => ({
    ...item,
    link: '#',
    pubDate: new Date().toISOString(),
    source: source.toUpperCase(),
    category: category
  }));
}

// Kompatibel penuh dengan .done() dan .fail() di main.js & detail.js
function fetchNews(source = 'cnn', category = 'terbaru') {
  const dfd = $.Deferred();
  const normalizedSource = String(source || 'cnn').toLowerCase().trim();
  const normalizedCat = String(category || 'terbaru').toLowerCase().trim().replace(/\s+/g, '-');

  const allSources = ['cnn', 'antara', 'cnbc'];
  const orderedSources = [
    normalizedSource,
    ...allSources.filter(s => s !== normalizedSource)
  ];

  // Susun antrean percobaan dengan TETAP menjaga kategori yang sama
  const attempts = [];
  orderedSources.forEach(src => {
    const primarySlugs = PRIMARY_CATEGORY_MAP[src]?.[normalizedCat];
    if (Array.isArray(primarySlugs)) {
      primarySlugs.forEach(slug => {
        attempts.push(() => requestPrimary(src, slug, normalizedCat));
      });
    }

    const backupSlug = BACKUP_CATEGORY_MAP[src]?.[normalizedCat];
    if (backupSlug !== null && backupSlug !== undefined) {
      attempts.push(() => requestBackup(src, backupSlug, normalizedCat));
    }
  });

  runAttempts(
    attempts,
    0,
    function (data) {
      dfd.resolve(data);
    },
    function () {
      dfd.resolve(getLocalFallback(normalizedSource, normalizedCat));
    }
  );

  return dfd.promise();
}

// Helper format tanggal Indonesia
function formatDate(dateString) {
  if (!dateString) return '-';
  const date = new Date(dateString);
  if (isNaN(date)) return dateString;
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
}