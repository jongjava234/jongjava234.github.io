# JJ Audio

Digital mixer portabel untuk Windows dengan tampilan bergaya DAW: channel strip,
insert, send, bus, routing input, built-in efek studio, dan pemilihan audio
interface. Tidak perlu instalasi — cukup jalankan satu file `.exe` dari folder
mana pun (termasuk flash disk).

- **Audio:** WASAPI shared mode (duplex render + capture, event-driven) atau
  **ASIO** langsung ke driver interface (64-bit)
- **Input aplikasi:** rekam audio per-aplikasi (process loopback) langsung ke
  track lewat menu **IN** &rarr; **APLIKASI** (maks. 8 aplikasi berbeda;
  butuh Windows 10 build 20348+ / Windows 11)
- **Efek bawaan:** reverb, delay, harmony, compressor, de-noise, limiter,
  3-band EQ, EQ 32, EQ, saturator, de-esser, ducker, spectrum, VU meter
- **Plugin pihak ketiga:** VST3 **64-bit** saja
- **Scene memory:** 16 slot snapshot mixer (fader, pan, mute/solo, routing, send, bypass insert) yang tersimpan di project dan bisa dipanggil dari UI maupun Web Remote
- **Format project:** `.pmx` (JSON)
- **UI:** Dear ImGui + Direct3D 11, tema Default JJ Audio / Dark / Light / Blue / Rainbow / Background, mode hemat daya untuk PC lawas
- **Tanpa installer / tanpa registry:** semua setelan disimpan di samping `.exe`
- **Contributor:** 🟠 <span style="color:#E67E22">**JongJava**</span>, 🟠 <span style="color:#E67E22">**Mas Khairil**</span>, 🟠 <span style="color:#E67E22">**xdjgassanov**</span>, 🟠 <span style="color:#E67E22">**DAYAT**</span>, 🟠 <span style="color:#E67E22">**Bastiyan D Fals**</span>, 🟠 <span style="color:#E67E22">**~KING~**</span>

---

## Pembaruan v1.4.0

- **Input per aplikasi (Audio Aplikasi):** setiap track kini bisa mengambil audio dari **satu aplikasi saja** (Chrome, Discord, Spotify, game, dsb.) lewat Windows process loopback (WASAPI). Klik tombol **IN** di channel strip, lalu pilih bagian **APLIKASI / APPLICATIONS**; daftar aplikasi yang sedang berjalan/berbunyi tampil dengan nama aplikasi dan status aktif. Dialog **Add Track** juga punya pilihan aplikasi yang sama.
- **Batas & berbagi slot:** maksimal 8 aplikasi berbeda per project; beberapa track yang memilih aplikasi sama otomatis berbagi satu slot capture. Status aplikasi tampil di tooltip tombol IN (mencari, menangkap, menunggu audio, atau berhenti).
- **Tersimpan di project:** pilihan `inputApp` disimpan di file `.pmx` (track dan scene), ikut undo/redo dan recall scene. Project lama tanpa `inputApp` tetap terbuka normal, dan data aplikasi yang tidak valid dibersihkan saat load.
- **Kompatibel WASAPI & ASIO:** input aplikasi masuk ke engine WASAPI shared mode maupun ASIO. Fitur ini membutuhkan Windows 10 build 20348 / Windows 11 atau lebih baru; di Windows lama track tetap berjalan tanpa input aplikasi (tanpa crash).
- **Tahan saat aplikasi keluar-masuk:** capture mengikuti proses aplikasi (termasuk child process dengan exe yang sama), otomatis menyambung lagi saat aplikasi dibuka ulang, dan audio di-resample ke sample rate engine.
- **Bug fix & optimasi:** perbaikan lifetime handler aktivasi async (mencegah use-after-free/timeout), keseimbangan Media Foundation, pembersihan handler yang timeout, cache scan sesi audio bersama (mengurangi beban CPU), upgrade nama tampilan aplikasi saat aplikasi mulai berjalan, dan worker capture dibuat lazy hanya untuk aplikasi yang terpasang (tanpa thread tambahan saat fitur tidak dipakai). Ring buffer audio memakai indeks berputar tanpa modulo per-frame.
- **UX batas aplikasi:** track yang melebihi batas 8 aplikasi menampilkan `IN  APP MAX 8` beserta tooltip penjelas, tidak lagi tampak KOSONG.

## Pembaruan v1.3.9-f

- **Undo/redo lebih ringan:** snapshot undo/redo memakai ulang instance plugin yang masih sama (tidak reload DLL / restore state semua plugin), sehingga jeda saat undo/redo berkurang pada project besar.
- **Playlist lebih responsif saat dibuka:** pembacaan durasi file playlist (MP3/WAV) dipindah ke background + cache, sehingga UI tidak freeze saat window playlist dibuka (terutama jika file ada di drive lambat/network).
- **Stabilitas audio saat edit/project:** capture state plugin untuk snapshot/autosave/copy kini memakai cache dan hanya mengambil state plugin yang benar-benar berubah (di luar audio graph lock), mengurangi stall yang bisa terasa sebagai crackle pada buffer kecil.
- **PDC lebih halus saat latency berubah:** perubahan delay compensation di-crossfade (bukan reset ring buffer mendadak), sehingga bypass/tambah plugin ber-latency tidak memicu klik.
- **Hardening audio thread:** cleanup voice SoundPad / release buffer playback dipindah keluar lock audio; antrian parameter/MIDI VST3 memakai `try_lock` di sisi audio agar callback tidak menunggu UI.

## Pembaruan v1.3.9

- **ASIO stop/restart lebih aman:** perbaikan urutan shutdown ASIO (guard callback/in-flight + cleanup lebih rapi) untuk mencegah crash/access violation setelah audio di-stop/restart.
- **Auto-recover ASIO:** jika callback ASIO terhenti (driver glitch), JJ Audio mencoba restart audio otomatis dengan cooldown (disertai toast/log).
- **Indikator status recovery:** status singkat di kanan atas menu bar (`ASIO RECOVERING...` / `ASIO RECONNECTED` / `ASIO RECOVERY FAILED`) saat recovery terjadi.

## Pembaruan v1.3.8

- **Web Remote diperbarui:** fader vertikal dan layout swipe kiri/kanan (lebih enak di HP/tablet), tampilan lebih rapi.
- **Add Track dialog:** tambah track lewat dialog mengambang (nama, Mono/Stereo, input, output) dengan nama input dari interface/driver yang aktif.
- **HPF per channel:** tombol **HPF** (ON/OFF default 80 Hz) + klik kanan untuk pilih/ketik frekuensi (0-400 Hz). Diproses sebelum insert.
- **Phase / Polarity (Ø) per channel:** tombol **Ø** untuk balik fase (sebelum insert, setelah HPF).
- **Compressor lebih visual:** knob gaya analog, meter GR, kurva transfer; nilai di bawah knob bisa diklik untuk input angka manual. Label insert menampilkan **GR** saat kompresi aktif.
- **Export Mixdown / Stem:** menu **File > Export Mixdown...** (real-time) bisa render **MASTER** atau **BUS** tertentu (stem) ke WAV/MP3.
- **Solo Pre-Fader (PFL) global:** opsi **View > Solo Pre-Fader (PFL)** agar channel solo tetap terdengar pre-fader (berguna untuk monitoring live).
- **Fader Group / Link:** klik kanan strip > **Fader Group** (Off / Group 1-4) untuk menggerakkan fader channel satu grup bersama-sama.
- **Auto-save & Recovery:** autosave berkala saat project berubah (dan dilewati saat recording/export). Jika aplikasi crash/tertutup sebelum save, autosave dipulihkan saat startup.
- **MIDI Learn:** klik kanan strip > **MIDI Learn** untuk memetakan fader/mute/solo ke controller MIDI (WinMM). Binding disimpan di project.
- **Browser melayang (JJ Audio Browser):** menu **View > Browser** membuka browser embedded (WebView2) langsung ke halaman Home JJ Audio; ada tombol **Back/Home**. Dilengkapi blok iklan YouTube best-effort (tidak 100%).
- **Polish UI:** tombol **M/S/T/R/Ø** lebih tebal dan rata tengah.

## 1. Menjalankan

1. Buka folder `JJAudio`.
2. Jalankan `JJAudio.exe`.
3. Saat pertama dibuka, panduan **Quick Start** muncul dan menjelaskan alur
   sinyal dalam 3 langkah. Tutup dengan **Close**, dan buka lagi kapan saja lewat
   **View > Quick Start Guide** atau **Help > Quick Start Guide**.

Audio **otomatis menyala** saat aplikasi dibuka (`startAudioOnLaunch`). Jika Anda
ingin memilih interface, output pair, atau buffer, buka tab **I/O**. Jika output
yang dipilih adalah perangkat **virtual / loopback** (mis. VB-Cable, Voicemeeter,
Virtual Out), aplikasi otomatis memilih output fisik seperti **Analog Out 1/2**
saat masih mengikuti default Windows, dan menampilkan peringatan jika Anda memilih
perangkat virtual secara manual.

Tampilan default memakai tema **Default JJ Audio**: hitam pekat dengan chrome abu-abu lembut
(bukan putih murni), tombol membulat, dan indikator level track yang tetap hijau
(kuning/merah saat mendekati clip). Tema bisa diganti di menu **View > Theme**:
**Default JJ Audio** (default), **Dark** (hitam pekat dengan border sangat tipis),
**Light** (paper gray), **Blue** (navy dengan aksen biru azure),
**Rainbow** (aksen warna beranimasi), atau **Background** (warna/gambar latar
khusus). Tema Background memakai warna atau gambar yang diatur lewat
**View > Theme > Set background colour...**, **Set background image...**, dan
**Clear background image**; mode warna dan mode gambar bersifat terpisah sejak
v1.0.142. File `settings.json` lama dengan `"theme": 0` atau `1` otomatis dibaca
sebagai Default JJ Audio, `"theme": 2` Rainbow, `"theme": 3` Light, `"theme": 4` Dark,
`"theme": 5` Background, dan `"theme": 6` Blue. Slider **BRIGHTNESS**
(60-140%) tetap berada di halaman **I/O**, bukan di menu Theme. Bagian
"hardware" seperti groove fader, cap, dan meter tetap gelap. Logo JJ Audio asli
tetap tampil berwarna di semua tema, dengan tulisan **JJ** oranye dan **AUDIO**
putih.

