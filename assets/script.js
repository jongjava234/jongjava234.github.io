/* JJ Audio landing page — interaksi ringan, tanpa dependency eksternal. */

(() => {
  'use strict';

  /* ==================================================================
     KONFIGURASI
     ------------------------------------------------------------------
     GITHUB_USER / GITHUB_REPO: repository tempat file dan Release berada.
     RELEASE_TAG: '' = selalu pakai release terbaru.
     ================================================================== */
  const GITHUB_USER = 'jongjava234';
  const GITHUB_REPO = 'jongjava234.github.io';
  const RELEASE_TAG = '';

  const API_URL = RELEASE_TAG
    ? `https://api.github.com/repos/${GITHUB_USER}/${GITHUB_REPO}/releases/tags/${encodeURIComponent(RELEASE_TAG)}`
    : `https://api.github.com/repos/${GITHUB_USER}/${GITHUB_REPO}/releases/latest`;

  // Penghitung klik download (gratis, tanpa akun).
  // Angka bertambah SETIAP kali tombol download diklik di website.
  const COUNTER_NAMESPACE = 'jongjava234.github.io';
  const COUNTER_KEY = 'jjaudio-downloads';
  const COUNTER_BASE = 'https://abacus.jasoncameron.dev';

  // API hanya dipanggil saat halaman disajikan server (http/https).
  const API_AKTIF = /^https?:$/.test(location.protocol);

  const $ = (id) => document.getElementById(id);

  /* ---------- toast ---------- */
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
     ELEMEN DOWNLOAD
     ================================================================== */
  const zipEl = $('downloadZip');
  const exeEl = $('downloadExe');
  const setupEl = $('downloadSetup');
  const countEl = $('downloadCount');
  let angkaTerakhir = null;

  function renderCount(value) {
    if (!countEl) return;
    const n = Number(value);
    if (Number.isFinite(n) && n >= 0) {
      angkaTerakhir = n;
      countEl.textContent = n.toLocaleString('id-ID');
    } else {
      countEl.textContent = '—';
    }
  }

  renderCount(0);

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

  function cariAset(assets, pola) {
    return assets.find((a) => a && a.browser_download_url && pola.test(a.name || a.browser_download_url));
  }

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

  /* ==================================================================
     GITHUB RELEASES: arahkan tombol ke file Release
     ================================================================== */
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

  async function muatRilis() {
    if (!API_AKTIF) return;

    const rilis = await ambilRilis();
    if (!rilis) return; // tombol tetap memakai file lokal di downloads/

    const assets = Array.isArray(rilis.assets) ? rilis.assets : [];
    const zip = cariAset(assets, /\.zip$/i);
    const exe = cariAset(assets, /^JJAudio\.exe$/i) || cariAset(assets, /\.exe$/i);
    const setup = cariAset(assets, /setup.*\.exe$/i) || cariAset(assets, /install.*\.exe$/i);

    if (zip) pasangLink(zipEl, zip.browser_download_url);
    if (exe) pasangLink(exeEl, exe.browser_download_url);
    if (setup) pasangLink(setupEl, setup.browser_download_url);
    else sembunyikan(setupEl);

    return rilis;
  }

  /* ==================================================================
     PENGHITUNG KLIK DOWNLOAD
     Setiap klik tombol download (ZIP / EXE / Setup) menambah angka.
     ================================================================== */
  async function bacaJumlah() {
    if (!API_AKTIF) return null;
    try {
      const res = await fetch(`${COUNTER_BASE}/get/${COUNTER_NAMESPACE}/${COUNTER_KEY}`, { cache: 'no-store' });
      if (res.status === 404) return 0; // belum ada yang klik
      if (!res.ok) return null;
      const data = await res.json();
      const n = Number(data.value);
      return Number.isFinite(n) ? n : null;
    } catch (error) {
      return null;
    }
  }

  async function tambahJumlah() {
    if (!API_AKTIF) return null;
    try {
      const res = await fetch(`${COUNTER_BASE}/hit/${COUNTER_NAMESPACE}/${COUNTER_KEY}`, { cache: 'no-store' });
      if (!res.ok) return null;
      const data = await res.json();
      const n = Number(data.value);
      return Number.isFinite(n) ? n : null;
    } catch (error) {
      return null;
    }
  }

  // Muat angka: utamakan penghitung klik; kalau gagal, pakai total GitHub.
  async function muatJumlah(rilis) {
    const dariKlik = await bacaJumlah();
    if (Number.isFinite(dariKlik) && dariKlik >= 0) {
      renderCount(dariKlik);
      return;
    }
    const totalGithub = rilis ? totalDariRilis(rilis) : null;
    if (Number.isFinite(totalGithub)) renderCount(totalGithub);
  }

  /* ---------- mulai ---------- */
  (async () => {
    const rilis = await muatRilis();
    await muatJumlah(rilis);
  })();

  /* ---------- klik tombol download ---------- */
  [zipEl, exeEl, setupEl].forEach((el) => {
    if (!el) return;
    el.addEventListener('click', async () => {
      // Naikkan tampilan dulu supaya terasa langsung.
      if (Number.isFinite(angkaTerakhir)) {
        angkaTerakhir += 1;
        renderCount(angkaTerakhir);
      }

      const nilai = await tambahJumlah();
      if (Number.isFinite(nilai)) {
        angkaTerakhir = nilai;
        renderCount(nilai);
      }
    });
  });
})();
