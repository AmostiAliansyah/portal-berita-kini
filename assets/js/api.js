const API_PRIMARY = 'https://api-berita-indonesia-iota.vercel.app';
const API_BACKUP = 'https://berita-indo-api-next.vercel.app/api';

// Mapping kategori untuk API_PRIMARY
const PRIMARY_CATEGORY_MAP = {
  cnn: {
    terbaru: 'terbaru',
    nasional: 'nasional',
    internasional: 'internasional',
    ekonomi: 'ekonomi',
    olahraga: 'olahraga',
    teknologi: 'teknologi',
    hiburan: 'hiburan',
    'gaya-hidup': 'gayahidup'
  },
  antara: {
    terbaru: 'terbaru',
    nasional: 'politik',
    internasional: 'dunia',
    ekonomi: 'ekonomi',
    olahraga: 'olahraga',
    teknologi: 'tekno',
    hiburan: 'hiburan',
    'gaya-hidup': 'lifestyle'
  },
  cnbc: {
    terbaru: 'terbaru',
    nasional: 'news',
    internasional: 'news',
    ekonomi: 'market',
    olahraga: 'terbaru',
    teknologi: 'tech',
    hiburan: 'lifestyle',
    'gaya-hidup': 'lifestyle'
  }
};

// Mapping kategori khusus API_BACKUP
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
    internasional: 'news',
    ekonomi: 'market',
    olahraga: '',
    teknologi: 'tech',
    hiburan: 'lifestyle',
    'gaya-hidup': 'lifestyle'
  }
};

// Data cadangan otomatis jika kedua server API publik sedang limit/down
const FALLBACK_NEWS = [
  {
    title: 'Inovasi Teknologi Digital Dorong Pertumbuhan Ekonomi Kreatif Nasional',
    link: 'https://www.cnnindonesia.com/',
    pubDate: new Date().toISOString(),
    description: 'Transformasi digital di berbagai sektor membuka peluang baru bagi pelaku industri kreatif dan startup lokal untuk berkembang lebih cepat.',
    thumbnail: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80',
    source: 'CNN',
    category: 'terbaru'
  },
  {
    title: 'Pembangunan Infrastruktur Transportasi Publik Terus Dipercepat di Kota Besar',
    link: 'https://www.antaranews.com/',
    pubDate: new Date().toISOString(),
    description: 'Pemerintah bersama pemangku kepentingan memperluas integrasi transportasi massal guna mengurangi kemacetan dan emisi karbon perkotaan.',
    thumbnail: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&q=80',
    source: 'ANTARA',
    category: 'nasional'
  },
  {
    title: 'Tren Gaya Hidup Sehat dan Wisata Edukatif Kian Diminati Masyarakat',
    link: 'https://www.cnnindonesia.com/',
    pubDate: new Date().toISOString(),
    description: 'Aktivitas luar ruang dan destinasi wisata berbasis edukasi menjadi pilihan utama keluarga saat akhir pekan maupun musim liburan.',
    thumbnail: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
    source: 'CNN',
    category: 'gaya-hidup'
  },
  {
    title: 'Pasar Keuangan Global Menguat Seiring Stabilitas Kebijakan Moneter',
    link: 'https://www.cnbcindonesia.com/',
    pubDate: new Date().toISOString(),
    description: 'Pelaku pasar merespons positif rilis data inflasi dan proyeksi pertumbuhan ekonomi regional pada kuartal berjalan.',
    thumbnail: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80',
    source: 'CNBC',
    category: 'ekonomi'
  }
];

function requestPrimary(source, mappedCat, displayCat) {
  return $.ajax({
    url: `${API_PRIMARY}/${source}/${mappedCat}/`,
    method: 'GET',
    dataType: 'json',
    timeout: 7000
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

function requestBackup(source, backupCat, displayCat) {
  const path = backupCat ? `/${backupCat}` : '';
  return $.ajax({
    url: `${API_BACKUP}/${source}-news${path}`,
    method: 'GET',
    dataType: 'json',
    timeout: 7000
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

// Menggunakan jQuery Deferred agar tetap kompatibel dengan .done() dan .fail() di main.js & detail.js
function fetchNews(source = 'cnn', category = 'terbaru') {
  const dfd = $.Deferred();
  const primaryCat = PRIMARY_CATEGORY_MAP[source]?.[category] || 'terbaru';
  const backupCat = BACKUP_CATEGORY_MAP[source]?.[category] ?? '';

  // Lapis 1: API Utama sesuai kategori
  requestPrimary(source, primaryCat, category)
    .done(data => dfd.resolve(data))
    .fail(() => {
      // Lapis 2: API Cadangan sesuai kategori
      requestBackup(source, backupCat, category)
        .done(data => dfd.resolve(data))
        .fail(() => {
          // Lapis 3: Ambil kategori 'terbaru' dari sumber yang sama agar tidak gagal memuat
          requestPrimary(source, 'terbaru', category)
            .done(data => dfd.resolve(data))
            .fail(() => {
              // Lapis 4: Fallback terakhir ke data bawaan agar tampilan tetap rapi
              const safeFallback = FALLBACK_NEWS.map(item => ({
                ...item,
                source: source.toUpperCase(),
                category: category
              }));
              dfd.resolve(safeFallback);
            });
        });
    });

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