Tata letaknya tetap mengikuti tata bahasa DAW: menu bar di paling atas
(**File / Edit / Track / Event / Setup / Transport / View / Help**), area mixer
di tengah, dan **baris transport di paling bawah jendela** dengan info
AUDIO/kHz/ms/input-output di kiri, tombol **STOP / PLAY-PAUSE / LOOP /
REC**, readout **POS**, **grafik aktivitas** (ruler + waveform
master bergulir) dengan badge **PLAY/REC**, lampu status berkedip
**STOPPED / PLAYING / PAUSED / RECORDING**, lalu meter **OUT** dan ticker
JONGJAVA di kanan. Status bar hanya menyimpan peringatan seperti
**PLUGIN AUTO-BYPASS**; **XR n** ada di kiri atas menu bar, sedangkan
**ENGINE ON/OFF   CPU xx%** ada di kanan. **XR** adalah jumlah blok audio yang
terlewat/overrun pada burst terakhir — angka yang naik berarti buffer terlalu
kecil dan bisa terdengar sebagai klik. Angka ini otomatis hilang setelah 10
detik tanpa xrun baru dan bisa diklik untuk reset tampilan; counter internal
yang dipakai *Auto latency* tetap utuh. Tombol
yang sedang aktif hanya ditandai garis biru muda tipis.

**REC** merekam seluruh bunyi yang keluar dari mixer (semua track, bus, FX,
dan test tone) ke file **WAV 32-bit float stereo** di folder
`recordings` di samping `JJAudio.exe`. Tekan tombol **REC** untuk mulai dan
tekan sekali lagi untuk menyelesaikan file; nama file memakai tanggal dan jam,
misalnya `JJAudio-20261117-194500.wav`. Perekaman memakai ring buffer dan thread
penulis terpisah, jadi menulis ke disk tidak mengganggu audio.

Shortcut: `Ctrl+N` project baru, `Ctrl+O` buka, `Ctrl+S` simpan,
`Ctrl+Shift+S` simpan sebagai, `Ctrl+I` buka I/O Setup, `Ctrl+Shift+A`
start/stop audio, `Ctrl+Z` undo, `Ctrl+Y` atau `Ctrl+Shift+Z` redo,
`Alt+1`..`Alt+8` memanggil scene 1-8.
Menu **Edit** menampilkan **Undo** lalu **Redo** (`Ctrl+Shift+Z`; `Ctrl+Y`
tetap diterima sebagai shortcut lama).

Tidak ada yang perlu diinstal. Folder ini bisa disalin ke komputer lain dan
langsung dijalankan (Windows 10/11 64-bit). Aplikasi juga bisa dipakai di PC
berdaya rendah (RAM 2–4 GB, Intel generasi ke-2 / HD Graphics 2000–3000):
renderer otomatis turun ke feature level D3D 10.x dan memakai WARP bila driver
gagal. Profil hemat daya dipilih otomatis saat start, tanpa menu manual. Lihat
bagian **Komputer spesifikasi rendah** di bawah.

### Komputer spesifikasi rendah

Profil performa dipilih otomatis dari perangkat saat aplikasi start (tidak ada
menu **PERFORMANCE** di I/O):

- PC dengan RAM hingga ~5 GB atau maksimal **4 processor logikal** memakai profil
  hemat daya: UI ~24 fps, atlas font tanpa oversampling (sekitar 75% lebih
  kecil), dan warna Rainbow diperbarui hanya ~10 kali per detik.
- Perangkat lain memakai UI ~30 fps dengan font oversampling 2x.

Jalur audio tidak berubah; profil ini hanya mengurangi kerja gambar UI.

Untuk beban VST, aktifkan **Eco inserts** di **I/O → OPTIONS**. Fitur ini
melewati insert chain hanya setelah sebuah channel sunyi lebih dari **0,5 detik**
(**3 detik** untuk reverb/delay agar tail tidak putus). Begitu ada sinyal,
insert diproses persis seperti sebelumnya. Sebuah channel bisa dikecualikan
lewat klik kanan strip → **Eco inserts on this channel**.

Renderer Direct3D 11 mencoba feature level **11.0 → 10.1 → 10.0**, lalu jatuh ke
**WARP** (software) jika driver gagal dibuat. Jadi PC dengan GPU integrated lama
(Intel HD Graphics 2000/3000, generasi Sandy Bridge) tetap bisa membuka mixer,
walau dengan kecepatan lebih rendah. Tidak ada MSAA dan swap chain tetap
double-buffered. Buffer ring capture (2,7 detik @48 kHz) dan ring perekam WAV
(2 MB) juga diperkecil agar konsumsi memori rendah tanpa mengubah kualitas file
rekaman.

File yang dibuat otomatis di folder yang sama:

| File | Isi |
| --- | --- |
| `settings.json` | device audio, buffer, tema (Default JJ Audio, Dark, Blue, Background), kecerahan UI (`uiBrightness`), latar (`bgMode`, `bgBaseTheme`, `bgColor`, `bgImagePath`), `ecoInserts`, `lastProjectPath`, `webRemoteEnabled`, folder plugin, lebar strip, dan ukuran jendela |
| `plugin-cache.json` | hasil pemindaian plugin VST3 |
| `JJAudio.log` | log diagnostik (dipakai saat troubleshooting) |
| `recordings\*.wav` | hasil rekaman **REC** (32-bit float stereo) |
| `*.pmx` | project yang Anda simpan |

Folder ini tidak menulis apa pun ke registry Windows.

> **Catatan antivirus.** `JJAudio.exe` belum ditandatangani secara digital, jadi
> beberapa scanner berbasis machine-learning bisa memberi label generik
> ("GenKryptik", "W32.Malware", atau "keylogger") walaupun di dalamnya tidak ada
> keyboard hook global atau akses kredensial. Build resmi sudah di-strip dari
> section debug dan diberi version info supaya tidak terlihat seperti binary
> yang dipaket ulang; pada VirusTotal normalnya hanya 0-2 dari 71 engine yang
> salah mendeteksi. Aplikasi memang memiliki **Web Remote** opsional yang aktif
> secara default: server HTTP pada port 8790 untuk kontrol lewat browser di
> jaringan lokal. Fitur ini bisa dimatikan di **Setup > Web Remote**. Bila tetap
> muncul, laporkan sebagai false positive ke vendor tersebut, atau compile
> sendiri dari sumber.

---

## 2. Audio interface

Semua audio interface yang muncul sebagai perangkat audio Windows bisa dipakai,
misalnya **MIDI Plus**, **Maono PS22**, USB audio biasa, audio onboard, atau
virtual cable. Ada dua backend audio:

- **Windows Audio / WASAPI shared mode** (default) — lewat mixer Windows, tidak
  perlu driver khusus. Backing musik dari browser/media player masuk lewat
  VB-Cable atau line-in yang dipilih sebagai INPUT track; JJ Audio tidak lagi
  menangkap loopback output Windows.
- **ASIO** — bicara langsung ke driver interface (misalnya *Midiplus Studio USB*),
  latensi lebih rendah dan channel interface dipakai apa adanya. Pilih di
  **tab I/O** (bar **AUDIO DEVICE**), lalu pilih **Driver** dan **Output pair**
  (contoh: pair 3/4 = **Virtual Out 1/2**). Ukuran blok diatur di combo
  **BUFFER** (frame) atau **Auto (driver default)**. Sample rate bisa dipaksa
  lewat combo **SAMPLE RATE** (Auto/44.1/48/88.2/96 kHz) bila clock driver dan
  perangkat tidak cocok (penyebab umum kretek). Jika driver ASIO gagal dibuka,
  mixer otomatis kembali ke WASAPI dan mencatat alasannya di `JJAudio.log`.

- Buka tab **I/O**.
- Satu kartu berisi: pilihan **DEVICE TYPE** (Windows Audio / WASAPI atau
  ASIO), combo **OUTPUT** dan **INPUT** (WASAPI) atau **ASIO DRIVER** +
  **OUTPUT PAIR** (ASIO). Untuk WASAPI ada slider **BUFFER** (2–200 ms, bebas);
  untuk ASIO ada combo **BUFFER** berisi ukuran blok yang benar-benar didukung
  driver (mis. 64/128/256/512/1024/2048 frame), combo **SAMPLE RATE**, tombol
  **DRIVER PANEL**, opsi **Start audio on launch / Capture inputs**, dan tombol
  **APPLY** / **TEST TONE**.
- Header kartu menampilkan status engine (Running/Stopped) dan ringkasan live:
  sample rate, latency, jumlah input/output.
- Tidak ada tabel channel di halaman ini. Routing per track tetap dilakukan dari
  combo input di channel strip pada tab **MIXER**.
- Jika output yang dipilih adalah device virtual, banner peringatan muncul dan
  tombolnya memindahkan audio ke output fisik.
- Id perangkat yang hilang otomatis dibuang; jika default Windows berupa
  perangkat virtual, mixer memilih output fisik secara otomatis.

Jika ID perangkat yang tersimpan sudah tidak ada (interface dicabut), mixer
otomatis membuang ID tersebut dan memakai perangkat default Windows pada start
berikutnya, bukannya berhenti dengan status `AUDIO OFF`.

Mixer berjalan pada sample rate milik **output device** (biasanya 44.1 atau
48 kHz); dalam mode ASIO, sample rate mengikuti driver kecuali **SAMPLE RATE**
di tab I/O diubah ke angka tertentu (maka `canSampleRate`/`setSampleRate`
dipakai sebelum buffer dibuat). Capture dikonversi ke
sample rate output oleh WASAPI. Jika driver capture tidak mendukung konversi dan
rate-nya berbeda, capture otomatis dinonaktifkan dan alasannya dicatat di
`JJAudio.log`.

**Tips input:** jika input meter diam, cek *Settings > Privacy > Microphone*
(Windows 11) dan pastikan aplikasi desktop diizinkan memakai mikrofon.

---

## 3. Tab MIXER

