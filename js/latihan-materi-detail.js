const popup = document.getElementById('popup');

document.querySelectorAll('#daftar .info-item').forEach((item) => {
  item.style.cursor = 'pointer';

  item.addEventListener('click', () => {
    document.getElementById('popupJudul').textContent = item.querySelector('.info-item__title').textContent;
    document.getElementById('popupTanggal').textContent = item.querySelector('.info-item__sub').textContent;
    document.getElementById('popupDetail').textContent = item.dataset.detail || '';

    const info = document.getElementById('popupInfo');
    info.innerHTML = '';
    if (item.dataset.jadwal) info.innerHTML += '<dt>Jadwal</dt><dd>' + item.dataset.jadwal + '</dd>';
    if (item.dataset.waktu) info.innerHTML += '<dt>Waktu</dt><dd>' + item.dataset.waktu + '</dd>';
    if (item.dataset.lokasi) info.innerHTML += '<dt>Lokasi</dt><dd>' + item.dataset.lokasi + '</dd>';
    if (item.dataset.materi) {
      let isi = '';
      item.dataset.materi.split(';').forEach((baris) => {
        if (!baris.trim()) return;
        const [namaRaw, ketRaw] = baris.split('|');
        const nama = namaRaw.trim();
        const keterangan = ketRaw ? ketRaw.trim() : '';
        const file = nama.toLowerCase().replaceAll(' ', '-') + '.jpeg';

        isi += `
          <figure class="teknik">
            <figcaption>${nama}</figcaption>
            <img src="../assets/img/${file}" alt="${nama}">
            ${keterangan ? `<p class="teknik__desc">${keterangan}</p>` : ''}
          </figure>
        `;
      });
      info.innerHTML += '<dt class="dt--full">Materi Teknik Pukulan</dt><dd class="dd--full">' + isi + '</dd>';
    }
if (item.dataset.latihan) {
  item.dataset.latihan.split(';').forEach((baris) => {
    const [nama, keterangan] = baris.split(':');
    info.innerHTML += '<dt>' + nama.trim() + '</dt><dd>' + keterangan.trim() + '</dd>';
  });
}
const wadahVideo = document.getElementById('popupVideo');
wadahVideo.innerHTML = '';
if (item.dataset.video) {
  item.dataset.video.split(';').forEach((baris) => {
    if (!baris.trim()) return;
    const [srcRaw, judulRaw, ketRaw] = baris.split('|');
    const src = srcRaw.trim();
    const judul = judulRaw ? judulRaw.trim() : '';
    const keterangan = ketRaw ? ketRaw.trim() : '';

    const card = document.createElement('div');
    card.className = 'video-card';
    card.innerHTML = `
      ${judul ? `<h4 class="video-card__title">${judul}</h4>` : ''}
      <video src="${src}" controls preload="metadata"></video>
      ${keterangan ? `<p class="video-card__desc">${keterangan}</p>` : ''}
    `;
    wadahVideo.append(card);
  });

  const semuaVideo = wadahVideo.querySelectorAll('video');
  semuaVideo.forEach((vid) => {
    vid.addEventListener('play', () => {
      semuaVideo.forEach((other) => {
        if (other !== vid) other.pause();
      });
    });
  });
}
popup.showModal();
    document.getElementById('popupJudul').focus({ preventScroll: true });
    popup.scrollTop = 0;
    popup.querySelector('.popup__box').scrollTop = 0;
  });
});

document.getElementById('btnTutup').addEventListener('click', () => popup.close());

// tutup saat klik area gelap di luar kotak putih pop-up
popup.addEventListener('click', (e) => {
  if (e.target === popup) popup.close();
});

const zoom = document.getElementById('zoom');
const zoomGambar = document.getElementById('zoomGambar');

// klik foto teknik -> perbesar
document.getElementById('popupInfo').addEventListener('click', (e) => {
  if (e.target.matches('.teknik img')) {
    zoomGambar.src = e.target.src;
    zoomGambar.alt = e.target.alt;
    zoom.showModal();
  }
});

// klik lagi -> kecilkan
zoom.addEventListener('click', () => zoom.close());
popup.addEventListener('close', () => {
  document.querySelectorAll('#popupVideo video').forEach((video) => video.pause());
});