/* =====================================================
   MufradatGo - script.js
   JavaScript murni (tanpa library). Berisi 4 fitur:
   1. Hamburger menu (mobile)
   2. Smooth scroll saat menu diklik
   3. Animasi muncul saat di-scroll
   4. Penanganan gambar yang gagal dimuat
   ===================================================== */

// Tandai bahwa JavaScript aktif (dipakai CSS untuk animasi .reveal)
document.documentElement.classList.add('js-aktif');


/* ---------- 1. HAMBURGER MENU ---------- */
const tombolMenu = document.querySelector('.tombol-menu');
const menuNav = document.querySelector('.menu-nav');

function tutupMenu() {
  if (!tombolMenu || !menuNav) return;
  menuNav.classList.remove('terbuka');
  tombolMenu.classList.remove('terbuka');
  tombolMenu.setAttribute('aria-expanded', 'false');
}

if (tombolMenu && menuNav) {
  // Klik tombol: buka / tutup menu
  tombolMenu.addEventListener('click', function () {
    const terbuka = menuNav.classList.toggle('terbuka');
    tombolMenu.classList.toggle('terbuka', terbuka);
    tombolMenu.setAttribute('aria-expanded', terbuka);
  });
}


/* ---------- 2. SMOOTH SCROLL ----------
   Semua link yang diawali "#" (misalnya #fitur) akan bergulir halus. */
const linkAnchor = document.querySelectorAll('a[href^="#"]');

linkAnchor.forEach(function (link) {
  link.addEventListener('click', function (event) {
    const idTujuan = link.getAttribute('href');
    const tujuan = document.querySelector(idTujuan);

    if (tujuan) {
      event.preventDefault();                          // batalkan lompatan langsung
      tujuan.scrollIntoView({ behavior: 'smooth' });   // gulir halus
      tutupMenu();                                     // tutup menu mobile
    }
  });
});


/* ---------- 3. ANIMASI SAAT SCROLL ----------
   Elemen berkelas "reveal" diberi kelas "tampil" ketika terlihat di layar. */
const elemenReveal = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const pengamat = new IntersectionObserver(function (daftar) {
    daftar.forEach(function (item) {
      if (item.isIntersecting) {
        item.target.classList.add('tampil');
        pengamat.unobserve(item.target);   // animasi cukup sekali
      }
    });
  }, { threshold: 0.15 });

  elemenReveal.forEach(function (el) { pengamat.observe(el); });
} else {
  // Browser lama: langsung tampilkan semua
  elemenReveal.forEach(function (el) { el.classList.add('tampil'); });
}


/* ---------- 4. GAMBAR GAGAL DIMUAT ----------
   Jika gambar tidak bisa dimuat, ganti dengan kotak abu-abu bertuliskan teks. */
function tampilkanFallback(gambar) {
  const pengganti = document.createElement('div');
  pengganti.className = 'gambar-gagal';
  pengganti.textContent = 'Gambar belum ditambahkan';
  pengganti.setAttribute('role', 'img');
  pengganti.setAttribute('aria-label', gambar.alt || 'Gambar belum ditambahkan');
  gambar.replaceWith(pengganti);
}

document.querySelectorAll('img').forEach(function (gambar) {
  // Kasus 1: gambar gagal setelah halaman dimuat
  gambar.addEventListener('error', function () { tampilkanFallback(gambar); });

  // Kasus 2: gambar sudah gagal sebelum script ini berjalan
  if (gambar.complete && gambar.naturalWidth === 0) {
    tampilkanFallback(gambar);
  }
});