Di bagian atas ada **strip status audio**: status **AUDIO ON/OFF**, sample rate,
jumlah input/output, buffer dalam frame, meter peak input, dan plat ringkas
**n tracks / n buses / n inserts** di sebelah kanan. Tombol
START/STOP AUDIO sudah tidak ada di strip ini; audio bisa dinyalakan dari
**Setup > Start Audio Engine** (`Ctrl+Shift+A`), halaman I/O, atau pengaturan
`startAudioOnLaunch`. Di bawahnya ada **track overview**: satu chip ringkas per
track, bus, dan master dengan warna channel, nomor, nama, input, dan meter mini.
Klik chip untuk memilih channel sekaligus menggeser deretan strip ke channel
tersebut. Chip overview yang dipilih dan tombol toolbar yang aktif ditandai
**garis biru muda solid di pinggir kotak**; chip/tombol lain tetap berlatar gelap
tanpa garis biru. Toolbar di bawahnya memakai nama lengkap dengan font tebal
**INSERTS**, **SENDS**, **TEST OUTPUT / DEVICE TONE ON**,
**I/O SETUP**, **+ ADD TRACK**, **+ ADD BUS**, **+ ADD FX**, **SCENES**,
**HIDDEN (n)**, dan **RESET PEAKS**; hover untuk tooltip penjelasnya.

Setiap track, bus, dan master adalah satu channel strip ringkas (104 px, master
114 px). Channel yang sedang dipilih ditandai **garis biru muda solid di pinggir
strip**, tanpa isian biru transparan, supaya pilihan langsung terlihat tanpa
mengubah meter, chip insert, atau teks. Seluruh strip juga tetap mendapat tint
tipis dari warna channel. Rack insert dan
rack send dipisah menjadi dua kotak bertumpuk dengan header sendiri — **INSERTS**
(bar aksen oranye) dan **SENDS** (bar aksen mengikuti warna channel) — supaya kedua tahap sinyal
tidak tercampur secara visual. Masing-masing kotak punya scroll sendiri dan
berada di area berukuran tetap, sehingga menambah plugin atau banyak send
**tidak pernah** memperpendek fader. Tinggi fader dihitung dari sisa ruang
strip, jadi jarak antara fader dan control di atasnya tetap rapat pada semua
ukuran jendela.

Elemen di setiap strip:

- **Nama channel** – *name plate* berwarna ada di bawah fader/readout dB dan
  berisi nomor channel plus nama lengkap dengan font lebih besar. Double-click
  plate itu untuk rename, atau pakai **Rename channel** di menu klik kanan. Untuk
  track maupun bus, drag horizontal di mana saja pada strip untuk memindahkannya
  ke posisi mana pun dalam deretan track/bus; garis aksen menandai posisi sisip.
  Routing memakai ID stabil, sehingga tujuan send tidak berubah setelah reorder.
- **Remove channel** – lewat menu klik kanan pada strip atau chip overview;
  master tidak bisa dihapus. Tidak ada tombol `x` penghapus track/bus di strip.
- **Input** – pilih `OFF`, pasangan stereo (`IN 1/2`, `IN 3/4`, ...), atau channel
  mono (`IN 1`, `IN 2`, ...). Memilih input membuat sinyal live langsung masuk ke
  track; tidak ada sakelar MON. Untuk backing musik, arahkan player ke VB-Cable
  atau line-in interface lalu pilih pasangan itu di sini. Field `monitor` di
  project lama hanya legacy dan diabaikan engine. Jika input mono dipilih sebagai
  pasangan stereo, channel tunggal diduplikasi ke kiri/kanan (tidak diam). Track
  baru mulai dengan input `OFF` agar tidak terjadi feedback tak sengaja.
- **INSERTS** – rack ringkas menampilkan slot yang terpakai plus tombol `+`
  kecil di header untuk menambah insert. Tombol ALL/LESS sudah dihapus; untuk
  melihat atau menyembunyikan seluruh slot kosong gunakan **View > Expand All
  Insert Racks** / **Collapse All Insert Racks**. Tahan chip insert lalu geser
  ke baris lain untuk memindahkannya; plugin tidak dimuat ulang, jadi semua
  setting tetap utuh. Klik chip untuk membuka editor. Klik kanan untuk
  **Open editor**, **Enable/Bypass**, **A/B compare**, **Replace...**,
  **Move insert up/down**, atau **Remove insert**. **A/B compare** menyimpan
  setting plugin saat ini ke slot **A** atau **B** lalu memanggilnya kembali
  untuk membandingkan dua versi tanpa kehilangan edit; pilihan aktif ditandai
  centang dan status A/B bersifat per sesi (tidak ikut tersimpan di `.pmx`).
  Tidak ada tombol `B` atau `x` di baris insert. Tinggi
  rack menyesuaikan jumlah insert yang terpakai agar semuanya tetap terlihat,
  dan slot sisanya bisa di-scroll.
- **SENDS** – header SENDS memakai tombol `+` kecil untuk memilih tujuan:
  **BUSES** atau **TRACKS**. Jadi satu track bisa mengirim ke beberapa bus dan ke
  track lain sekaligus. Tiap baris send menampilkan label tujuan dan sebuah
  **knob level** kecil (0-100%, 100% = unity/0 dB; drag vertikal, scroll, atau
  klik dua kali untuk unity). Hapus send lewat klik kanan **Remove send**.
  Tidak ada tombol `x` atau `P` di baris send. Satu channel punya
  **6 slot send**.
  **Bus juga punya rack send yang sama**, jadi FX 1 bisa mengirim ke FX 2 (bus
  berantai). Menu tujuan otomatis menyembunyikan target yang akan membuat loop
  feedback. Send ke track masuk ke **input track tujuan, sebelum insert-nya**,
  dan target memakai ID channel yang stabil sehingga urutan strip boleh
  di-drag tanpa mengubah tujuan send. Jika belum ada bus, buat dengan
  **+ ADD BUS** atau **+ ADD FX**. Daftar send memakai font lebih kecil supaya
  beberapa tujuan tetap muat di strip sempit.
- **KEYS** – muncul otomatis saat strip memuat instrument VST3 atau plugin
  “Reason”. Papan ketik satu oktaf mengirim note MIDI ke insert tersebut; tombol
  `-`/`+` menggeser oktaf dan `OFF` mematikan semua note.
- **Channel color** – klik kanan **strip channel** (name plate, body, atau fader),
  atau **chip overview**, lalu pilih **Channel color**. Tersedia 16 swatch dan
  color picker bebas. Warna langsung berlaku menyeluruh: name plate, garis
  aksen, tint strip, inlay insert, bar send, cap fader, outline seleksi, dan chip
  overview. Warna disimpan di project (`"color"`) dan dipakai apa adanya di
  semua tema, termasuk Default JJ Audio, Dark, dan Background.
- **OUT** – pilih tujuan channel: **MASTER** atau salah satu bus. Combo ini ada
  di baris routing bawah (di bawah tombol M/S) untuk track **dan bus**: sebuah bus
  bisa dijadikan group yang mengalir ke bus lain, dan menu tujuan otomatis
  menyembunyikan pilihan yang akan membuat loop. Badge atas strip bus menampilkan
  **IN SUM** (bus menerima semua track/send yang diarahkan ke sana), sedangkan
  output-nya diatur di baris routing bawah.
- **GAIN / PAN** – dua knob berdampingan di setiap strip (track, bus, FX, dan
  master). **GAIN** mengatur trim `-24` sampai `+24 dB` sebelum insert; drag
  naik/turun, scroll, atau klik dua kali untuk kembali ke `0 dB` (tahan `Shift`
  untuk langkah halus). **PAN** diputar dengan drag; klik dua kali untuk center.
  Keduanya memakai penanda titik aksen di ring melingkar plus arc dan garis
  pointer, sehingga posisi selalu terlihat di strip sempit. Nilai numerik
  (`+0.0`, `L 25`, `C`, …) tampil di bawah masing-masing knob.
- **M / S / T** – mute, solo, dan test tone 1 kHz pada track. MON sudah dihapus.
- **Fader** – drag; klik dua kali pada fader maupun angka dB di atas name plate
  untuk kembali ke 0 dB. Skala dari `-60` sampai `+12 dB`. Groove-nya cekung dan gelap di semua tema, dengan cap metal lebar
  yang menonjol keluar dari groove, garis tengah berwarna channel, sheen di
  bagian atas, serta glow saat hover atau digeser. Area tangkapnya sengaja
  dibuat lebih lebar dari groove, dan sekali tombol kiri ditekan drag fader
  tetap terkunci walaupun kursor sedikit keluar jalur (tidak direbut drag
  reorder strip). Gain fader di-*ramp* selama ~25 ms supaya perubahan level
  tidak menghasilkan klik/kretek; rantai insert, routing, dan efek tidak
  berubah.
- **Meter** – stereo, dengan peak hold dan decay.
- **+ ADD TRACK / + ADD BUS / + ADD FX** - menambah channel (maks. **64 track**
  dan **48 bus**, termasuk channel FX). **+ ADD FX** membuat channel FX return bernama `FX n` dengan
  rack insert, send, fader, pan, dan warna sendiri; isi sumbernya lewat **+ SEND**
  dari track mana pun. Menu **Track > Add FX Channel** melakukan hal yang sama.
- **Tambah bus/FX banyak sekaligus** – menu **Track** dan menu klik kanan channel
  punya **Add 4 Buses** dan **Add 4 FX Channels**. Batch berhenti otomatis di
  batas 48 bus (termasuk FX).
- **Klik kanan channel** – menu yang sama tersedia di seluruh strip (name plate,
  body, fader) dan di chip overview: **Rename channel**, **Channel color**,
  **Hide track/bus**, **Add bus**, **Add FX channel**, dan **Remove channel**.
  Jadi bus atau FX return baru bisa dibuat langsung dari channel yang sedang
  dikerjakan tanpa pindah ke toolbar.
- **Sembunyikan channel** – pilih **Hide track** / **Hide bus** dari klik kanan.
  Channel yang disembunyikan **tetap memproses audio** (tetap berbunyi dan tetap
  terkirim ke bus/master), hanya strip dan chip-nya yang hilang dari tampilan.
  Tampilkan lagi lewat tombol **HIDDEN (n)** di toolbar atau menu
  **View > Hidden Channels**, lalu pilih channel atau **Show All Hidden**.
  Status hidden ikut tersimpan di project `.pmx`.
- **INSERTS / SENDS** – tombol global untuk menyembunyikan atau menampilkan
  seluruh rack insert/send. Pilihan ini disimpan di `settings.json`.
- **RESET PEAKS** – menghapus peak hold dan hitungan clip.

