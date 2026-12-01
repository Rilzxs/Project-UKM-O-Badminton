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
  item.dataset.materi.split(', ').forEach((nama) => {
    const file = nama.toLowerCase().replaceAll(' ', '-') + '.jpeg';
   isi += '<figure class="teknik"><figcaption>' + nama + '</figcaption><img src="../assets/img/' + file + '" alt="' + nama + '"></figure>';
  });
  info.innerHTML += '<dt>Materi</dt><dd>' + isi + '</dd>';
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
  item.dataset.video.split(',').forEach((alamat) => {
    const video = document.createElement('video');
    video.src = alamat.trim();
    video.controls = true;
    video.style.width = '100%';
    video.style.marginTop = '12px';
    wadahVideo.append(video);
  });
}
    popup.showModal();
  });
});

document.getElementById('btnTutup').addEventListener('click', () => popup.close());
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