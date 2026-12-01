  (function () {
    var box = document.getElementById('lightbox');
    var big = document.getElementById('lightbox-img');

    function buka(el) {
      big.src = el.getAttribute('data-foto');
      big.alt = el.getAttribute('data-alt') || '';
      box.showModal();
    }

    document.querySelectorAll('.pengurus[data-foto]').forEach(function (el) {
      el.addEventListener('click', function () { buka(el); });
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); buka(el); }
      });
    });

    box.addEventListener('click', function () { box.close(); });
  })();