Master strip selalu terlihat di kanan, dengan tombol **CLIP** untuk menghapus
hitungan clip master. Di atas rack insert master ada menu **OUT n/n+1** untuk
memilih pasangan output tempat master dikirim (mis. `OUT 3/4` = Virtual Out 1/2
pada driver ASIO, atau pasangan channel pada perangkat WASAPI). Pilihan ini
langsung disimpan ke `settings.json` dan engine audio di-restart bila sedang
berjalan. Meter **OUT** dan ticker JONGJAVA ada di baris transport. Status bar
hanya menampilkan peringatan seperti **PLUGIN AUTO-BYPASS**.

Project default berisi **2 track + 1 bus (FX 1)**: TRACK 1 memakai IN 1 dan
TRACK 2 memakai IN 2. Karena MON sudah dihapus, input yang dipilih langsung
terdengar setelah audio hidup. Gunakan **headphone** saat memonitor mikrofon
untuk menghindari feedback.

### Scene memory

Tombol **SCENES** di toolbar (atau menu **Event > Scenes Window**) membuka jendela
**SCENES** berisi **16 slot** untuk menyimpan dan memanggil kembali potret mixer.
Satu scene menyimpan keputusan mixing tiap track dan bus: **fader**, **pan**,
**GAIN/trim**, **mute**, **solo**, **pilihan input**, **output bus**, **direct
out**, keenam **send** (tujuan, level, pre/post), dan **status bypass insert**.

- **STORE** menimpa slot dengan setelan mixer saat ini; nama slot lama
  dipertahankan. **RECALL** menerapkan scene. **RENAME** mengubah nama (klik dua
  kali nama, atau menu klik kanan). **CLR** mengosongkan slot.
- **Alt+1**..**Alt+8** langsung memanggil scene 1-8; scene 9-16 lewat jendela
  atau **Event > Recall Scene**. Klik dua kali nama scene juga me-recall.
- Nama, warna, status hidden, record arm, dan parameter plugin **tidak**
  disimpan, jadi scene hanya memanggil keputusan mixing dan tidak mengubah
  susunan sesi atau isi plugin.
- **Master dan output device tidak pernah ikut di-recall**, sehingga memanggil
  scene tidak bisa melompatkan volume utama atau mengganti perangkat output.
- Routing yang sudah basi (bus yang dihapus, send ke track yang hilang) otomatis
  dibuang saat recall agar audio tidak nyasar ke channel lain.
- Bypass insert dicocokkan lewat **ID plugin**, bukan nomor slot, jadi
  memindahkan urutan insert setelah scene disimpan tetap memanggil efek yang
  benar.
- Setiap **STORE**, **RECALL**, **RENAME**, dan **CLR** tercatat sebagai satu
  langkah **undo** (`Ctrl+Z`).
- Scene disimpan di dalam file `.pmx`, jadi ikut berpindah bersama project.

### Alur sinyal

```
Input live (atau test tone)
    -> GAIN (trim -24..+24 dB)
    -> incoming send dari track lain
    -> inserts
    -> send (pre/post fader) ke bus atau track lain
    -> pan + fader
    -> bus atau master
Bus -> GAIN -> inserts -> send ke bus lain (pre/post) -> pan + fader -> bus lain / master
Master -> GAIN -> inserts -> pan + fader -> output device
```

Solo pada track membisukan track lain; solo pada bus membisukan bus lain. Bus
mengalir ke **MASTER** secara default, tetapi combo **OUT** di strip bus bisa
mengarahkannya ke bus lain sebagai group. Pengiriman antar-bus (lewat send
maupun output) dan antar-track (lewat send) diproses berurutan (sumber dulu,
tujuan kemudian) dan edge yang membentuk loop feedback otomatis diabaikan agar
audio thread tidak pernah macet. Send yang menuju track yang sudah diproses pada
blok yang sama juga dilewati, sehingga dua track yang saling mengirim tidak
menghasilkan feedback digital.

---

## 4. Efek bawaan (built-in)

Efek berikut selalu tersedia tanpa file DLL dan bisa dipasang di slot insert
track, FX, bus, atau master (maksimal **10 insert** per channel):

| Efek | Parameter utama |
| --- | --- |
| **Reverb** | Mix, Room, Damp, Pre-delay, Width |
| **Delay** | Time L/R, Feedback, Mix, Damp, Ping-pong |
| **8D** | Speed, Depth, Width, Space, Delay, Bass Mono, Center, Direction, Mix, Spread |
| **Harmony** | Key, Scale, 4 voice (interval, level, pan, delay), Mix, Humanize |
| **Compressor** | Threshold, Ratio, Attack, Release, Makeup, Knee |
| **De-Noise** | Threshold, Reduction, Attack, Release |
| **Limiter** | Ceiling, Release, Lookahead |
| **3-Band EQ** | Low/Mid/High gain dan frekuensi, Mid Q |
| **EQ 32** | 32 band grafis ±18 dB; meter L/R di sisi kanan fader |
| **EQ** | 20 band parametrik: FREQ, GAIN, Q, on/off, tipe filter, slope; RTA, Output |
| **Saturator** | Drive, Tone, Mix, Output |
| **De-Esser** | Frequency, Threshold, Reduction, Attack, Release |
| **Ducker** | Rate, Depth, Shape, Mix |
| **Spectrum** | Smooth, Floor (analisa FFT) |
| **VU Meter** | RMS dengan skala −60…+6 dBFS dan ballistics 40/200 ms; merah mulai sekitar +3 dBFS (analisa) |
| **Loudness Meter** | Target (-30..0 LUFS, default -14); konsol BS.1770-4 / EBU R128: integrated gated, momentary, short-term, max M/S, LRA, true peak 4x, level L/R, correlation, phase scope, history 60 s |

Klik insert bawaan untuk membuka editor parameter di dalam aplikasi. Editor juga
menampilkan visual spectrum atau VU secara langsung. Semua nilai
parameter disimpan di project `.pmx`.

**Loudness Meter** membuka konsol instrumen tunggal: integrated loudness (LUFS)
dengan gating absolut -70 LUFS dan relatif -10 LU, enam sel statistik
(momentary, short-term, max M/S, LRA Tech 3342, true peak oversampling 4x),
tangga LED stereo L/R dengan hold, phase scope lingkaran auto-gain dengan bar
korelasi dan sumbu L/M/R/S, grafik riwayat short-term 60 detik dengan garis
target amber dan indikator pengisian, serta knop Target dan Zoom riwayat.
Tombol Reset membersihkan integrated, nilai maksimum, riwayat, dan jejak fasa.

**EQ 32** menampilkan 32 fader grafis dengan label frekuensi ringkas dan skala
gain ±18 dB. Meter **L/R** berada di sisi kanan deretan fader. Panel ini sengaja
tanpa knop serta tanpa tulisan **Low Cut / High Cut**. Pemrosesan memakai 32
filter peaking pada jalur float 32-bit yang sama.

**EQ** memakai editor kurva 20 band dengan sumbu 50 Hz–20 kHz dan skala
±18 dB. Klik/geser pada kurva untuk memilih band dan mengubah gain;
double-click menyalakan/memmatikan band tersebut. Klik kanan pada kurva
menampilkan pilihan tipe filter `PEAK`, `LOW SHELF`, `HIGH SHELF`, `LOW CUT`,
`HIGH CUT`, serta submenu `Slope` **6 / 12 / 24 / 30 / 36 / 48 dB/oct**. Panel kanan
memakai knop untuk `FREQ`, `GAIN`, `Q`, dan `OUTPUT`, plus status `ON`, tipe,
dan slope. Toolbar menyediakan `Save`, `Undo`, `Redo`, `Copy`, `Paste`,
`Bypass`, `On top`, `Reset`, dan `Window`.

**Harmony** adalah harmonizer vokal **scale-aware** dengan **4 voice**. Berbeda
dari pitch shifter semitone biasa, interval diambil dari tangga nada yang dipilih
sehingga harmoni selalu pas dengan lagu:

- **Key** (C…B) dan **Scale** (Major, Natural Minor, Harmonic Minor, Dorian,
  Mixolydian, Pentatonic Major, Pentatonic Minor).
- Tiap voice punya **Interval** dalam satuan derajat skala (−3…+7, dari kuart
  bawah sampai oktaf atas), **Level**, **Pan**, dan **Delay** (0–60 ms).
- **Mix** mencampur vokal utama dengan harmoni, **Humanize** memberi detune
  halus yang berbeda per voice supaya tidak terdengar seperti copy-paste.
- Mesinnya **TD-PSOLA** (pitch-synchronous overlap-add): perioda asli vokal
  dipakai ulang, jadi timbre/formant penyanyi tetap terjaga dan tidak menjadi
  suara chipmunk. Konsonan tanpa nada (desis, huruf mati) dilewatkan dengan gate
  halus agar lirik tetap jelas.

**Latensi:** vokal utama tetap **sinkron** (jalur dry tanpa delay); hanya voice
harmoni yang tertinggal sekitar **40 ms** karena analisis pitch butuh look-ahead.
Engine JJ Audio belum mengompensasi latensi insert, jadi desain ini sengaja
membuat lead tidak ikut telat. Untuk karaoke, pasang di track vokal (bukan
master), mulai dari Mix 35–55%, satu atau dua voice aktif. Di laptop 2-core,
dua voice sudah cukup dan beban CPU satu core tetap rendah, jadi masih nyaman
untuk karaoke sambil merekam.

**Batasan jujur:** ini bukan salinan Waves Harmony. Plugin komersial itu punya
mesin tertutup dengan 8 voice, mode MIDI, mode grafis, formant/filter/modulasi
per voice, dan preset artis. Versi bawaan ini fokus pada harmoni diatonik
real-time yang ringan dan natural; mode MIDI/grafis dan 8 voice belum ada.

**8D** membuat musik terasa benar-benar berputar mengelilingi pendengar, bukan
sekadar menyapu kiri–kanan. Sinyal mid diputar dengan panning *equal-power*;
bersamaan dengan itu, telinga yang lebih jauh mendapat delay interaural ±0,8 ms.
Saat sumber berada di belakang, suara jadi lebih gelap, sedikit lebih pelan, dan
reverb-nya naik, sehingga ada perbedaan jelas antara depan dan belakang.
**Depth** mengatur kedalaman seluruh putaran (termasuk efek depan–belakang),
**Width** menyisakan citra stereo asli, **Space** menambah reverb cross-feed,
**Delay** mengatur jarak/Haas, dan **Bass Mono** menjaga frekuensi rendah tetap
di tengah agar bass tidak ikut “berenang”. **Center** mempertahankan sebagian
sinyal kering, **Direction** memilih putaran searah atau berlawanan jarum jam,
**Mix** mengatur dry/wet, dan **Spread** menjauhkan kiri–kanan dengan
mencampur hukum panning *equal-power* ke hukum linear yang lebih lebar sambil
menjaga level tetap sama. Spread juga melebarkan delay interaural dan
mengurangi citra stereo diam yang mengisi kanal yang sedang sepi.

