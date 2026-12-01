document.addEventListener('DOMContentLoaded', () => {
  const burgerenter = document.querySelector('a.site-nav__burger');
  if (burgerenter) {
    const halamanSekarang = window.location.pathname.split('/').pop() || 'beranda.html';
    burgerenter.href = `dashboard.html?from=${encodeURIComponent(halamanSekarang)}`;
    burgerenter.addEventListener('click', () => {
      sessionStorage.setItem('pageterbaru', halamanSekarang);
    });
  }

  const params = new URLSearchParams(window.location.search);
  const dariUrl = params.get('from');
  if (dariUrl) {
    sessionStorage.setItem('pageterbaru', dariUrl);
  }

  const tujuan = dariUrl || sessionStorage.getItem('pageterbaru');

  if (tujuan) {
    document.querySelectorAll('.sidebar__link[href], .feature-card[href]').forEach((link) => {
      const hrefAsli = link.getAttribute('href');
      if (hrefAsli && !hrefAsli.includes('?')) {
        link.setAttribute('href', `${hrefAsli}?from=${encodeURIComponent(tujuan)}`);
      }
    });
  }

  const burgerback = document.querySelector('[data-back-publik], [data-kembali-publik]');
  if (burgerback) {
    burgerback.addEventListener('click', () => {
      window.location.href = tujuan || 'beranda.html';
    });
  }
});