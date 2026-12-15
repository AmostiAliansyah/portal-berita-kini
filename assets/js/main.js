$(document).ready(function () {
  let currentSource = $('#sourceSelect').val() || 'cnn';
  let currentCategory = 'terbaru';
  let allNews = [];
  let filteredNews = [];
  let currentPage = 1;
  const itemsPerPage = 8;

  // 1. Efek Navbar berubah jadi biru saat di-scroll
  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 50) {
      $('#mainNavbar').addClass('scrolled');
    } else {
      $('#mainNavbar').removeClass('scrolled');
    }
  });

  // 2. Load data berita dari API
  function loadNews() {
    $('#popularNews').html('<div class="col-12 text-center py-4 text-muted">Memuat berita terpopuler...</div>');
    $('#recommendedNews').html('<div class="col-12 text-center py-4 text-muted">Memuat rekomendasi berita...</div>');

    fetchNews(currentSource, currentCategory)
      .done(function (newsList) {
        allNews = newsList;
        filteredNews = newsList;
        currentPage = 1;

        if (allNews.length === 0) {
          $('#recommendedNews').html('<div class="col-12 text-center py-4 text-muted">Berita tidak ditemukan.</div>');
          return;
        }

        renderHero(allNews[0]);
        renderPopular(allNews.slice(1, 4));
        renderRecommended();
      })
      .fail(function () {
        $('#recommendedNews').html(
          '<div class="col-12 text-center py-4 text-danger">Gagal memuat berita dari server. Coba ganti sumber berita atau refresh halaman.</div>'
        );
      });
  }

  // 3. Render Hero / Headline
  function renderHero(item) {
    $('#heroTitle').text(item.title);
    $('#heroDesc').text(item.description);
    $('#heroDate').text(formatDate(item.pubDate));
    $('#heroImg').attr('src', item.thumbnail);
    $('#heroLink').off('click').on('click', function (e) {
      e.preventDefault();
      openDetail(item);
    });
  }

  // 4. Render Berita Terpopuler (3 Card)
  function renderPopular(items) {
    let html = '';
    items.forEach((item, index) => {
      html += `
        <div class="col-md-4">
          <div class="d-flex gap-3 align-items-start news-card p-2 rounded-3" data-index="${index + 1}">
            <div class="position-relative flex-shrink-0">
              <span class="badge bg-dark rounded-circle position-absolute top-0 start-0 translate-middle">${index + 1}</span>
              <img src="${item.thumbnail}" class="rounded-3" style="width: 110px; height: 85px; object-fit: cover;" alt="News">
            </div>
            <div>
              <h6 class="fw-semibold small mb-1" style="display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;">
                ${item.title}
              </h6>
              <small class="text-primary fw-semibold" style="font-size: 0.75rem;">${item.source}</small>
              <small class="text-muted ms-1" style="font-size: 0.75rem;">• ${formatDate(item.pubDate)}</small>
            </div>
          </div>
        </div>
      `;
    });
    $('#popularNews').html(html);

    $('#popularNews .news-card').on('click', function () {
      const idx = $(this).data('index');
      openDetail(allNews[idx]);
    });
  }

  // 5. Render Rekomendasi (Grid 4 Kolom + Pagination)
  function renderRecommended() {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageItems = filteredNews.slice(start, end);

    if (pageItems.length === 0) {
      $('#recommendedNews').html('<div class="col-12 text-center py-4 text-muted">Tidak ada berita yang cocok dengan pencarianmu.</div>');
      $('#paginationInfo').text('Menampilkan 0 hasil');
      $('#paginationControls').empty();
      return;
    }

    let html = '';
    pageItems.forEach((item, i) => {
      html += `
        <div class="col-sm-6 col-lg-3">
          <div class="card border-0 h-100 news-card" data-idx="${start + i}">
            <img src="${item.thumbnail}" class="card-img-top rounded-3" alt="News">
            <div class="card-body px-0 pt-3">
              <h6 class="card-title fw-semibold small mb-2" style="display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;">
                ${item.title}
              </h6>
              <div class="d-flex align-items-center gap-2 small">
                <span class="text-primary fw-semibold" style="font-size: 0.75rem;">${item.source}</span>
                <span class="text-muted" style="font-size: 0.75rem;">• ${formatDate(item.pubDate)}</span>
              </div>
            </div>
          </div>
        </div>
      `;
    });

    $('#recommendedNews').html(html);
    $('#recommendedNews .news-card').on('click', function () {
      const idx = $(this).data('idx');
      openDetail(filteredNews[idx]);
    });

    renderPagination();
  }

  // 6. Render Pagination
  function renderPagination() {
    const totalItems = filteredNews.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const start = (currentPage - 1) * itemsPerPage + 1;
    const end = Math.min(currentPage * itemsPerPage, totalItems);

    $('#paginationInfo').text(`Showing ${start} to ${end} of ${totalItems} results`);

    let html = `
      <li class="page-item ${currentPage === 1 ? 'disabled' : ''}">
        <a class="page-link" href="#" data-page="${currentPage - 1}">Previous</a>
      </li>
    `;

    for (let i = 1; i <= Math.min(totalPages, 5); i++) {
      html += `
        <li class="page-item ${i === currentPage ? 'active' : ''}">
          <a class="page-link" href="#" data-page="${i}">${i}</a>
        </li>
      `;
    }

    html += `
      <li class="page-item ${currentPage === totalPages ? 'disabled' : ''}">
        <a class="page-link" href="#" data-page="${currentPage + 1}">Next</a>
      </li>
    `;

    $('#paginationControls').html(html);
    $('#paginationControls .page-link').on('click', function (e) {
      e.preventDefault();
      const targetPage = parseInt($(this).data('page'));
      if (targetPage >= 1 && targetPage <= totalPages) {
        currentPage = targetPage;
        renderRecommended();
      }
    });
  }

  // 7. Buka Halaman Detail
  function openDetail(item) {
    localStorage.setItem('selectedNews', JSON.stringify(item));
    localStorage.setItem('relatedNews', JSON.stringify(allNews.slice(0, 6)));
    window.location.href = 'detail.html';
  }

  // Event: Klik Kategori Navbar
  $('#categoryNav .nav-link').on('click', function (e) {
    e.preventDefault();
    $('#categoryNav .nav-link').removeClass('active');
    $(this).addClass('active');
    currentCategory = $(this).data('category');
    $('#searchInput').val('');
    loadNews();
  });

  // Event: Ganti Sumber Berita
  $('#sourceSelect').on('change', function () {
    currentSource = $(this).val();
    $('#searchInput').val('');
    loadNews();
  });

  // Event: Search Berita
  $('#searchInput').on('input', function () {
    const keyword = $(this).val().toLowerCase().trim();
    filteredNews = allNews.filter(item =>
      item.title.toLowerCase().includes(keyword) ||
      item.description.toLowerCase().includes(keyword)
    );
    currentPage = 1;
    renderRecommended();
  });

  // Jalankan saat halaman pertama kali dibuka
  loadNews();
});