Pengaturan awal sudah dibuat langsung terasa: Speed 0,25 Hz (satu putaran ±4
detik), Depth 100%, Width 35%, Space 25%, Delay 10 ms, Bass Mono 150 Hz,
Center 0%, Mix 100%, Spread 60%. Kalau efek terlalu kuat, turunkan **Depth**
atau **Mix**; kalau bass masih ikut berputar, naikkan **Bass Mono**. Latensi
plugin 0 ms; semua pemrosesan kausal dan aman untuk insert track maupun master.

---

## 5. Tab I/O — satu halaman minimal

Halaman ini sengaja dibuat sesederhana mungkin: semua yang dibutuhkan untuk
membuat suara ada dalam satu kartu.

- **Header** – judul *Audio I/O*, titik status **Running / Stopped**, dan
  ringkasan live (`48 kHz   5.0 ms   2 in / 8 out`).
- **DRIVER** – radio **WASAPI shared** atau **ASIO**.
- **WASAPI** – combo **OUTPUT** dan **INPUT** (termasuk pilihan *Windows
  default*), dengan tooltip jumlah channel dan sample rate.
- **ASIO** – combo **ASIO DRIVER**, lalu **OUTPUT PAIR** (mis. `Analog Out
  1 + Analog Out 2`).
- **BUFFER (WASAPI)** – slider bebas **2–200 ms**. Makin kecil makin rendah
  latensi, makin besar makin stabil. Nilai yang Anda geser otomatis mematikan
  *Auto latency* dan disimpan saat slider dilepas. Nilai di luar rentang
  otomatis dibatasi ke 2 atau 200 ms saat setelan/project dibuka.
- **BUFFER (ASIO)** – combo ukuran blok dalam **frame** yang diambil langsung
  dari driver (batas min/max dan granularitasnya), dengan padanan ms. Pilihan
  **Auto (driver default)** mengikuti setelan control panel driver; pilih angka
  tertentu (mis. 256 atau 512) untuk memaksa ukuran itu. Memilih angka tertentu
  otomatis mematikan *Auto latency* dan langsung disimpan, jadi nilai itu tetap
  dipakai saat aplikasi dibuka lagi (tidak kembali ke 2048 frame milik driver).
  Tombol **DRIVER PANEL** membuka setelan buffer/clock milik driver; setelah
  mengubahnya tekan **APPLY**. Ukuran yang tidak didukung otomatis dibulatkan ke
  ukuran terdekat yang valid dan disimpan.
- **SAMPLE RATE (ASIO)** – **Auto (driver)** memakai rate yang sedang dipakai
  driver/panel kontrol. Pilihan **44100 / 48000 / 88200 / 96000 Hz** dipakai
  lewat `canSampleRate`/`setSampleRate` sebelum buffer dibuat dan dicatat di
  `JJAudio.log`. Bila interface USB kretek di 44.1 kHz, coba 48 kHz (dan samakan
  dengan rate di panel driver / Windows).
 - **Lock** (checkbox di samping *Auto latency*) – mengunci nilai buffer supaya
   tidak ditimpa oleh *driver default* maupun auto-tune. **Auto (driver
   default)** dan **DRIVER PANEL** otomatis melepas kunci. Tanpa Lock,
   **Auto (driver default)** mengikuti preferensi panel driver (mis. 2048 frame),
   dan **Auto latency** boleh mengubah buffer sendiri saat ada xrun. Bila
   `createBuffers` driver ASIO memakan lebih dari 300 ms saat buffer diganti,
   *Auto latency* otomatis dimatikan supaya driver tidak di-restart berulang
   (beberapa driver USB malah fault saat stop/start cepat); pilih **BUFFER**
   secara manual setelah itu.
- **BUFFER** – pilihannya bebas dan universal: ASIO dalam frame (0 = ikut driver,
  angka eksplisit = pakai angka itu) atau WASAPI dalam ms (2–200). Tidak ada
  profil otomatis dan kunci tidak dipaksakan; pilih sesuai interface dan
  kekuatan CPU. **XR** di kiri atas menu bar naik bila buffer terlalu kecil.
- **OPTIONS** – *Start audio on launch* dan *Capture inputs*. Mematikan
  *Capture inputs* juga menutup sisi input ASIO (0 buffer input), mengurangi
  beban USB/driver bila input tidak dipakai.
- **APPLY** – menyimpan setelan dan me-restart engine; **TEST TONE** menyuntikkan
  nada 1 kHz langsung ke output untuk membuktikan device berbunyi.
- Banner peringatan muncul bila output yang dipilih adalah device virtual.

### Backing musik dari player (tanpa loopback)

JJ Audio **tidak lagi** menangkap *WASAPI loopback* dari endpoint output Windows.
Cara resmi memasukkan musik dari browser/YouTube/Spotify/VLC adalah menjadikan
player itu masuk ke input interface yang sama dengan mikrofon:

```
Player/browser -> VB-Cable / line-in interface
               -> pasangan INPUT di track JJ Audio
               -> inserts / fader / pan
               -> MASTER
               -> Analog Out 1/2 (speaker)
```

- Pasang VB-Cable (atau pakai line-in fisik), lalu di aplikasi player pilih
  **CABLE Input** sebagai output. Di Windows, output tersebut hanya menjadi
  *source*, bukan speaker JJ Audio.
- Di strip track JJ Audio, buka combo **IN** dan pilih pasangan stereo yang
  sesuai (mis. `IN 1/2` untuk line-in atau pasangan VB-Cable). Meter track harus
  bergerak saat player diputar.
- Output mixer tetap di speaker/interface fisik (mis. **Analog Out 1/2**) supaya
  tidak terjadi feedback. Jangan memilih VB-Cable sebagai **OUTPUT** mixer.
- Karena tidak ada thread loopback kedua, tidak ada slider **Safety**, combo
  sumber system audio, tombol **SYSTEM AUDIO**, atau track otomatis tambahan.
- Project lama yang masih menyimpan track bernama **SYSTEM AUDIO** tetap bisa
  dibuka; inputnya otomatis dikembalikan ke `OFF` dan tracknya bisa diganti nama
  atau dihapus seperti biasa.

### Web Remote (browser di jaringan lokal)

Menu **Setup > Web Remote (LAN browser)** mengaktifkan server HTTP pada port
8790 (aktif secara default). Buka `http://<alamat-IP-PC>:8790` dari browser di
jaringan yang sama untuk mengontrol PLAY/PAUSE, STOP, REC, fader master, serta
fader/mute/solo tiap track dan bus. Panel **Scenes** menampilkan 16 tombol scene
(slot kosong dinonaktifkan); menekan tombol memanggil scene itu di aplikasi
desktop. Matikan lewat menu yang sama bila tidak dipakai.

API ringkasnya: `GET /api/state` mengembalikan daftar track, bus, dan
`scenes` (`slot`, `used`, `name`); `POST /api/scene/N` (N = 1-16) meminta recall
scene tersebut. Recall dari browser tetap dijalankan di UI thread aplikasi,
jadi aman terhadap undo dan engine audio.

---

## 6. Routing

- Input per track dipilih dari combo **IN** di channel strip (OFF, SYSTEM L/R,
  pasangan stereo, atau channel mono).
- Output track dipilih dari combo **OUT** (MASTER atau bus).
- Output bus juga punya combo **OUT**: MASTER atau bus lain. Rantai bus diproses
  berurutan dan target yang membentuk loop tidak ditampilkan.
- Pasangan stereo memakai kode input `-2 - pair`; channel mono memakai nomor
  channel. Baris SYSTEM L/R memakai kode khusus `SYSTEM`.
- Sejak v1.4.0 combo **IN** juga punya bagian **APLIKASI / APPLICATIONS**
  berisi aplikasi yang sedang memutar audio (maks. 8 aplikasi berbeda per
  project; aplikasi yang sama dipakai bersama oleh beberapa track). Pilihan
  tersimpan di `.pmx` sebagai `inputApp`, ikut undo/redo dan scene.
  Membutuhkan Windows 10 build 20348+ / Windows 11; di Windows lebih lama
  bagian ini tidak menangkap audio.
- Perubahan device, buffer, atau pasangan master langsung disimpan ke
  `settings.json`; engine di-restart otomatis bila sedang berjalan.

---

## 7. Tab PLUGINS

- **Efek bawaan** selalu muncul di daftar (label `BUILT-IN`) tanpa scan.
- **SCAN VST3 PLUGINS** – memindai folder plugin di background (bisa
  dibatalkan). VST2 tidak lagi ditampilkan, dipindai, atau ditawarkan di UI;
  host tetap menyimpan kode VST2 hanya agar project lama masih bisa membuka
  plugin yang sudah terpasang.
- Folder default yang dipindai: `Common Files\VST3` (64-bit dan x86),
  `Program Files\VST3`, `%LOCALAPPDATA%\Programs\Common\VST3`,
  `%LOCALAPPDATA%\VST3`, `%APPDATA%\VST3`.
- **+ ADD** untuk menambahkan folder sendiri. Folder disimpan di
  `settings.json`.
- Pencarian dan filter: All, Built-in, VST3.
- **Insert selected plugin into** – pilih track/bus/master dan slot 1–8, lalu
  **INSERT**. Cara lain: klik slot insert kosong langsung di channel strip.
  Jendela **Add Plugin** memakai ukuran 820 × 620 px dan font isi standar, dengan
  baris daftar yang lega agar nama plugin dan vendor mudah dibaca.

Setiap file plugin diperiksa di **proses terpisah** (mode internal
`--scan-plugin`). Plugin yang crash, hang lebih dari 25 detik, atau menolak
dimuat hanya membuat file itu dilewati dan dicatat di `JJAudio.log`; scanner
dan audio mixer tetap berjalan sampai selesai. Plugin 32-bit juga dilewati
dengan pesan yang jelas karena host ini 64-bit.

