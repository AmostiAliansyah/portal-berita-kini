const API_PRIMARY = 'https://api-berita-indonesia-iota.vercel.app';
const API_BACKUP = 'https://berita-indo-api-next.vercel.app/api';

// Mapping kategori agar cocok dengan endpoint masing-masing sumber
const CATEGORY_MAP = {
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

function fetchNews(source = 'cnn', category = 'terbaru') {
  const mappedCategory = (CATEGORY_MAP[source] && CATEGORY_MAP[source][category]) || 'terbaru';
  const primaryUrl = `${API_PRIMARY}/${source}/${mappedCategory}/`;

  return $.ajax({
    url: primaryUrl,
    method: 'GET',
    dataType: 'json',
    timeout: 8000
  }).then(function (res) {
    const posts = res?.data?.posts || [];
    return posts.map(item => ({
      title: item.title || 'Tanpa Judul',
      link: item.link || '#',
      pubDate: item.pubDate || '',
      description: item.description || 'Tidak ada ringkasan berita.',
      thumbnail: item.thumbnail || 'https://placehold.co/600x400?text=Berita+Kini',
      source: source.toUpperCase(),
      category: category
    }));
  }).catch(function () {
    // Fallback ke API kedua jika API utama gagal
    const backupCategory = mappedCategory === 'terbaru' ? '' : `/${mappedCategory}`;
    const backupUrl = `${API_BACKUP}/${source}-news${backupCategory}`;

    return $.ajax({
      url: backupUrl,
      method: 'GET',
      dataType: 'json',
      timeout: 8000
    }).then(function (res) {
      const posts = res?.data || [];
      return posts.map(item => ({
        title: item.title || 'Tanpa Judul',
        link: item.link || '#',
        pubDate: item.isoDate || '',
        description: item.contentSnippet || 'Tidak ada ringkasan berita.',
        thumbnail: item.image?.large || item.image?.small || 'https://placehold.co/600x400?text=Berita+Kini',
        source: source.toUpperCase(),
        category: category
      }));
    });
  });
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