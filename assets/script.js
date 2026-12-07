/* JJ Audio landing page — interaksi ringan, tanpa dependency eksternal. */

(() => {
  'use strict';

  /* ------------------------------------------------------------------
     Jika nanti file di-hosting (GitHub Releases / drive / server sendiri),
     isi URL di bawah. Biarkan kosong untuk memakai file lokal di folder
     `downloads/` yang disertakan bersama halaman ini.
     ------------------------------------------------------------------ */
  const HOSTED = {
    zip: '',   // contoh: 'https://example.com/JJAudio-v1.0.2.zip'
    exe: ''    // contoh: 'https://example.com/JJAudio.exe'
  };

  // true = tombol download diarahkan ke aset release Forgejo terbaru.
  // false = pakai file lokal di downloads/ (atau HOSTED di atas).
  const AUTO_LINK_FORGEJO = false;

  // API hanya dipanggil saat halaman disajikan server (http/https).
  const API_AKTIF = /^https?:$/.test(location.protocol);

  if (HOSTED.zip) document.getElementById('downloadZip').href = HOSTED.zip;
  if (HOSTED.exe) document.getElementById('downloadExe').href = HOSTED.exe;

  /* ---------- sumber data Forgejo ----------
     Forgejo tidak mengirim header CORS. Proxy same-origin disediakan nginx
     di /forgejo-api/. Path relatif dipakai supaya tetap benar kalau situs
     dipasang di sub-path (misalnya /jjaudio/), lalu fallback ke root dan
     direct API. Kalau semuanya gagal, link lokal di downloads/ tetap dipakai. */
  const FORGEJO_PATH = 'repos/JongJava.Inc/DigitalMixer';
  const FORGEJO_BASES = [
    new URL('forgejo-api/', document.baseURI).href,
    `${location.origin}/forgejo-api/`,
    'https://git.rhdsv.com/api/v1/'
  ].filter((base, index, list) => /^https?:\/\//.test(base) && list.indexOf(base) === index);

  function forgejoUrls(path) {
    return FORGEJO_BASES.map((base) => base.replace(/\/?$/, '/') + path);
  }

  async function ambilForgejo(path) {
    for (const url of forgejoUrls(path)) {
      try {
        const res = await fetch(url, { cache: 'no-store' });
        if (!res.ok) continue;
        // Server statis bisa membalas index.html (200) untuk path yang tidak
        // ada; jangan dianggap JSON.
        const tipe = res.headers.get('content-type') || '';
        if (tipe && !/json/i.test(tipe)) continue;
        return await res.json();
      } catch (error) {
        /* coba URL berikutnya */
      }
    }
    return null;
  }

  /* ---------- link unduhan otomatis dari release terbaru ----------
     Ambil aset dari release Forgejo terbaru. Cukup upload aset ke release
     baru dengan nama JJAudio-v*.zip dan JJAudio.exe — halaman otomatis
     mengikuti versi terbaru. Kalau API tidak bisa dijangkau (repo private
     atau belum ada release), link lokal di folder downloads/ tetap dipakai. */
  async function pasangLinkRelease() {
    if (!API_AKTIF) return;
    if (!AUTO_LINK_FORGEJO) return;
    if (HOSTED.zip && HOSTED.exe) return;

    const rilis = await ambilForgejo(`${FORGEJO_PATH}/releases/latest`);
    const aset = rilis && Array.isArray(rilis.assets) ? rilis.assets : [];

    if (!HOSTED.zip) {
      const zip = aset.find((a) => /JJAudio-v[^/]*\.zip$/i.test(a.name || '') && a.browser_download_url)
        || aset.find((a) => /\.zip$/i.test(a.name || '') && a.browser_download_url);
      if (zip) document.getElementById('downloadZip').href = zip.browser_download_url;
    }

    if (!HOSTED.exe) {
      const exe = aset.find((a) => /\.exe$/i.test(a.name || '') && a.browser_download_url);
      if (exe) document.getElementById('downloadExe').href = exe.browser_download_url;
    }
  }

  pasangLinkRelease();

  /* ---------- toast ---------- */
  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  /* ---------- menu mobile ---------- */
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');

  function closeMenu() {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Buka menu');
  }

  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Tutup menu' : 'Buka menu');
  });

  links.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && links.classList.contains('open')) {
      closeMenu();
      toggle.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (!links.contains(event.target) && !toggle.contains(event.target)) closeMenu();
  });

  /* ---------- salin SHA-256 ---------- */
  const copyButton = document.getElementById('copyHash');
  copyButton.addEventListener('click', async () => {
    const value = document.getElementById('shaValue').textContent.trim();

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const helper = document.createElement('textarea');
        helper.value = value;
        helper.setAttribute('readonly', '');
        helper.style.cssText = 'position:fixed;top:-9999px;opacity:0';
        document.body.appendChild(helper);
        helper.select();
        if (!document.execCommand('copy')) throw new Error('copy ditolak');
        helper.remove();
      }
      showToast('SHA-256 berhasil disalin ke clipboard.');
    } catch (error) {
      showToast('Gagal menyalin. Silakan pilih teks hash secara manual.');
    }
  });

  /* ---------- statistik unduhan GLOBAL ----------
     Sumber utama: Hit Counter RHDSV (publik, CORS allowlist).
       GET /count/api/v1/get?key=jjaudio  -> {"count":N,"key":"jjaudio"}
       GET /count/api/v1/hit?key=jjaudio  -> tambah 1, balas count baru
     Increment lewat GET karena POST /hit dengan body JSON masih dibalas
     401 oleh gateway. Fallback: download_count aset release Forgejo lewat
     proxy /forgejo-api/. localStorage hanya cache tampilan. */
  const COUNT_BASE = 'https://api.rhdsv.com/count/api/v1';
  const COUNT_KEY = 'jjaudio';
  const COUNT_GET = `${COUNT_BASE}/get?key=${encodeURIComponent(COUNT_KEY)}`;
  const COUNT_HIT = `${COUNT_BASE}/hit?key=${encodeURIComponent(COUNT_KEY)}`;
  const CACHE_KEY = 'jjaudio-download-count-cache';
  const countEl = document.getElementById('downloadCount');
  let cachedCount = bacaCache();
  let refreshTimer;
  renderCount(cachedCount);

  function renderCount(value) {
    countEl.textContent = Number(value).toLocaleString('id-ID');
  }

  function bacaCache() {
    try {
      const value = Number(localStorage.getItem(CACHE_KEY));
      return Number.isFinite(value) && value >= 0 ? value : 0;
    } catch (error) {
      return 0;
    }
  }

  function simpanCache(value) {
    cachedCount = Number(value);
    try { localStorage.setItem(CACHE_KEY, String(cachedCount)); } catch (error) { /* abaikan */ }
    renderCount(cachedCount);
  }

  // Terima angka polos, teks angka, atau JSON dengan field count/value/total.
  function bacaAngka(data) {
    if (typeof data === 'number') return data;
    if (typeof data === 'string') {
      const angka = Number(data.trim());
      return Number.isFinite(angka) ? angka : NaN;
    }
    if (data && typeof data === 'object') {
      for (const field of ['count', 'value', 'total', 'hits']) {
        if (data[field] !== undefined) return bacaAngka(data[field]);
      }
      if (data.data !== undefined) return bacaAngka(data.data);
    }
    return NaN;
  }

  async function jumlahDariApi(url) {
    try {
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) return NaN;
      const tipe = res.headers.get('content-type') || '';
      if (tipe && !/json/i.test(tipe)) return NaN;
      return bacaAngka(await res.json());
    } catch (error) {
      return NaN;
    }
  }

  // Jumlahkan download_count dari satu release atau daftar release.
  function jumlahAset(data) {
    const daftar = Array.isArray(data) ? data : [data];
    let total = 0;
    let ada = false;
    for (const rilis of daftar) {
      if (!rilis || !Array.isArray(rilis.assets)) continue;
      for (const aset of rilis.assets) {
        total += Number(aset.download_count) || 0;
        ada = true;
      }
    }
    return ada ? total : NaN;
  }

  async function jumlahDariForgejo() {
    // Semua release supaya angka tidak turun saat rilis baru dibuat.
    const daftar = await ambilForgejo(`${FORGEJO_PATH}/releases?limit=50`);
    if (daftar) {
      const total = jumlahAset(daftar);
      if (Number.isFinite(total)) return total;
    }
    const terbaru = await ambilForgejo(`${FORGEJO_PATH}/releases/latest`);
    if (terbaru) return jumlahAset(terbaru);
    return NaN;
  }

  async function muatJumlah() {
    if (!API_AKTIF) return;
    let value = await jumlahDariApi(COUNT_GET);
    if (!Number.isFinite(value) || value < 0) value = await jumlahDariForgejo();
    if (Number.isFinite(value) && value >= 0) simpanCache(value);
  }

  async function catatUnduhan() {
    if (!API_AKTIF) return;
    // Tampilkan perkiraan dulu agar respons terasa instan.
    simpanCache(cachedCount + 1);
    const value = await jumlahDariApi(COUNT_HIT);
    if (Number.isFinite(value) && value >= 0) {
      simpanCache(value);
      return;
    }
    // API gagal: sinkron ulang dari download_count Forgejo setelah browser
    // sempat memicu unduhan.
    clearTimeout(refreshTimer);
    refreshTimer = setTimeout(muatJumlah, 3000);
  }

  muatJumlah();

  ['downloadZip', 'downloadExe'].forEach((id) => {
    const link = document.getElementById(id);
    link.addEventListener('click', () => catatUnduhan());
    // "Save link as..." lewat klik kanan tidak memicu click event.
    link.addEventListener('contextmenu', () => catatUnduhan());
  });
})();