Pemindai memakai walker manual yang **tidak mengikuti junction/symlink** dan
menangani error per folder, sehingga satu folder rusak (misalnya junction
OneDrive yang dangling) tidak lagi menghentikan seluruh scan. Sebelum
perbaikan ini hanya 159 dari 494 plugin yang ditemukan.

**Waves dan shell plugin lain:** modul VST3 yang mengekspor `InitDll`
dipanggil sebelum `GetPluginFactory`, dan host context
(`IPluginFactory3::setHostContext`) diberikan sebelum instance dibuat. Tanpa
keduanya, WaveShell crash di dalam factory. Setelah instance selesai, worker
keluar dengan `TerminateProcess` supaya `DllMain(PROCESS_DETACH)` yang bermasalah
tidak ikut dijalankan; modul sengaja tidak di-unload selama aplikasi hidup.

**Editor plugin JUCE (IK Multimedia, Valhalla, BBE, TDR, sonible, Nuro, SSL,
Antares, HY-Plugins, ...):** host memanggil `IConnectionPoint::connect` ke dua
arah, yaitu `component->connect(controller)` **dan**
`controller->connect(component)`. Spesifikasi VST3 hanya mewajibkan arah
pertama, tetapi edit controller JUCE menyerahkan `AudioProcessor` dan
mendaftarkan seluruh parameter di dalam `connect()` miliknya. Tanpa panggilan
kedua, controller melaporkan **0 parameter** dan `createView()` selalu
mengembalikan `null` — inilah penyebab pesan *"Plugin has no editor view."*
pada plugin yang sebenarnya punya editor. Setelah perbaikan ini editor plugin
tersebut terbuka normal (mis. TR5 One 866x386, ValhallaVintageVerb 935x435,
TDR Nova 830x598).

Hasil scan disimpan di `plugin-cache.json`, jadi daftar plugin langsung tersedia
saat aplikasi dibuka lagi. Plugin yang gagal dimuat tetap tersimpan di project
sebagai referensi dan ditandai *missing* (merah) sampai plugin ditemukan lagi.

### Batasan plugin

- Hanya **VST3 64-bit**. Plugin 32-bit tidak bisa dimuat oleh host 64-bit ini.
- **MIDI untuk instrument tersedia lewat KEYS di strip.** Instrument VST3
  (mis. **Reason Rack Plugin**) menerima note dari papan ketik satu oktaf yang
  muncul otomatis pada strip yang memuat instrument atau plugin dengan “Reason”
  pada namanya. Tombol `-` / `+` memindah oktaf, `OFF` mengirim *all notes off*.
  Note dikirim sebagai `IEventList` VST3 ke `process()` plugin. Alur ini sudah
  dibuktikan dengan probe MIDI pada synth lain (FabFilter One menghasilkan
  `midi peak=0.20138`). **Reason Rack Plugin** perlu rack berisi device/patch
  yang benar-benar bersuara; rack baru yang kosong tetap senyap meskipun note
  sudah terkirim. VST3 Instrument tidak menimpa sinyal kering: input audio
  instrument diberi senyap dan output plugin dijumlahkan ke sinyal track.
  Layout I/O-nya dicatat di `JJAudio.log` saat plugin dimuat.
- **Belum ada routing MIDI dari keyboard/controller hardware atau DAW eksternal.**
  Papan ketik di strip adalah sumber MIDI internal saat ini.
- Editor plugin dibuka di jendela terpisah. Pesan *"Plugin has no editor view."*
  sekarang hanya muncul untuk plugin yang memang tidak menyediakan GUI (beberapa
  meter/hub) atau yang crash saat membuat view.
- **Belum ada latency compensation (PDC).** Plugin dengan latency besar (mis.
  look-ahead limiter) bisa menggeser waktu relatif terhadap track lain.
- Beberapa plugin hanya boleh dijalankan di thread utama atau membutuhkan
  lisensi/iLok; jika plugin gagal, lihat `JJAudio.log`.
- Plugin yang membutuhkan iLok/Cloud license (mis. beberapa produk Antares atau
  Slate) tetap bisa dipindai, tetapi editor bisa menolak tampil sampai lisensi
  aktif.

### Plugin error tidak mematikan audio

Setiap insert dijalankan di dalam pengaman sendiri:

- Jika sebuah plugin melempar exception atau menghasilkan sample **NaN/Inf**,
  insert itu **otomatis di-bypass** (chip insert jadi abu-abu), kejadiannya
  dicatat di `JJAudio.log`, dan **audio tetap berbunyi**.
- Muncul toast sekali dan chip kuning **PLUGIN AUTO-BYPASS** di status bar
  (hover untuk melihat jumlah insert yang bermasalah).
- Klik kanan insert tersebut lalu pilih **Enable** setelah plugin diperbaiki
  atau di-rescan untuk mencoba lagi. Tombol `B` sudah tidak ada di rack insert.

Kode host VST2 masih ada di dalam aplikasi (agar project lama yang berisi
`vst2:` id tetap bisa dibuka), tetapi VST2 tidak lagi muncul di browser,
settings, hasil scan, atau cache. Tes regresi `vst2_passthrough_test` tetap
dijalankan saat build untuk menjaga jalur lama tersebut.

---

## 8. Project

- **File > New Project** (`Ctrl+N`) membuat project default (**2 track + 1 bus
  FX 1**) dengan TRACK 1 memakai IN 1 dan TRACK 2 memakai IN 2.
- **File > Open Project** (`Ctrl+O`) membuka `.pmx`.
- **File > Save / Save As** (`Ctrl+S` / `Ctrl+Shift+S`) menyimpan project,
  termasuk fader, pan, mute/solo, GAIN (trim), routing input/output, send,
  bypass, state semua insert (efek bawaan maupun VST, base64), dan **16 scene
  memory**. Format `.pmx` naik ke versi **3**; file lama (versi 2 dan sebelumnya)
  tetap bisa dibuka dan scene-nya otomatis kosong.
- Project terakhir yang benar-benar disimpan dimuat otomatis saat aplikasi
  dibuka. File yang hilang atau rusak diabaikan tanpa mengganggu startup.
- Saat keluar dengan perubahan yang belum disimpan, aplikasi menampilkan prompt
  **Save changes to the current project before exiting?** dengan pilihan
  Yes / No / Cancel (simpan / keluar tanpa simpan / batal).
- Efek bawaan dan plugin yang sama akan dimuat ulang saat project dibuka. Jika
  file plugin eksternal tidak ditemukan, slot ditandai *missing* dan project
  tetap bisa dibuka.

Project dan setelan tidak bergantung pada registry, jadi bisa dibawa bersama
folder aplikasi.

---

## 9. Troubleshooting

| Gejala | Solusi |
| --- | --- |
| Tidak ada suara | Cek status **AUDIO ON/OFF**. Aktifkan lewat **Setup > Start Audio Engine** (`Ctrl+Shift+A`) atau **I/O > APPLY**; cek mute/solo/fader master dan input track. Nada uji tersedia lewat **Setup > Device Test Tone (1 kHz)**, **I/O > TEST TONE**, atau toolbar **TEST OUTPUT**. |
| Meter bergerak tapi speaker diam | Output mungkin perangkat **virtual/loopback** (VB-Cable, Voicemeeter, Virtual Out). Banner **"No speaker sound"** akan muncul; klik tombolnya atau pilih output fisik (mis. **Analog Out 1/2**) di combo **OUTPUT** pada tab **I/O**. Jika default Windows virtual, mixer otomatis memilih output fisik saat start. |
| Player/browser tidak masuk mixer | Arahkan player ke **VB-Cable** atau line-in interface, lalu di combo **IN** track pilih pasangan input itu. Pastikan meter track bergerak saat media diputar. JJ Audio tidak punya input loopback/system audio lagi. |
| Player terdengar tapi ikut feedback | Output mixer masih diarahkan ke VB-Cable/virtual device yang sama dengan sumber player. Pilih output fisik (mis. **Analog Out 1/2**) di tab **I/O** atau **OUTPUT PAIR** ASIO. |
| Mic tidak terdengar | Pastikan input track tidak `OFF`, fader/mute/master sudah benar, dan meter input di strip status bergerak. Tidak ada tombol MON lagi; memilih input sudah cukup. |
| Feedback / bunyi melengking | Pakai headphone, turunkan fader track/master, atau set input track ke `OFF`. MON tidak tersedia lagi sebagai jalan pintas. |
| Input meter diam | Pilih input device, aktifkan **Capture input**, cek izin mikrofon Windows, cek kabel/phantom power. |
| Suara putus-putus / xrun / kretek karaoke | Lihat angka **XR** di kiri atas menu bar. Bila naik, naikkan **BUFFER** di tab I/O (WASAPI: 10-20 ms, rentang 2-200 ms; ASIO: pilih 512 frame untuk nyanyi). **Lock** opsional, bukan keharusan. Tutup aplikasi berat, pakai **Low spec**, set power plan Windows ke **High performance**, dan matikan **USB selective suspend** untuk port interface. Bila **Auto latency** sudah naik sampai buffer maksimum tapi XR tetap naik, masalahnya ada di driver/USB: coba **SAMPLE RATE 48 kHz** (samakan dengan panel driver/Windows), matikan **Capture inputs** bila tidak dipakai, ganti port USB (langsung, tanpa hub), update driver, atau pakai backend **WASAPI**. |
| Plugin tidak muncul | Tambahkan folder plugin yang benar, jalankan **SCAN VST3 PLUGINS**, cek `JJAudio.log`. Pastikan plugin berformat VST3 64-bit. |
| Plugin aktif tapi channel jadi hening | Cek `JJAudio.log` untuk baris *Insert auto-bypassed* / *Plugin prepare failed*, lalu bypass plugin tersebut dan laporkan nama pluginnya. Audio utama tetap jalan karena insert yang error otomatis dimatikan. Untuk instrument, pakai baris **KEYS** pada strip; bila tetap senyap, cek rack/patch plugin dan uji dengan `--probe-plugin ... editor` atau `... midi`. |
| Plugin *missing* saat buka project | Pasang kembali plugin atau arahkan folder scan ke lokasi plugin. |
| Audio tidak mau start | Lihat pesan **Last error** dan `JJAudio.log`; pastikan device tidak dipakai eksklusif oleh aplikasi lain. Interface yang dicabut otomatis diganti default Windows. |
| Jendela terlalu besar/kecil | Hapus atau ubah `settings.json` (`windowW`, `windowH`), atau resize lalu tutup aplikasi. |

