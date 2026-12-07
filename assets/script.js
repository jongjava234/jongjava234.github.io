/* JJ Audio landing page — interaksi ringan, tanpa dependency eksternal. */

(() => {
  'use strict';

  /* ==================================================================
     KONFIGURASI GITHUB RELEASES
     ------------------------------------------------------------------
     Ubah GITHUB_USER / GITHUB_REPO ke repository yang dipakai.
     Upload file JJAudio.exe, JJAudio-*.zip, dan JJAudio-*-setup.exe
     ke halaman "Releases" repository tersebut.

     RELEASE_TAG: kosongkan ('') untuk memakai release terbaru, atau isi
     tag tertentu, mis. 'v1.3.7'.
     ================================================================== */
  const GITHUB_USER = 'jongjava234';
  const GITHUB_REPO = 'jongjava234.github.io';
  const RELEASE_TAG = ''; // '' = release terbaru

  const API_URL = RELEASE_TAG
    ? `https://api.github.com/repos/${GITHUB_USER}/${GITHUB_REPO}/releases/tags/${encodeURIComponent(RELEASE_TAG)}`
    : `https://api.github.com/repos/${GITHUB_USER}/${GITHUB_REPO}/releases/latest`;

  // true = tampilkan file lokal di downloads/ sebagai cadangan bila release
  // belum ada. false = tombol download disembunyikan sampai release tersedia.
  const PAKAI_FILE_LOKAL_SEBAGAI_CADANGAN = true;

  // API hanya dipanggil saat halaman disajikan server (http/https).
  const API_AKTIF = /^https?:$/.test(location.protocol);

  const $ = (id) => document.getElementById(id);

  /* ---------- elemen ---------- */
  const toast = $('toast');
  let toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  /* ---------- menu mobile ---------- */
  const toggle = $('navToggle');
  const links = $('navLinks');

  function closeMenu() {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Buka menu');
  }

  if (toggle && links) {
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
  }

  /* ---------- salin SHA-256 ---------- */
  const copyButton = $('copyHash');
  if (copyButton) {
    copyButton.addEventListener('click', async () => {
      const value = $('shaValue').textContent.trim();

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
  }

  /* ==================================================================
     STATISTIK UNDUHAN
     Sumber: GitHub Releases API (download_count per aset).
     Angka bertambah setiap kali file diunduh lewat GitHub.
     ================================================================== */
  const CACHE_KEY = 'jjaudio-github-release-cache';
  const CACHE_TTL_MS = 5 * 60 * 1000; // segarkan maksimal tiap 5 menit
  const countEl = $('downloadCount');

  let cached = bacaCache();
  renderCount(cached.count);

  function renderCount(value) {
    if (!countEl) return;
    const n = Number(value);
    countEl.textContent = Number.isFinite(n) && n >= 0 ? n.toLocaleString('id-ID') : '—';
  }

  function bacaCache() {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return { count: null, time: 0 };
      const data = JSON.parse(raw);
      return {
        count: Number.isFinite(Number(data.count)) ? Number(data.count) : null,
        time: Number(data.time) || 0
      };
    } catch (error) {
      return { count: null, time: 0 };
    }
  }

  function simpanCache(count) {
    cached = { count: Number(count), time: Date.now() };
    renderCount(cached.count);
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(cached)); } catch (error) { /* abaikan */ }
  }

  async function ambilRilis() {
    try {
      const res = await fetch(API_URL, {
        cache: 'no-store',
        headers: { Accept: 'application/vnd.github+json' }
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (error) {
      return null;
    }
  }

  // Cari aset berdasarkan pola nama file.
  function cariAset(assets, pola) {
    return assets.find((a) => a && a.browser_download_url && pola.test(a.name || a.browser_download_url));
  }

  function pasangLink(el, url) {
    if (!el || !url) return;
    el.href = url;
    el.target = '_blank';
    el.rel = 'noopener';
  }

  function sembunyikan(el) {
    if (!el) return;
    el.style.display = 'none';
  }

  const zipEl = $('downloadZip');
  const exeEl = $('downloadExe');
  const setupEl = $('downloadSetup');

  // Hitungan download dari seluruh aset release (exe + zip + setup).
  function totalDariRilis(rilis) {
    const assets = rilis && Array.isArray(rilis.assets) ? rilis.assets : [];
    let total = 0;
    let ada = false;
    for (const a of assets) {
      const n = Number(a.download_count);
      if (Number.isFinite(n)) {
        total += n;
        ada = true;
      }
    }
    return ada ? total : null;
  }

  async function muatRilis() {
    if (!API_AKTIF) return;

    // Tampilkan cache dulu (instan), lalu ambil data terbaru.
    const rilis = await ambilRilis();

    if (!rilis) {
      // Release belum ada / API gagal.
      if (!cached.count && countEl) countEl.textContent = '—';
      if (!PAKAI_FILE_LOKAL_SEBAGAI_CADANGAN) {
        sembunyikan(zipEl);
        sembunyikan(exeEl);
        sembunyikan(setupEl);
      }
      return;
    }

    const assets = Array.isArray(rilis.assets) ? rilis.assets : [];

    const zip = cariAset(assets, /\.zip$/i);
    const exe = cariAset(assets, /\.exe$/i);
    const setup = cariAset(assets, /setup.*\.exe$/i) || cariAset(assets, /install.*\.exe$/i);

    if (zip) pasangLink(zipEl, zip.browser_download_url);
    if (exe) pasangLink(exeEl, exe.browser_download_url);
    if (setup) pasangLink(setupEl, setup.browser_download_url);
    else sembunyikan(setupEl); // belum ada setup.exe di release

    const total = totalDariRilis(rilis);
    if (Number.isFinite(total)) simpanCache(total);
  }

  // Muat saat halaman dibuka, lalu segarkan berkala.
  muatRilis();
  setInterval(() => {
    if (Date.now() - cached.time > CACHE_TTL_MS) muatRilis();
  }, CACHE_TTL_MS);

  /* Setelah pengguna klik tombol download, GitHub akan mencatat unduhan.
     Segarkan angka beberapa detik kemudian agar terasa langsung. */
  [zipEl, exeEl, setupEl].forEach((el) => {
    if (!el) return;
    el.addEventListener('click', () => {
      setTimeout(() => muatRilis(), 4000);
    });
  });
})();
