$(document).ready(function () {
  // Efek Navbar berubah jadi biru saat di-scroll
  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 50) {
      $('#mainNavbar').addClass('scrolled');
    } else {
      $('#mainNavbar').removeClass('scrolled');
    }
  });

  // Ambil data berita yang diklik dari localStorage
  const selectedNews = JSON.parse(localStorage.getItem('selectedNews'));
  const relatedList = JSON.parse(localStorage.getItem('relatedNews')) || [];

  if (!selectedNews) {
    window.location.href = 'index.html';
    return;
  }

  // Render Detail Berita
  document.title = `${selectedNews.title} - Berita Kini`;
  $('#breadcrumbCategory').text(selectedNews.category || 'Berita');
  $('#detailTitle').text(selectedNews.title);
  $('#detailSource').text(selectedNews.source);
  $('#detailDate').text(formatDate(selectedNews.pubDate));
  $('#detailImg').attr('src', selectedNews.thumbnail);
  $('#detailCaption').text(`Sumber: ${selectedNews.source} — ${selectedNews.title}`);
  $('#detailContent').html(`
    <p>${selectedNews.description}</p>
    <p>Berita ini dipublikasikan oleh <strong>${selectedNews.source}</strong> pada ${formatDate(selectedNews.pubDate)}. Untuk informasi lebih lengkap, kutipan narasumber, dan pembaruan terkini mengenai topik ini, kamu dapat mengunjungi tautan resmi artikel di bawah ini.</p>
  `);
  $('#originalLink').attr('href', selectedNews.link);

  // Render Sidebar Berita Terpopuler (3 item)
  let popularHtml = '';
  relatedList.slice(0, 3).forEach((item, index) => {
    popularHtml += `
      <div class="d-flex gap-3 align-items-start news-card p-2 rounded-3" data-idx="${index}">
        <div class="position-relative flex-shrink-0">
          <span class="badge bg-dark rounded-circle position-absolute top-0 start-0 translate-middle">${index + 1}</span>
          <img src="${item.thumbnail}" class="rounded-3" style="width: 95px; height: 75px; object-fit: cover;" alt="News">
        </div>
        <div>
          <h6 class="fw-semibold small mb-1" style="display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;">
            ${item.title}
          </h6>
          <small class="text-primary fw-semibold" style="font-size: 0.72rem;">${item.source}</small>
          <small class="text-muted ms-1" style="font-size: 0.72rem;">• ${formatDate(item.pubDate)}</small>
        </div>
      </div>
    `;
  });
  $('#sidebarPopular').html(popularHtml);

  // Render Berita Terkait (3 card di bawah)
  let relatedHtml = '';
  relatedList.slice(3, 6).forEach((item, index) => {
    relatedHtml += `
      <div class="col-md-4">
        <div class="card border-0 h-100 news-card" data-idx="${index + 3}">
          <img src="${item.thumbnail}" class="card-img-top rounded-3" style="height: 130px; object-fit: cover;" alt="News">
          <div class="card-body px-0 pt-2">
            <h6 class="card-title fw-semibold small mb-1" style="display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;">
              ${item.title}
            </h6>
            <small class="text-primary fw-semibold" style="font-size: 0.72rem;">${item.source}</small>
            <small class="text-muted ms-1" style="font-size: 0.72rem;">• ${formatDate(item.pubDate)}</small>
          </div>
        </div>
      </div>
    `;
  });
  $('#relatedNews').html(relatedHtml);

  // Klik berita di Sidebar atau Berita Terkait
  $('#sidebarPopular .news-card, #relatedNews .news-card').on('click', function () {
    const idx = $(this).data('idx');
    localStorage.setItem('selectedNews', JSON.stringify(relatedList[idx]));
    window.location.reload();
  });

  // === FITUR KOMENTAR (localStorage) ===
  const commentKey = `comments_${selectedNews.link}`;

  function loadComments() {
    const comments = JSON.parse(localStorage.getItem(commentKey)) || [
      {
        name: 'UJANG YUSMEIDI S.P., M.Agr.',
        date: '13 Desember 2026',
        text: 'Informasi yang sangat bermanfaat, semoga selalu update berita-berita terpercaya.'
      }
    ];

    let html = '';
    comments.forEach(c => {
      html += `
        <div class="d-flex gap-3 border-bottom pb-3">
          <div class="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center flex-shrink-0 fw-bold" style="width: 40px; height: 40px;">
            ${c.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <div class="d-flex align-items-center gap-2 mb-1">
              <strong class="small">${c.name}</strong>
              <small class="text-muted" style="font-size: 0.75rem;">• ${c.date}</small>
            </div>
            <p class="small text-secondary mb-0">${c.text}</p>
          </div>
        </div>
      `;
    });
    $('#commentList').html(html);
  }

  // Hitung karakter textarea
  $('#commentText').on('input', function () {
    $('#charCount').text($(this).val().length);
  });

  // Submit komentar baru
  $('#commentForm').on('submit', function (e) {
    e.preventDefault();
    const name = $('#commentName').val().trim();
    const text = $('#commentText').val().trim();
    if (!name || !text) return;

    const comments = JSON.parse(localStorage.getItem(commentKey)) || [];
    comments.unshift({
      name: name,
      date: formatDate(new Date().toISOString()),
      text: text
    });

    localStorage.setItem(commentKey, JSON.stringify(comments));
    $('#commentName').val('');
    $('#commentText').val('');
    $('#charCount').text('0');
    loadComments();
  });

  loadComments();
}); 