Log ada di `JJAudio.log` di samping `.exe`. Sertakan log tersebut jika melaporkan
masalah.

---

## 10. Selftest

Untuk memeriksa instalasi tanpa membuka GUI:

```bat
JJAudio.exe --selftest
```

Hasil ditulis ke `selftest-result.txt` dan `JJAudio.log`. Tes mencakup
UTF-8/base64/JSON, simpan-muat project dan setelan, semua efek bawaan
(instantiate/prepare/process/state), enumerasi WASAPI, serta jalur sinyal engine:
monitoring input live (mono→stereo), meter track, mute, master mute, send ke bus,
bus kembali ke master, **send antar-bus (FX 1 → FX 2) + proteksi loop feedback**,
**send antar-track (track → track, pre/post fader, self/loop, pembersihan saat track
dihapus)**, **output bus ke bus lain + fallback saat loop**, **GAIN/trim sebelum
insert pada bus dan master**, round-trip bus send
dan **warna channel** di project, routing track→bus, isolasi solo, **master test
tone pasca-graph**, dan **input stereo/mono physical L/R**. Tes juga mencakup
**scene memory**: jumlah slot, round-trip nama/channel/fader/route/send/bypass
insert di `.pmx`, pemulihan mix, dan pembuangan routing basi saat recall.

Untuk ikut menguji instantiate/process plugin VST3 dan round-trip insert
pihak ketiga di project:

```bat
set PM_SELFTEST_PLUGINS=1
JJAudio.exe --selftest
```

Beberapa plugin pihak ketiga bisa menampilkan dialog saat pertama dimuat; tes ini
karena itu tidak dijalankan secara default.

Tes regresi host VST2 lama (plugin uji `fake_vst2.dll` dibuat otomatis saat
build). VST2 tidak lagi tampil di UI, tetapi jalur lama tetap diuji:

```bat
build\vst2_passthrough_test.exe build\fake_vst2.dll
```

Tes ini memastikan sinyal benar-benar masuk ke plugin dan keluar kembali
(`OK: VST2 passthrough, in=… out=…`), sehingga bug "plugin menyala → audio mati"
tidak bisa muncul lagi tanpa terdeteksi.

Mode diagnostik tambahan:

```bat
JJAudio.exe --devices
```

Menulis `devices.txt`: semua output/input WASAPI, ID, jumlah channel, sample
rate, perangkat default Windows, pilihan aplikasi, daftar driver ASIO, channel
ASIO, dan hasil membuka stream audio (termasuk pasangan output ASIO yang aktif).
Berguna untuk memastikan output fisik (bukan virtual) yang dipakai.

```bat
JJAudio.exe --smoke
```

Merender seluruh halaman (MIXER, I/O, PLUGINS) selama
beberapa frame lalu keluar; menulis `gui-smoke.txt` bila tidak ada error.

```bat
JJAudio.exe --scan
```

Menjalankan scan plugin penuh dengan `settings.json` yang ada (termasuk worker
terisolasi) lalu menulis `scan-report.txt`: status, jumlah plugin, dan daftar
nama/vendor/path. Cocok untuk memeriksa plugin mana yang dilewati tanpa membuka
GUI.

```bat
JJAudio.exe --probe-plugin vst3 "C:\...\Plugin.vst3" "<classId>" probe.txt
JJAudio.exe --probe-plugin vst3 "C:\...\Plugin.vst3" "<classId>" probe.txt editor
JJAudio.exe --probe-plugin vst3 "C:\...\Plugin.vst3" "<classId>" probe.txt midi
JJAudio.exe --probe-plugin vst2 "C:\...\Plugin.dll" - probe.txt
```

Menguji satu plugin di proses terpisah: instantiate, prepare 48 kHz/512 frame,
lalu proses satu blok stereo. Hasil `OK` atau pesan error ditulis ke
`probe.txt`. Jika plugin crash, file tetap berisi
`crash during prepare/process` beserta layout I/O plugin (jumlah channel,
flags, parameter), jadi plugin bermasalah bisa diisolasi tanpa membuka GUI.

Tambahkan argumen `editor` untuk hanya menguji pembuatan editor view:
hasilnya `OK  editor: OK 739x266` atau
`FAIL editor: createView returned null`. Ini cara cepat memeriksa plugin yang
membuka tetapi menampilkan *"Plugin has no editor view"*. Di belakang hasil
`OK`/`FAIL` ikut dicetak ringkasan `[N in / N out, X/Y buses, N params,
ctl=...]`; jumlah parameter `0` hampir selalu berarti controller belum
terhubung dengan benar.

Argumen `midi` menguji jalur instrument secara offline: plugin disiapkan, satu
note MIDI dikirim, lalu 48 blok audio dirender dan peak-nya diukur. Hasilnya
misalnya `OK  midi peak=0.20138`. Ini membuktikan note benar-benar mencapai
plugin dan menghasilkan suara. Untuk **Reason Rack Plugin**, rack harus memuat
device/patch bersuara; rack kosong menghasilkan `midi peak=0.00000` walaupun
host sudah mengirim note dengan benar.

---

## 11. Batasan versi ini

- Windows Audio / WASAPI **shared mode** dan **ASIO 64-bit**; ASIO memakai driver
  bawaan interface, WASAPI dipakai sebagai fallback otomatis.
- Tidak ada capture loopback endpoint Windows. Backing musik wajib lewat
  VB-Cable/line-in yang dipilih sebagai input track.
- Belum ada export audio, automation, input MIDI hardware/eksternal, sidechain,
  dan PDC. Rekam WAV 32-bit float sudah tersedia lewat tombol **REC**.
- **Undo/redo** mencakup perubahan struktur project (tambah/hapus/pindah track,
  bus, FX, insert, rename, reset fader, dan sebagainya), perubahan
  fader/GAIN/PAN/send, serta **STORE/RECALL/RENAME/CLR scene**, maksimal **128
  langkah**. Satu kali drag fader/knob
  dihitung sebagai **satu langkah undo** (diambil saat drag mulai dan disimpan
  saat tombol dilepas), bukan per frame. Urutan
  visual track dan bus bisa diubah dengan drag strip ke posisi mana pun; ID
  routing dan index bus tidak ikut berubah.
- **Scene memory** hanya memanggil keputusan mixing track dan bus. Master,
  output device, nama/warna channel, status hidden, record arm, dan parameter
  plugin tidak ikut di-recall.
- Belum ada arrangement/timeline: transport strip adalah jam sesi dan referensi
  tempo, bukan playhead lagu.
- Plugin 32-bit tidak didukung.
- Build belum ditandatangani secara digital (SmartScreen bisa menampilkan
  peringatan saat pertama dijalankan).

---

## 12. Catatan desain UI

Tema mixer bisa dipilih di menu **View > Theme**:

- **Default JJ Audio** (default) — permukaan hampir hitam dengan teks abu-abu lembut. Tidak
  ada aksen oranye di chrome; indikator level track tetap hijau, lalu
  kuning/merah saat mendekati clip. Logo asli dan wordmark **JJ** oranye tetap
  tampil.
- **Dark** — palet hitam pekat dengan border sangat tipis (menggantikan tema
  Gradient yang dihapus).
- **Light** — paper gray dengan teks hampir hitam dan border abu-abu.
- **Blue** — chrome navy tua dengan panel biru baja, teks es biru,
  dan aksen azure. Meter tetap hijau → kuning → merah seperti tema Default JJ Audio.
- **Rainbow** — dasar gelap dengan aksen warna yang berganti perlahan (siklus
  hue sekitar 12 detik) agar tampilan terasa hidup.
- **Background** — memakai warna khusus atau gambar latar yang dipilih pengguna.
  Mode warna dan mode gambar bersifat terpisah sejak v1.0.142; atur lewat
  **Set background colour...**, **Set background image...**, dan **Clear
  background image** pada submenu yang sama.

Pilihan disimpan di `settings.json` dan langsung diterapkan tanpa restart. Slider
**BRIGHTNESS** (60-140%) ada di halaman **I/O**. Warna channel yang dipilih lewat
swatch atau color picker dipakai apa adanya, tidak diredupkan menurut tema. Area
"hardware" (groove fader, cap, meter) tetap gelap; meter memakai skala hijau →
kuning → merah di semua tema.

Warna tema **Dark** (default):

| Bagian | Warna |
| --- | --- |
| Background | `#060606` |
| Panel / kartu | `#0E0E0E` |
| Panel sekunder | `#141414` |
| Toolbar / transport | `#1E1E1E` |
| Border | `#303030` |
| Teks | `#CBCBCB` |
| Teks sekunder | `#8A8A8A` |
| Channel strip | `#0E0E0E` |
| Insert chip | `#161616` |
| Send chip | `#121212` |
| Fader well / meter | `#020202` |
| Master / mix strip | `#141414` |
| Aksen | abu-abu `#BABABA` (khusus logo: oranye `#D9541E`) |

Warna tema **Blue**:

| Bagian | Warna |
| --- | --- |
| Background | `#080E1C` |
| Panel / kartu | `#0E182C` |
| Panel sekunder | `#14213A` |
| Toolbar / transport | `#1C2D4A` |
| Border | `#2E486E` |
| Teks | `#D6E3F5` |
| Teks sekunder | `#8BA3C4` |
| Channel strip | `#0B1426` |
| Insert chip | `#14223A` |
| Send chip | `#101C32` |
| Fader well / meter | `#040914` |
| Master / mix strip | `#121E34` |
| Aksen | azure `#60A5FA` (khusus logo: oranye `#D9541E`) |

Warna tema **Light**:

| Bagian | Warna |
| --- | --- |
| Background | `#E8E8E8` |
| Panel / kartu | `#F5F5F5` |
| Panel sekunder | `#EEEEEE` |
| Toolbar / transport | `#DCDCDC` |
| Border | `#BCBCBC` |
| Teks | `#202020` |
| Teks sekunder | `#646464` |
| Channel strip | `#F6F6F6` |
| Insert chip | `#EAEAEA` |
| Send chip | `#F0F0F0` |
| Fader well / meter | `#D6D6D6` |
| Master / mix strip | `#ECECEC` |
| Aksen | abu-abu tua `#303030` (khusus logo: oranye `#D9541E`) |

Tata letak mengikuti bahasa desain DAW modern dengan chrome gelap:

- **Menu bar**: logo JJ Audio di pojok kiri, lalu **File, Edit, Track, Event,
  Setup, Transport, View, Help** di dalam satu kotak ber-border. Menu audio lama
  kini disatukan di **Setup**, dan tidak ada menu top-level **Session** atau
  **Audio**. Menu **View** memuat **Theme**, **Quick Start Guide**, Inserts,
  Sends, Hidden Channels, dan **Expand/Collapse All Insert Racks**. Menu bar dan
  isi popup memakai font 17,5 px. Status engine, **CPU**, dan **XR** berada di
  kotak kecil di kanan menu bar.
  Logo di-embed ke executable dari `assets/logo.png` (`src/LogoData.h`), jadi
  folder portable tetap tidak membutuhkan file gambar tambahan. Logo berwarna
  asli dipakai di semua tema, dan wordmark di top bar memakai **JJ** oranye serta
  **AUDIO** putih. Ikon aplikasi untuk title
  bar, taskbar, dan shortcut Windows di-embed dari `assets/JJAudio.ico` lewat
  resource `.rc`, jadi tidak ada file ikon terpisah di folder portable.
- **Tab bar**: MIXER / I/O / PLUGINS dengan garis aksen di bawah tab aktif.
- **Transport strip** (menempel di paling bawah jendela): tombol ikon **STOP**,
  **PLAY/PAUSE**, **LOOP**, dan **REC**, dilanjutkan readout **POS**, lalu
  **grafik aktivitas** (ruler detik + waveform master bergulir, hijau saat play
  dan merah saat record) dengan badge **PLAY/REC**, lalu lampu status berkedip
  STOPPED / PLAYING / PAUSED / RECORDING, meter **OUT**, dan ticker JONGJAVA.
  Tombol RZ dan CLICK sudah dihapus dari baris ini; readout POS menampilkan timer
  elapsed yang berjalan saat PLAY maupun REC, dan klik readout tersebut untuk
  mengnolkan timer. Readout **BPM** dan **SIG** sudah dihapus dari baris record;
  tempo dan time signature diatur lewat menu **Transport**. Saat merekam ikon
  REC berkedip merah dan badge REC tampil di grafik.
- **Putar ulang rekaman**: menu **Transport > Play Last Recording** memuat file
  WAV terakhir dari folder `recordings` ke track yang sedang dipilih (atau track
  pertama; jika belum ada track, dibuat track baru bernama `REC`). Tombol **PLAY**
  lalu memutar file tersebut lewat track itu, mengikuti **PAUSE/STOP/LOOP**.
  Audio rekaman ditambahkan di atas input live track yang bersangkutan; track
  baru `REC` tidak punya input live, jadi tidak ada feedback. Klik **POS** atau
  tombol **STOP** mengulang dari awal, dan membuka project lain melepaskan
  rekaman yang dimuat.
- **Status bar**: hanya peringatan, terutama chip kuning **PLUGIN AUTO-BYPASS**
  bila ada insert yang dimatikan otomatis. Info sample rate, latency, dan
  input/output ada di baris transport. Di kanan menu bar, **CPU** adalah
  persentase pemakaian proses JJ Audio (sampel ~1 detik, dibagi jumlah core
  logikal; 0% saat engine mati) dan **XR** menghitung blok yang overrun/terlewat
  pada burst terakhir (hilang setelah 10 detik tenang; klik untuk reset).
- **I/O** memakai satu kartu minimal: DEVICE TYPE, OUTPUT/INPUT (atau ASIO DRIVER
  + OUTPUT PAIR), BUFFER, BRIGHTNESS, OPTIONS (termasuk **Eco inserts**), lalu
  tombol APPLY dan TEST TONE. Profil performa dipilih otomatis dari perangkat,
  tanpa menu PERFORMANCE. Tidak ada baris THEME; pilihan tema ada di
  **View > Theme**. Tidak ada tabel channel.
- **Channel strip** bergaya konsol: bekas *name plate* atas sudah dihapus,
  sehingga tidak ada kotak kosong di kepala strip. Plate berwarna berisi nomor
  dan nama channel dengan font besar kini berada tepat di bawah fader/readout
  dB, diikuti divider halus, kotak **INSERTS** dan **SENDS** terpisah dengan
  header ber-border, chip insert beraksen warna channel, groove fader gelap
  dengan cap metal lebar bergaris tengah warna channel, dan layar dB cekung.
  Klik kanan area bekas plate atas, plate bawah, atau chip overview untuk
  mengganti warna channel (swatch atau color picker); semua aksen ikut berubah.

Hal-hal yang membuat mixer mudah dipahami:

- Panduan **Quick Start** muncul sekali dan bisa dibuka lagi lewat menu **View**
  atau **Help**.
- Strip status audio + nama output + status AUDIO ON/OFF selalu terlihat.
- Output virtual memunculkan peringatan; default Windows yang virtual otomatis
  dialihkan ke output fisik.
- **TEST OUTPUT** membuktikan device berbunyi tanpa tergantung routing track.
- Hanya insert/send yang aktif yang ditampilkan. ALL/LESS sudah dihapus; gunakan
  **View > Expand All Insert Racks** / **Collapse All Insert Racks**. Insert bisa
  digeser dengan tahan+seret atau lewat menu klik kanan tanpa kehilangan setting
  plugin. Hapus insert/send juga lewat menu klik kanan.
- Input track (atau badge **IN SUM** pada bus) dan tujuan output (MASTER/bus) di
  baris routing bawah terlihat langsung di strip. Tidak ada tombol kecil MON,
  `B` (bypass), `x` (hapus insert/send), atau `P` (pre-fader) lagi.
- Channel strip tidak punya kotak nama di atas lagi. Plate bernomor dan
  berwarna plus nama lengkap berfont besar ada di bawah fader. **Double-click
  langsung pada plate itu** untuk mengganti nama; kolom edit muncul di tempat
  yang sama. Area bekas plate atas (tak terlihat) dan **Rename channel** di menu
  klik kanan juga tetap bisa dipakai.
- Background strip memakai gradasi vertikal tipis supaya tidak terlihat datar.
- Meter output master dan ticker JONGJAVA ada di baris transport; indikator CLIP
  ada di master strip.

Jika ada detail visual yang berbeda dari yang Anda inginkan (urutan tombol,
warna, ukuran strip, penempatan meter, dsb.), jelaskan bagian yang perlu diubah
agar bisa disesuaikan.

---

## 13. Versi, version control, dan rilis

Sejak versi **1.0.0** proyek ini memakai Git. Nomor versi disimpan di file
`VERSION` (format `MAJOR.MINOR.PATCH`) dan dipakai otomatis oleh CMake untuk
metadata `JJAudio.exe`, jadi versi yang terlihat di Properties Windows selalu
sama dengan versi rilis. Nomor yang sama juga tampil di dialog **About** dengan
awalan `v` (mis. `v1.0.1`), yang dibuka lewat **Help → About JJ Audio**. Tombol
`?` di kanan atas sudah tidak ada.

Setiap perubahan cukup dirilis dengan satu perintah:

```powershell
.\scripts\new-version.ps1 -Bump patch -Message "perbaikan area klik strip"
```

Yang dilakukan skrip:

1. menaikkan `VERSION` (`patch` / `minor` / `major`),
2. build ulang `JJAudio.exe` dan menyalinnya ke `dist\JJAudio`,
3. menjalankan `--selftest` dan `--smoke`,
4. menyalin `JJAudio.exe`, `README.md`, dan `RELEASE.txt` (ukuran + hash
   SHA-256) ke `versions\vX.Y.Z\`, lalu memperbarui `versions\latest\` dengan
   isi yang sama,
5. menambah entri di `CHANGELOG.md`,
6. commit semua perubahan ke Git dan membuat **dua** tag: `vX.Y.Z` (tetap) dan
   `latest` (selalu dipindah ke rilis terbaru).

Tingkat kenaikan: `patch` untuk perbaikan kecil, `minor` untuk fitur baru,
`major` untuk perubahan besar yang tidak kompatibel.

**Melihat versi lama**

- Source: `git log --oneline`, `git show v1.0.0`, `git checkout v1.0.0`, atau
  `git checkout latest` untuk source rilis terbaru.
- Binary: folder `versions\`; setiap rilis menyimpan exe-nya sendiri sehingga
  build lama tidak pernah tertimpa. `versions\latest\JJAudio.exe` selalu berisi
  build terbaru (salinan biasa, bukan symlink, jadi aman di-zip atau dipindah).
- `build\`, `dist\`, dan `versions\` tidak dimasukkan ke Git supaya repo tetap
  ringan; seluruh riwayat source tetap tersimpan di Git.

Opsi lain: `-Bump minor`, `-NoBump` (rebuild versi yang sama), `-SkipBuild`,
`-SkipTests`, dan `-NoTag`.

---

## 14. Build dari source (opsional)

Pemakaian normal tidak memerlukan compiler. Untuk mengembangkan:

- CMake 3.20+, Ninja, dan MinGW-w64 GCC (C++20).
- Dear ImGui dan header `pluginterfaces` VST3 sudah disertakan di
  `third_party/`.

```bat
cmake -S . -B build -G Ninja -DCMAKE_BUILD_TYPE=Release ^
  -DCMAKE_CXX_COMPILER=<path>\g++.exe ^
  -DCMAKE_MAKE_PROGRAM=<path>\ninja.exe
cmake --build build
```

Hasil build otomatis disalin ke `dist\JJAudio\JJAudio.exe`. Versi diambil dari
file `VERSION`; ubah file itu (atau pakai `scripts\new-version.ps1`) sebelum
build bila ingin nomor versi baru.

---

## 15. Kredit

- **Contributor / pembuat:** 🟠 <span style="color:#E67E22">**JongJava**</span>
- **Kontributor:** 🟠 <span style="color:#E67E22">**Mas Khairil**</span>
- **Kontributor:** 🟠 <span style="color:#E67E22">**xdjgassanov**</span>
- **Kontributor:** 🟠 <span style="color:#E67E22">**DAYAT**</span>
- **Kontributor:** 🟠 <span style="color:#E67E22">**Bastiyan D Fals**</span>
- **Kontributor:** 🟠 <span style="color:#E67E22">**~KING~**</span>
- [Dear ImGui](https://github.com/ocornut/imgui) — antarmuka.
- Header VST3 `pluginterfaces` — Steinberg.
- Semua komponen lain ditulis untuk proyek ini.

trigger pages build
