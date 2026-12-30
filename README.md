<div align="center">

<img src="./docs/banner.svg" alt="Video Maker Studio Banner" width="100%" />

<br />
<br />

**Studio produksi video vertikal (`1080×1920`) berbasis kode untuk Instagram Reels & Story.**  
Ubah audio lagu, lirik, atau rekaman mentah menjadi konten visual *beat-synced*, interaktif, dan siap unggah dengan **Remotion**, **React**, **Three.js**, analisis **FFT/BPM**, dan mastering **FFmpeg BT.709**.

<br />

![Format 9:16](https://img.shields.io/badge/Canvas-1080×1920%20(9%3A16)-141016?style=for-the-badge&labelColor=0B0A0D&color=E8283B)
![Remotion](https://img.shields.io/badge/Remotion-4.x-141016?style=for-the-badge&logo=react&logoColor=FFB038&labelColor=0B0A0D&color=271C20)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-141016?style=for-the-badge&logo=typescript&logoColor=FFB038&labelColor=0B0A0D&color=271C20)
![Three.js](https://img.shields.io/badge/Three.js-3D%20Cel--Shaded-141016?style=for-the-badge&logo=threedotjs&logoColor=F6F2EB&labelColor=0B0A0D&color=271C20)
![FFmpeg](https://img.shields.io/badge/FFmpeg-H.264%20BT.709-141016?style=for-the-badge&logo=ffmpeg&logoColor=22C55E&labelColor=0B0A0D&color=271C20)
![Ready Videos](https://img.shields.io/badge/Ready%20Reels-23%20MP4-141016?style=for-the-badge&labelColor=0B0A0D&color=FFB038)

<br />

[Galeri Gaya](#galeri-gaya-visual) •
[Engine Template](#engine-template-konten) •
[Pipeline Produksi](#arsitektur-pipeline-content-maker) •
[Katalog Download](#katalog-video-siap-download) •
[Quick Start](#quick-start--workflow-produksi) •
[Safe Zone & Mastering](#standar-safe-zone--mastering)

</div>

---

## Galeri Gaya Visual

Setiap konten diproduksi menggunakan gaya visual yang dibedakan agar *feed* Instagram tetap segar, langsung menangkap *hook* di 2 detik pertama, dan tetap aman di dalam area layar ponsel.

<table>
  <tr>
    <td align="center" width="25%">
      <a href="https://raw.githubusercontent.com/KingVolveyRAY/Video-Maker/main/moth-to-a-flame-interactive-pov/Moth-To-A-Flame-Interactive-POV-IG.mp4">
        <img src="./docs/previews/01-interactive-pov.jpg" alt="Interactive 3AM Phone POV" width="100%" />
      </a>
      <br />
      <b>Webtoon Story + 3AM POV</b><br />
      <sub><i>Moth To A Flame</i> (18 Babak Cepat)</sub>
    </td>
    <td align="center" width="25%">
      <a href="https://raw.githubusercontent.com/KingVolveyRAY/Video-Maker/main/negoro-angin-lagu-jadi-cerita/Negoro-Angin-Lagu-Jadi-Cerita-IG.mp4">
        <img src="./docs/previews/02-2d-storytelling.jpg" alt="2D Character Storytelling" width="100%" />
      </a>
      <br />
      <b>2D Story &amp; Karaoke</b><br />
      <sub><i>Negoro Angin</i> (Delft-Frost LDR)</sub>
    </td>
    <td align="center" width="25%">
      <a href="https://raw.githubusercontent.com/KingVolveyRAY/Video-Maker/main/pesawat-futuristic-indonesia/Keraton-Langit-Nusantara-2099-IG.mp4">
        <img src="./docs/previews/03-3d-celshaded.jpg" alt="3D Cel-Shaded Sci-Fi" width="100%" />
      </a>
      <br />
      <b>3D Cel-Shaded Sci-Fi</b><br />
      <sub><i>Keraton Langit 2099</i> (Three.js + TTS)</sub>
    </td>
    <td align="center" width="25%">
      <a href="https://raw.githubusercontent.com/KingVolveyRAY/Video-Maker/main/Merry-Christmas-Music-UI-IG-60fps.mp4">
        <img src="./docs/previews/04-music-ui.jpg" alt="Music UI 60 FPS" width="100%" />
      </a>
      <br />
      <b>Music UI &amp; FFT 60 FPS</b><br />
      <sub><i>Merry Christmas</i> (Multi-UI AE Style)</sub>
    </td>
  </tr>
</table>

---

## Engine Template Konten

Repository ini berfungsi sebagai **modular content maker**: setiap folder proyek adalah *template* mandiri yang bisa langsung di-*preview*, di-*clone*, diganti audio/lirik, dan dirender ulang untuk lagu atau cerita baru.

| Mode / Engine | Karakter Visual & Hook | Ritme & Audio Sync | Contoh Project Aktif |
| :--- | :--- | :--- | :--- |
| **1. HyperFrames + Remotion Hybrid Commercial Engine (60 FPS)** | Perpaduan nyata **HyperFrames (GSAP UI presisi)** + **Remotion (Tabel Periodik 18-kolom interaktif, logo atom Bohr tiap unsur, 3D Voxel Arsitektur Logo "A" resmi Google Antigravity, & komposit master 60 FPS)** lengkap dengan skrip `build-hybrid.ps1` dan **61 hit CC0 Studio SFX (`cinema-sfx-vfx`)**: logo resmi *Google Antigravity* + *Google Gemini* di galeri porselen -> `"Dari Gemini 3.8"` -> kamera zoom satu-per-satu ke seluruh **5 unsur model resmi di Tabel Periodik (`1 H Hydrogen`, `18 Ar Argon`, `6 C Carbon`, `10 Ne Neon`, `2 He Helium TERBARU`)** -> *Antigravity Orchestrator UI* 5-model + *mechanical keyboard CC0* -> patung 3D *Isometric Voxel* + logo resmi *Remotion* -> *Dual Pipeline Studio* (logo resmi *HyperFrames + Remotion + Antigravity*) -> *finale* 5 kartu periodik + *seamless porcelain loop* | 60 FPS CFR (`1920×1080`, `0` anomali frame), 12-band FFT + 61 hit CC0 studio SFX dalam satu *beat-grid*, reusable untuk segala konten produk & komersial | [`antigravity-evolution-hybrid/`](./antigravity-evolution-hybrid/) |
| **2. Motion Editorial Visual Explainer (HyperFrames 60 FPS)** | Video *visual explainer* 9:16 ala majalah/Vox berbasis **HyperFrames + GSAP**, palet *warm editorial paper -> deep midnight indigo* (`00:00 WIB`), gerhana melingkar, grafik dB kebisingan, kurva otak sirkadian *draw-on*, piringan hitam berputar, & audio Rhodes sintetis | 60 FPS CFR lulus `hyperframes check --safe-zone reels` (`0` error, `0` warning, `30/30` WCAG AA) | [`midnight-music-explainer-hyperframes/`](./midnight-music-explainer-hyperframes/) |
| **3. Real-Time UI Redline Motion Frames (unslop + HyperFrames 60 FPS)** | Transformasi UI *Before -> After* real-time berbasis **`unslop` + `story.mjs` + HyperFrames GSAP** (kredit CC BY 4.0 `@heydamir`) dalam 6 *motion frames* dinamis: *hook* pin redline, *macro zoom-pan* audit & pengukuran piksel (`26px -> 16px`), HUD step progress 4 tahap, pengurasan glow ungu ke *graphite*, tirai geser *Before vs After*, & *outro* kartu titanium + grafik kurva halus | 60 FPS CFR lulus `hyperframes check --safe-zone reels` (`0` error, `0` warning, `19/19` WCAG AA) + audio klik & synth 120 BPM | [`unslop-ui-transformation-story/`](./unslop-ui-transformation-story/) |
| **4. Javanese Botanical Conservatory & Sunset Joglo Folk-Anime (60 FPS)** | 100% animasi vektor/kode Remotion murni palet *botanical pine, velvet dahlia crimson, marigold lantern & terracotta*, karakter **Banyu & Dahlia** (+ siluet *dekne*), rumah kaca pagi, jendela hujan, kompas split-screen `MAJU vs MUNDUR`, kubah siang-malam, lentera sungai, bukit senja, pendopo koplo FFT 12-band, pintu *gebyok* terbuka, & genggaman tangan | 60 FPS *cubic dissolve* 39-frame (`0,65s`), 12-band FFT 60 FPS, 14 babak kontinu tanpa jeda diam, karaoke Jawa + terjemahan | [`dahlia-lagu-jadi-cerita/`](./dahlia-lagu-jadi-cerita/) |
| **5. Malibu Midnight-to-Dawn Dream-Pop Anime (60 FPS)** | 100% animasi vektor/kode Remotion murni palet *pacific indigo, Malibu rose & coastal cyan*, karakter **Reno & Maya**, split-screen tidur telepon `03:42 AM`, nyetir sunset *Pacific Highway*, jam pasir neon, aurora, & kaset berputar | 60 FPS *cubic dissolve* 39-frame (`0,65s`), 12-band FFT 60 FPS, 14 babak hidup tanpa jeda diam | [`lany-stuck-dream-pop-story/`](./lany-stuck-dream-pop-story/) |
| **6. XO Trilogy Noir Handcrafted Anime (60 FPS)** | 100% animasi vektor/kode Remotion murni (*obsidian, silver moonlight, champagne gold & velvet crimson*), karakter **Liam & Elena**, studio basement MIDI, split-screen `Then & Now`, hujan malam 60 FPS, turntable vinyl berputar, & *bilingual karaoke* | 60 FPS *cubic dissolve* 42-frame (`0,70s`), 12-band FFT 60 FPS, animasi kedip, air mata & gerak jalan murni | [`same-old-song-noir-story/`](./same-old-song-noir-story/) |
| **7. Retro 80s School Notebook & Chalkboard Pop (60 FPS)** | Palet *papan tulis hijau kapur, kertas bergaris spiral & koridor sore*, karakter seragam *Putih Abu-Abu* **Budi & Sinta**, parade animasi *Semut Merah*, *Surat Lipat*, bendera Merah Putih, & Polaroid `Angkatan '87` | 60 FPS *cubic dissolve* 39-frame (`0,65s`), 12-band FFT 60 FPS, 12 babak nostalgia tanpa jeda diam | [`kisah-kasih-di-sekolah-story/`](./kisah-kasih-di-sekolah-story/) |
| **8. Sunlit Botanical Storybook & Scrapbook (60 FPS)** | Palet *warm ivory paper, sage eucalyptus & sunlit honey gold*, karakter **Arya & Kina**, bubble *Request Penonton*, payung kuning hujan ke padang rumput cerah, stempel lilin `SAH!` | 60 FPS *cubic dissolve* 39-frame (`0,65s`), 12-band FFT 60 FPS, 13 babak hangat tanpa jeda diam | [`akad-payung-teduh-story/`](./akad-payung-teduh-story/) |
| **9. 90s Lofi Golden-Hour R&B Anime (60 FPS)** | Palet *sunset peach, velvet plum & amber gold*, karakter **Nadia & Dion**, camcorder analog, alarm interaktif *Don't Snooze*, *droptop highway ride*, & piringan vinyl | 60 FPS *silky dissolve* 42-frame (`0,70s`), 12-band FFT 60 FPS, 14 babak cepat tanpa jeda diam | [`snooze-sza-lofi-story/`](./snooze-sza-lofi-story/) |
| **10. Webtoon Editorial Story + Interactive POV** | Karakter bergaya *Webtoon / Anime Editorial* (**Sera, Bima, Raka**) dengan *crimson-amber rim light* dipadukan UI melayang (*IG Poll*, *Split-Screen Call*, *Hidden Polaroid*, *Unsent Draft*, *Dual ECG*) | Transisi cepat tiap 3–8 detik tanpa jeda diam, 12-band FFT per frame sinkron 120 BPM | [`moth-to-a-flame-interactive-pov/`](./moth-to-a-flame-interactive-pov/) |
| **11. 2D Character Storytelling** | Ilustrasi karakter 2D bercerita lintas babak kontinu tanpa *jump cut*, karaoke per kata + terjemahan Indonesia | Kamera & partikel kontinu berbasis `globalSec`, transisi *cubic dissolve* | [`negoro-angin-lagu-jadi-cerita/`](./negoro-angin-lagu-jadi-cerita/), [`kota-ini-tak-sama-tanpamu-lagu-jadi-cerita/`](./kota-ini-tak-sama-tanpamu-lagu-jadi-cerita/) |
| **12. 3D Cel-Shaded Cinema** | Mecha & pesawat tempur 3D bergaya anime/cel-shaded di `@remotion/three`, *voice acting* multi-karakter TTS, skor orkestra | *Camera rig* sinematik + subtitle drama layar lebar | [`pesawat-futuristic-indonesia/`](./pesawat-futuristic-indonesia/) |
| **13. 35mm Anamorphic Montage** | *Velocity edits*, *dynamic letterbox*, panel triptych 2/3 layar, dan *beat-locked cuts* dari rekaman asli | 60 FPS *beat-locked* dengan inspeksi CFR & rotasi `ffprobe` | [`arak-arakan-wisudawan-cinematic/`](./arak-arakan-wisudawan-cinematic/) |
| **14. 3D Memory Gallery & Optical VFX Recap (60 FPS)** | Shader optik OpenCV/NumPy + Remotion: lensa cembung LED RGB + bokeh lingkaran + *22-sample radial zoom blur*, ruangan sudut V 3D ungu studio dengan **24 layar video bergerak yang menyala berurutan (*staggered ignition*) + *270° temporal shutter motion blur*** & 8 layar bokeh depan, ditutup **gelombang *rolling-shutter* `L->M->R` 282 perpindahan kolom (22,8 flip/detik)** + *chromatic aberration* bass & outro bokeh melingkar `Thank YOU` | 60 FPS mulus, *frame-accurate rolling-shutter wave* (`282` perpindahan kolom sinkron ketukan audio) | [`recap-2026-in-frames/`](./recap-2026-in-frames/) |
| **15. Music UI & 3D Kinetic Type** | *Dark ↔ Light* player ala After Effects, piringan hitam berputar, *3D Code-Editor* dengan equalizer spektrum | 30 / 60 FPS real-time FFT visualizer | [`merry-christmas-music-ui/`](./merry-christmas-music-ui/), [`die-for-you-typography/`](./die-for-you-typography/) |

---

## Arsitektur Pipeline Content Maker

Setiap video baru melewati 5 tahap terukur agar hasil akhirnya tajam di layar HP, tidak memiliki frame yang loncat, dan ukurannya tetap ramah GitHub (`< 45 MB`).

```mermaid
flowchart LR
    A["1. Media Pre-Flight\nffprobe + BPM + 12-Band FFT"] --> B["2. Storyboard & Hook\nCut Klimaks + Cue Lirik/ms"]
    B --> C["3. Scene Engine\nRemotion + React + Three.js"]
    C --> D["4. Visual QA Gate\nStills + Strip Transisi + Lint"]
    D --> E["5. IG & GitHub Mastering\nH.264 High · BT.709 · +faststart"]
```

- **Analisis Audio Real-Time:** Ekstraksi BPM, energi RMS, dan spektrum 12-band FFT per frame langsung dari file audio asli sehingga equalizer, api, detak ECG, dan *camera punch* bergerak mengikuti *kick drum* asli.
- **Zero-Jump Motion Architecture:** Seluruh gerak kamera, salju/bara api, dan transisi dihitung dari `globalSec` kontinu + *overlap tail buffer* dan diperiksa dengan *motion flicker linter* sebelum render penuh.
- **Pre-Render Visual QA Gate:** Sebelum merender ribuan frame, 8–12 frame kunci dari setiap babak plus strip transisi 7-frame dirender dan dicek secara visual untuk menghindari teks terpotong, *orphan word*, atau tabrakan UI.

---

## Katalog Video Siap Download

Seluruh file di bawah sudah melalui normalisasi `H.264 High Profile`, `yuv420p`, warna `BT.709`, `+faststart`, dan audio stereo `AAC 48 kHz`.

| # | Judul & Link 1-Tap Download (Langsung ke HP) | Engine / Gaya Visual | Durasi | FPS | Ukuran |
| :-: | :--- | :--- | :-: | :-: | :-: |
| 1 | **[⬇️ Konten-Jahim-Informatics-UIN-60fps.mp4](https://raw.githubusercontent.com/KingVolveyRAY/Video-Maker/main/konten-jahim-uin/Konten-Jahim-Informatics-UIN-60fps.mp4)** | HIMTI Teknik Informatika UIN Jakarta 3D Whip-Pan Cutout Collage + Directional Motion Blur + Seamless Loop (16:9, 60 FPS) | 10.0 dtk | 60 | 10.2 MB |
| 2 | **[⬇️ Antigravity-2.0-Evolution-Hybrid-60fps.mp4](https://raw.githubusercontent.com/KingVolveyRAY/Video-Maker/main/antigravity-evolution-hybrid/Antigravity-2.0-Evolution-Hybrid-60fps.mp4)** | Google Antigravity Periodic Table v3 (`H · Ar · C · Ne · He Helium` Satu-per-Satu): Hybrid HyperFrames + Remotion + 61 CC0 SFX (16:9, 60 FPS) | 28.3 dtk | 60 | 11.8 MB |
| 3 | **[⬇️ Midnight-Music-Explainer-IG-60fps.mp4](https://raw.githubusercontent.com/KingVolveyRAY/Video-Maker/main/midnight-music-explainer-hyperframes/Midnight-Music-Explainer-IG-60fps.mp4)** | HyperFrames 9:16 Motion Editorial Visual Explainer (5 Babak, 60 FPS) | 25.0 dtk | 60 | 2.3 MB |
| 4 | **[⬇️ Unslop-UI-Transformation-IG-60fps.mp4](https://raw.githubusercontent.com/KingVolveyRAY/Video-Maker/main/unslop-ui-transformation-story/Unslop-UI-Transformation-IG-60fps.mp4)** | Real-Time UI Redline Motion Frames (`unslop` + HyperFrames 6 Babak, 60 FPS) | 17.0 dtk | 60 | 4.2 MB |
| 5 | **[⬇️ Dahlia-Lagu-Jadi-Cerita-IG-60fps.mp4](https://raw.githubusercontent.com/KingVolveyRAY/Video-Maker/main/dahlia-lagu-jadi-cerita/Dahlia-Lagu-Jadi-Cerita-IG-60fps.mp4)** | Javanese Botanical Conservatory & Sunset Joglo Handcrafted Anime (14 Babak, 60 FPS) | 134.5 dtk | 60 | 36.4 MB |
| 6 | **[⬇️ Recap-2026-In-Frames-60fps.mp4](https://raw.githubusercontent.com/KingVolveyRAY/Video-Maker/main/recap-2026-in-frames/Recap-2026-In-Frames-60fps.mp4)** | 2026 In Frames v3: Optical RGB LED + Radial Zoom Blur + 3D Live Video-Wall + 282-Flip Shutter Wave (16:9, 60 FPS) | 28.1 dtk | 60 | 36.1 MB |
| 7 | **[⬇️ LANY-Stuck-Dream-Pop-Story-IG-60fps.mp4](https://raw.githubusercontent.com/KingVolveyRAY/Video-Maker/main/lany-stuck-dream-pop-story/LANY-Stuck-Dream-Pop-Story-IG-60fps.mp4)** | Malibu Dream-Pop Handcrafted Anime Story (14 Babak, 60 FPS) | 110.0 dtk | 60 | 29.2 MB |
| 8 | **[⬇️ Same-Old-Song-Noir-Story-IG-60fps.mp4](https://raw.githubusercontent.com/KingVolveyRAY/Video-Maker/main/same-old-song-noir-story/Same-Old-Song-Noir-Story-IG-60fps.mp4)** | XO Trilogy Noir Handcrafted Anime Story (12 Babak, 60 FPS) | 108.0 dtk | 60 | 29.0 MB |
| 9 | **[⬇️ Kisah-Kasih-Di-Sekolah-Story-IG-60fps.mp4](https://raw.githubusercontent.com/KingVolveyRAY/Video-Maker/main/kisah-kasih-di-sekolah-story/Kisah-Kasih-Di-Sekolah-Story-IG-60fps.mp4)** | Retro Putih Abu-Abu '87 Storybook + Request Penonton (12 Babak, 60 FPS) | 81.0 dtk | 60 | 25.3 MB |
| 10 | **[⬇️ Akad-Payung-Teduh-Story-IG-60fps.mp4](https://raw.githubusercontent.com/KingVolveyRAY/Video-Maker/main/akad-payung-teduh-story/Akad-Payung-Teduh-Story-IG-60fps.mp4)** | Sunlit Botanical Storybook + Request Penonton (13 Babak, 60 FPS) | 84.0 dtk | 60 | 22.5 MB |
| 11 | **[⬇️ Snooze-Lofi-Story-IG-60fps.mp4](https://raw.githubusercontent.com/KingVolveyRAY/Video-Maker/main/snooze-sza-lofi-story/Snooze-Lofi-Story-IG-60fps.mp4)** | 90s Lofi Golden-Hour R&B Anime Story (14 Babak, 60 FPS) | 77.0 dtk | 60 | 21.6 MB |
| 12 | **[⬇️ Moth-To-A-Flame-Interactive-POV-IG.mp4](https://raw.githubusercontent.com/KingVolveyRAY/Video-Maker/main/moth-to-a-flame-interactive-pov/Moth-To-A-Flame-Interactive-POV-IG.mp4)** | Webtoon Editorial Character Story + 3AM Interactive POV (18 Babak) | 115.0 dtk | 30 | 32.5 MB |
| 13 | **[⬇️ Negoro-Angin-Lagu-Jadi-Cerita-IG.mp4](https://raw.githubusercontent.com/KingVolveyRAY/Video-Maker/main/negoro-angin-lagu-jadi-cerita/Negoro-Angin-Lagu-Jadi-Cerita-IG.mp4)** | 2D Dutch Winter LDR Storytelling (8 Adegan) | 124.0 dtk | 30 | 37.6 MB |
| 14 | **[⬇️ Kota-Ini-Tak-Sama-Tanpamu-IG.mp4](https://raw.githubusercontent.com/KingVolveyRAY/Video-Maker/main/kota-ini-tak-sama-tanpamu-lagu-jadi-cerita/Kota-Ini-Tak-Sama-Tanpamu-IG.mp4)** | 2D Romantic City Storytelling (8 Adegan) | 120.0 dtk | 30 | 36.9 MB |
| 15 | **[⬇️ Pulang-Lagu-Jadi-Cerita-IG.mp4](https://raw.githubusercontent.com/KingVolveyRAY/Video-Maker/main/pulang-lagu-jadi-cerita/Pulang-Lagu-Jadi-Cerita-IG.mp4)** | 2D Character Storytelling Klimaks (8 Adegan) | 120.0 dtk | 30 | 36.7 MB |
| 16 | **[⬇️ Untuk-Siapa-Lagu-Jadi-Cerita-IG.mp4](https://raw.githubusercontent.com/KingVolveyRAY/Video-Maker/main/untuk-siapa-lagu-jadi-cerita/Untuk-Siapa-Lagu-Jadi-Cerita-IG.mp4)** | 2D Character Storytelling Full Song (12 Adegan) | 190.0 dtk | 30 | 40.8 MB |
| 17 | **[⬇️ Duka-Lagu-Jadi-Cerita-IG-60fps.mp4](https://raw.githubusercontent.com/KingVolveyRAY/Video-Maker/main/duka-lagu-jadi-cerita/Duka-Lagu-Jadi-Cerita-IG-60fps.mp4)** | 2D Character Storytelling (10 Adegan Kontinu) | 120.0 dtk | 60 | 39.5 MB |
| 18 | **[⬇️ Keraton-Langit-Nusantara-2099-IG.mp4](https://raw.githubusercontent.com/KingVolveyRAY/Video-Maker/main/pesawat-futuristic-indonesia/Keraton-Langit-Nusantara-2099-IG.mp4)** | 3D Cel-Shaded Sci-Fi (Three.js + TTS) | 120.0 dtk | 30 | 40.7 MB |
| 19 | **[⬇️ Merry-Christmas-Lagu-Jadi-Cerita-IG.mp4](https://raw.githubusercontent.com/KingVolveyRAY/Video-Maker/main/merry-christmas-lagu-jadi-cerita/Merry-Christmas-Lagu-Jadi-Cerita-IG.mp4)** | 2D Character Storytelling (Winter-Noir) | 59.5 dtk | 30 | 21.4 MB |
| 20 | **[⬇️ Serana-Lagu-Jadi-Cerita-IG.mp4](https://raw.githubusercontent.com/KingVolveyRAY/Video-Maker/main/serana-lagu-jadi-cerita/Serana-Lagu-Jadi-Cerita-IG.mp4)** | 2D Character Storytelling (8 Adegan) | 60.0 dtk | 30 | 22.2 MB |
| 21 | **[⬇️ Arak-Arakan-Wisudawan-Cinematic-IG-60fps.mp4](https://raw.githubusercontent.com/KingVolveyRAY/Video-Maker/main/arak-arakan-wisudawan-cinematic/Arak-Arakan-Wisudawan-Cinematic-IG-60fps.mp4)** | 35mm Anamorphic Phonk Cinema Montage | 32.5 dtk | 60 | 31.0 MB |
| 22 | **[⬇️ Merry-Christmas-Music-UI-IG-60fps.mp4](https://raw.githubusercontent.com/KingVolveyRAY/Video-Maker/main/Merry-Christmas-Music-UI-IG-60fps.mp4)** | Multi-UI Music Visualizer ala AE | 28.0 dtk | 60 | 8.9 MB |
| 23 | **[⬇️ Die-For-You-Typography-IG.mp4](https://raw.githubusercontent.com/KingVolveyRAY/Video-Maker/main/Die-For-You-Typography-IG.mp4)** | 3D Code-Editor Kinetic Typography | 30.0 dtk | 30 | 16.3 MB |

> [!TIP]
> **1-Tap Direct Download ke HP:** Semua link di atas langsung mengarah ke CDN `raw.githubusercontent.com` (`application/octet-stream`), jadi cukup **1 kali tap** dari browser HP atau aplikasi GitHub Mobile untuk langsung mengunduh file `.mp4` kualitas penuh tanpa melewati halaman viewer GitHub yang lambat!

---

## Arsip Detail Produksi

<details open>
<summary><b>1. Javanese Botanical Folk-Anime, Malibu Dream-Pop, Seinen Noir, Retro Putih Abu-Abu, Botanical, 90s Lofi (60 FPS) &amp; Webtoon POV (7 Projects)</b></summary>
<br />

- **Dahlia** (`dahlia-lagu-jadi-cerita/`)  
  Animasi kode Remotion/SVG 100% murni bergaya **Javanese Botanical Conservatory &amp; Sunset Joglo Folk-Anime** super mulus **60 FPS** (`134,5 detik` / `8.070 frame` CFR, dissolve 39-frame tanpa jeda, 12-band FFT 60 FPS) dalam 14 babak cerita utuh tanpa gambar AI dan tanpa badge artificial. Mengikuti **Banyu &amp; Dahlia** dari pembukaan bunga Dahlia merah tua yang mekar perlahan di rumah kaca pagi (*"Bungah aku sabendino nyawang"*), potret cerah Dahlia di taman bunga (*"Endah wernamu"*), pergeseran suasana ke hujan senja di balik kaca saat Dahlia berjalan di bawah payung bersama siluet *dekne* (*"Mergo dekne"*), split-screen diagonal `MAJU vs MUNDUR` dengan jarum kompas kuningan yang bergetar gelisah, beranda Joglo berlentera dan teh hangat mengepul (*"Rasane ra penak"*), kubah langit siang-ke-malam berputar membingkai medali potret Dahlia (*"Rino wengi tansah kethok-kethoken"*), pelepasan lentera sungai berbintang dengan pantulan genggaman tangan di air (*"Panyuwunku mugo gandeng tanganmu"*), bukit senja solo gitar berbalut gelombang cahaya, ledakan ritme pendopo koplo 156 BPM bersama equalizer batik 12-band (*"Sikat bro! Ih!"*), pintu ukiran kayu *gebyok* yang terbuka memancarkan sinar keemasan (*"Mbukak lawang atimu"*), langkah keberanian menyeberangi batu pijakan kolam, reuni di taman Dahlia, close-up kedua tangan saling menggenggam bunga Dahlia yang berpendar, hingga penutup tenang di bawah lengkung lentera Joglo lengkap dengan karaoke Jawa per kata + terjemahan Indonesia.

- **LANY - Stuck** (`lany-stuck-dream-pop-story/`)  
  Animasi kode Remotion/SVG 100% murni bergaya **Malibu Midnight-to-Dawn Dream-Pop** super mulus **60 FPS** (`110 detik` / `6.600 frame`, dissolve 39-frame tanpa jeda, 12-band FFT 60 FPS) dalam 14 babak emosional tanpa teks "request". Mengikuti **Reno &amp; Maya** melewati bagian lagu paling *relatable*: tertidur masih tersambung telepon `03:42 AM` (*"Falling asleep, still on the phone"*), berjaga di jendela bulan, gelombang detak jantung (*"'Cause, baby, that's my worst fear"*), split-screen `STILL HERE` (hujan kobalt) vs `MOVING ON` (fajar emas), drop reff orbit Malibu &amp; pohon palem, menyetir sunset *Pacific Highway* dengan setir &amp; stereo `FM 98.7` hidup, dermaga ombak bulan, jam pasir neon di bagian bridge (*"Even if your love runs dry, I will never say goodbye"*), aurora bintang &amp; percikan tangan bertaut, jeda piano sunyi penuh perasaan, ledakan kaset neon berputar di reff akhir, fajar pantai Malibu, hingga kenangan Polaroid mengambang lengkap dengan karaoke Inggris per kata + terjemahan Indonesia.
- **The Weeknd - Same Old Song (feat. Juicy J)** (`same-old-song-noir-story/`)  
  Animasi kode Remotion/SVG 100% murni bergaya **XO Trilogy Noir Anime** super mulus **60 FPS** (`108 detik` / `6.480 frame`, dissolve 42-frame tanpa jeda, 12-band FFT 60 FPS) mencakup penuh *Verse 1*, *Pre-Chorus*, hingga 4× *Chorus* secara alami tanpa gambar AI dan tanpa teks "request". Mengikuti **Liam &amp; Elena** dari studio basement hujan sendirian lengkap dengan keyboard MIDI &amp; lampu meja (`8 MONTHS AGO • 02:47 AM`), lounge beludru dengan panggilan bergetar `INCOMING CALL • 02:14 AM`, jendela kaca bertetes hujan, penthouse pencakar langit, panggung sorot keemasan dengan mikrofon klasik, split-screen animasi `THEN • 8 MONTHS AGO` vs `NOW • PENTHOUSE`, sapuan lampu jalanan di kursi belakang mobil malam, close-up tatapan dingin chiaroscuro, konfrontasi hujan di balkon tinggi berbalut cahaya *velvet crimson*, close-up mata berkaca-kaca, turntable piringan hitam yang benar-benar berputar, hingga adegan penutup berjalan menjauh di jalanan basah tengah malam lengkap dengan karaoke Inggris per kata + terjemahan Indonesia.
- **Obbie Messakh - Kisah Kasih Di Sekolah** (`kisah-kasih-di-sekolah-story/`)  
  Cerita karakter nostalgia SMA era 80-an bergaya **Retro Buku Tulis Bergaris &amp; Papan Tulis Hijau Kapur (Putih Abu-Abu '87)** super mulus **60 FPS** (`81 detik` / `4.860 frame`, dissolve 39-frame tanpa jeda, 12-band FFT 60 FPS) dalam 12 babak cepat. Dibuka langsung dengan catatan pin **★ REQUEST PENONTON** (*"Kak request Kisah Kasih Di Sekolah dong, bagian sungguh aneh tapi nyata takkan terlupa!"*), mengikuti **Budi &amp; Sinta** berseragam Putih Abu-Abu: dari koridor jam istirahat `10:15`, parade animasi **Semut Merah** yang berbaris curiga di dinding hingga interogasi `? !` di buku tulis spiral, kemunculan Sinta di balik pilar (*"Menanti pacar jawabku"*), surat kertas lipat yang terbuka menuju klimaks sorotan **★ REQUEST PENONTON** di papan tulis hijau dengan hati kapur keemasan &amp; pesawat kertas (`39,2s–47,9s`), berjalan pulang di halaman `SMA NEGERI '87` berbendera Merah Putih, bangku kayu kelas II-A saling menggeser hati origami, Polaroid gerbang sore `Angkatan '87`, album kenangan lengkap dengan cameo semut merah tersenyum, hingga penutup denting lonceng alami dan CTA *"Tag teman sebangku atau cinta monyet SMA-mu!"*.
- **Payung Teduh - Akad** (`akad-payung-teduh-story/`)  
  Cerita karakter bergaya **Sunlit Botanical Storybook &amp; Vintage Scrapbook** serba terang pertama di studio, super mulus **60 FPS** (`84 detik` / `5.040 frame`, dissolve 39-frame tanpa jeda, 12-band FFT 60 FPS) dalam 13 babak cerita. Dibuka langsung dengan hook bubble komentar **Request Penonton** (*"Kak request Akad dong, bagian berlarian ke sana kemari dan tertawa!"*), mengikuti **Arya &amp; Kina** dari bangku taman eucalyptus, catatan kecil penenang, undangan *Save The Date*, buket melati, transisi matahari ke hujan di bawah payung kuning *Payung Teduh*, babak sorotan **★ REQUEST PENONTON** berlarian tertawa melintasi bukit hijau dengan kupu-kupu dan bunga liar (`36,2s–42,1s`), pelukan hangat senja di bawah kanopi, jeda sunyi lamaran kotak cincin menuju lirik *"Istriku"* dengan stempel lilin `DITERIMA ✓ • SAH!`, hingga selebrasi trompet penutup lengkap dengan prompt *"Next lagu apa lagi? Tulis di komentar!"*.
- **SZA - Snooze** (`snooze-sza-lofi-story/`)  
  Cerita karakter bergaya **90s Lofi Golden-Hour R&amp;B Anime** super mulus **60 FPS** (`77 detik` / `4.620 frame`, dissolve 42-frame tanpa jeda, 12-band FFT 60 FPS) dalam 14 babak cepat. Mengikuti **Nadia &amp; Dion** melewati pertengkaran senja di apartemen (*"POV: udah paling tulus berjuang, tapi tetap kamu yang disalahin"*), *split-screen* `TRYIN' vs LYIN'`, tangis di ambang pintu, gulungan pita film analog di balkon, Dion menurunkan ego dan meraih tangan Nadia, ledakan *Golden Hour* pelukan kening, kartu alarm interaktif `06:30 AM` (*SNOOZE* dicoret jadi `STAYING AWAKE ✓`), berkendara mobil *droptop* `SNOOZE 99` menyusuri highway palem, dansa rooftop, piringan vinyl berputar, hingga penutup *sunrise* bersama prompt *"Don't snooze on the one who'd touch fire for you."*
- **Swedish House Mafia &amp; The Weeknd - Moth To A Flame** (`moth-to-a-flame-interactive-pov/`)  
  Evolusi *Lagu Jadi Cerita* berkarakter bergaya **Webtoon / Anime Editorial** berdurasi 115 detik (`3.450 frame` @ 30 FPS) dalam 18 babak cerita cepat tanpa adegan diam 10 detik, sinkron 12-band FFT 120 BPM. Mengisahkan cinta segitiga **Sera**, **Bima** (*pacar green flag*), dan **Raka** (*masa lalu*): mulai dari kencan kafe berbingkai hook *"POV: dia dapet pacar green flag... tapi hatinya masih di masa lalu"*, mata Sera yang melirik chat Raka, sorakan teman + *IG Poll* melayang, kamar pukul `02:47 AM` saat Bima tertidur, menyelinap ke balkon (*slide-to-answer*) hingga *split-screen* telepon berbisik bersama Raka, membuka *FaceID Hidden Album (47)* berisi Polaroid kenangan berdua, menangis di kaca hujan sambil mengetik lalu menghapus draft chat, terbelah antara Bima (`68 BPM`) vs Raka (`151 BPM`), berlari ke rooftop, pelukan hangat di bawah sinar gerhana, hingga *synth drop* FFT berlatar karakter yang ditutup prompt *"Be honest. Who just crossed your mind?"*.

</details>

<details>
<summary><b>2. Animasi 3D Cel-Shaded Sci-Fi (1 Project)</b></summary>
<br />

- **Keraton Langit Nusantara 2099: Sinyal dari Selatan** (`pesawat-futuristic-indonesia/`)  
  Film pendek 2 menit dengan 3D *cel-shaded* pesawat tempur **Garuda-X** dan 5 mecha Nusantara (**Prabu Garuda, Komandan Elang-1, Jenderal Rajawali, Laksamana Srikandi, Bayangan Bima**) di Three.js + Remotion. Berlatar Indonesia futuristik (Gerbang Candi Bentar langit, Geladak Batik, dan Pendopo Agung Langit), lengkap dengan *voice acting* multi-karakter Bahasa Indonesia via Gemini TTS, radio ATC, skor orkestra, dan subtitle sinematik.

</details>

<details>
<summary><b>3. Animasi Cerita Karakter 2D / Lagu Jadi Cerita (7 Projects)</b></summary>
<br />

- **Denny Caknan - Negoro Angin** (`negoro-angin-lagu-jadi-cerita/`)  
  Cerita LDR musim dingin Belanda (*Delft-frost*, kincir angin, dan taman tulip) berdurasi 124 detik (`3.720 frame`, 30 FPS) dalam 8 bab kontinu: stasiun `-1°C`, penerbangan `11.000 km`, kincir angin, jembatan kanal Amsterdam, taman tulip beku, lampu jalan &amp; hati retak, jeda biola rembulan, hingga penutup piano sunyi lengkap dengan karaoke per kata Jawa + terjemahan Indonesia.
- **Nadhif Basalamah - Kota Ini Tak Sama Tanpamu** (`kota-ini-tak-sama-tanpamu-lagu-jadi-cerita/`)  
  Cerita romantis senja kota pastel berdurasi 120 detik (`3.600 frame`, 30 FPS) dalam 8 bab: rooftop senja, jalan kafe, berkendara Vespa mint saat solo gitar, ngopi bistro, jembatan lentera, kartu pos `+4 hari lagi`, dansa malam, hingga penutup *"Atau mungkin selamanya, rumahku hanyalah kita"*.
- **For Revenge - Pulang** (`pulang-lagu-jadi-cerita/`)  
  Klimaks 120 detik (`3.600 frame`, 30 FPS) dalam 8 bab: perjalanan dari hutan hujan menuju cahaya panggilan pulang, kompas arah rumah, jalan lentera, pintu cahaya, berlari ke fajar, hingga pelukan di beranda rumah.
- **For Revenge - Untuk Siapa?** (`untuk-siapa-lagu-jadi-cerita/`)  
  Versi penuh (*full song* 190 detik / `5.700 frame`, 30 FPS) dalam 12 bab: lilin di ruang sunyi, cermin refleksi, menukar tempat saat *dia* hadir, ledakan mawar, badai *Aa-aa-aa*, bola dunia terlepas, hingga bisikan penutup *"Untuk siapa?"*.
- **Last Child - Duka** (`duka-lagu-jadi-cerita/`)  
  Animasi 120 detik super mulus **60 FPS** (`7.200 frame`) dalam 10 bab kontinu: balkon hujan, lentera hati kaca, sayap patah, konstelasi bintang, danau kenangan, kilas balik *canda tawamu*, hingga hati *kintsugi* di bawah aurora.
- **Bleachers - Merry Christmas, Please Don't Call** (`merry-christmas-lagu-jadi-cerita/`)  
  Cerita *winter-noir* 59,5 detik: *Golden Ticket*, *Christmas Carousel*, *frosted hourglass*, lorong *haunted home*, panggilan Natal yang ditolak, hingga penutup *Aurora &amp; Snow-Globe*.
- **For Revenge - Serana** (`serana-lagu-jadi-cerita/`)  
  Cerita 60 detik dalam 8 adegan berkesinambungan dari hujan senja, kafe, hati retak, cermin dewasa, lentera perahu kertas, hingga fajar sembuh.

</details>

<details>
<summary><b>4. Hybrid HyperFrames + Remotion, Editorial, UI Unslopping &amp; Montage 60 FPS (7 Projects)</b></summary>
<br />

- **Google Antigravity Periodic Table Evolution v3 (Hybrid HyperFrames + Remotion + 61 CC0 Studio SFX)** (`antigravity-evolution-hybrid/`)  
  Komersial sinematik evolusi lengkap **Google Antigravity** berbasis riset langsung dokumentasi resmi `antigravity.google` di **60 FPS** (`1920×1080`, `28,3 detik` / `1.697 frame` CFR `0` anomali, `11,75 MB`) yang memadukan **HyperFrames (GSAP UI presisi)** + **Remotion (Tabel Periodik 18-kolom interaktif, 3D Voxel lengkung "A", transisi momentum 22-frame)** lengkap dengan **61 hit CC0 studio SFX** (*whoosh rotasi peak-aligned, riser ke sub-drop, mechanical keyboard switches, mouse click, stereo pops, magnetic latch*). Menampilkan **4 logo vektor resmi asli** (*Google Antigravity*, *Google Gemini*, *Remotion*, dan *HyperFrames*) serta pengenalan **satu-per-satu** ke seluruh **5 model unsur kimia** lengkap dengan logo atom Bohr masing-masing di koordinat Tabel Periodik aslinya: **`1 H` Gemini Hydrogen**, **`18 Ar` Gemini Argon**, **`6 C` Gemini Carbon**, **`10 Ne` Gemini Neon**, dan model terbaru **`2 He` Gemini Helium (`TERBARU • DES 2026`)**, dilanjutkan *5-Model Orchestrator UI*, patung **3D Isometric Voxel** lengkung "A", *Dual Pipeline Studio*, hingga *finale* 5 kartu unsur + *seamless porcelain loop*.

- **Kenapa Lagu Galau Terasa 2× Lebih Ngena Jam 12 Malam?** (`midnight-music-explainer-hyperframes/`)  
  Video *visual explainer* 9:16 bergaya editorial cetak/Vox yang dibangun penuh dengan **HyperFrames + GSAP** di **60 FPS** (`25,0 detik` / `1.500 frame` CFR, `2,30 MB`), lulus penuh `hyperframes check --safe-zone reels` (`0` error, `0` warning, `30/30` kontras WCAG AA). Membuka langsung di frame 0 dengan kertas hangat siang hari &amp; jam `00:00 WIB` yang meluaskan gerhana gelap tengah malam secara melingkar, dilanjutkan 3 fakta sains visual (*Fakta 01*: grafik desibel `68 dB -> 28 dB`, *Fakta 02*: kurva sirkadian *draw-on* Korteks Logika vs Emosi &amp; Memori, *Fakta 03*: piringan hitam berputar + hormon *Prolaktin* &amp; *Empati*), ditutup kartu player `00:14 WIB` dan CTA komentar, lengkap dengan skor piano elektrik Rhodes + SFX detak jam &amp; transisi sintetis.
- **AlurKas: UI Hasil AI jadi Desain Designer (Motion Frames)** (`unslop-ui-transformation-story/`)  
  Video *Motion Frames* 9:16 super mulus **60 FPS** (`17,0 detik` / `1.020 frame` CFR, `4,22 MB`) yang menggabungkan rekaman morphing real-time `unslop` + `story.mjs` (kredit CC BY 4.0 `@heydamir`) ke dalam 6 babak **HyperFrames + GSAP** lulus penuh `hyperframes check --safe-zone reels` (`0` error, `0` warning, `19/19` WCAG AA). Dibuka *hook* *"Kenapa UI hasil AI gampang ketebak?"* lengkap dengan pin slop merah, dilanjutkan 3 babak *macro camera zoom-pan* ber-HUD step progress 4 tahap (`01 AUDIT & SPACING`, `02–03 COLOR & COPY`, `04 DETAILS & CHART`) saat jarak piksel merapat ke grid 4px, glow ungu menguras ke *graphite*, teks bergulung ke `Oktober 2026`, serta kartu *matte titanium* &amp; grafik kurva halus muncul, lalu klimaks tirai geser **Before vs After** dan penutup *"Setiap piksel punya alasan."* dengan skor synth 120 BPM + SFX klik mekanis.

- **2026 In Frames (Recap 2026)** (`recap-2026-in-frames/`)  
  Video recap sinematik **60 FPS** (`1920×1080`, `28,1 detik` / `1.686 frame`) dengan mesin VFX piksel OpenCV/NumPy + Remotion menggunakan **26 klip video asli + 37 foto pilihan lintas Januari sampai Desember 2026** (tanpa gambar AI). Dibuka lensa cembung (*spherical barrel lens*) matriks LED sub-piksel RGB dengan *circular aperture bokeh* asli di lengkung kanan dan *22-sample pixel radial zoom motion blur* di balik `ONE YEAR / COUNTLESS MEMORIES / 2026`, berlanjut *whip-out* kamera ber-*270° temporal shutter motion blur* ke ruangan sudut V 3D ungu studio saat **24 layar video bergerak menyala satu-persatu (*staggered flicker ignition*)** bersama 8 layar bokeh depan (2 video hidup) dan video utama di tengah bawah. Tepat pada *drop* (`13,52 dtk`), melesat masuk ke **93 gelombang *rolling-shutter* `Kiri -> Tengah -> Kanan` (282 perpindahan kolom di 22,8 flip/detik)** dengan *vertical shutter blur* 1 frame, *RGB chromatic aberration*, kilat bass, *Teal-and-Orange LUT*, *35mm film grain*, teks `Thank` -> `YOU` bertahap, lalu ditutup video keramaian OASE III PTKIN 2026 yang meredup lewat *circular disc lens bokeh* asli.

- **Please Welcome: Arak-Arakan Wisudawan** (`arak-arakan-wisudawan-cinematic/`)  
  *35mm Anamorphic Phonk Cinema Montage* 60 FPS dengan *dynamic letterbox*, *beat-locked velocity cuts*, triptych 2/3 panel, dan penutup *golden-smoke*.
- **Merry Christmas, Please Don't Call - Bleachers** (`merry-christmas-music-ui/`)  
  Multi-UI bergaya After Effects 60 FPS dengan transisi *Dark ↔ Light*, piringan hitam berputar, dan real-time FFT equalizer.
- **Die For You - The Weeknd** (`die-for-you-typography/`)  
  Visualisasi *3D Code-Editor* bertema `starboy-crimson` dengan *kinetic typography* sinkron lirik dan FFT equalizer.

</details>

---

## Quick Start & Workflow Produksi

### 1. Prasyarat
- **Node.js** `20.19+` / `22+` / `24+`
- **FFmpeg & FFprobe** tersedia di `PATH`

### 2. Preview Interaktif & Render di Remotion Studio
Masuk ke folder template yang ingin digunakan (misalnya `moth-to-a-flame-interactive-pov`):

```bash
cd moth-to-a-flame-interactive-pov
npm install

# Buka preview interaktif di browser (timeline scrubber, inspect layer)
npm run dev

# Cek tipe TypeScript sebelum render
npx tsc --noEmit

# Render 1 frame QA (contoh frame ke-84)
npx remotion still src/index.ts MothToAFlameInteractivePOV qa-frame.png --frame=84

# Render video mentah penuh
npx remotion render src/index.ts MothToAFlameInteractivePOV raw.mp4 --codec=h264 --pixel-format=yuv420p --crf=20 --audio-codec=aac --audio-bitrate=192k
```

### 3. Mastering Akhir Standar Instagram & GitHub (BT.709 + Faststart)
Normalisasikan hasil render Remotion agar warna akurat di iOS/Android dan streaming langsung terbuka tanpa buffering:

```bash
ffmpeg -y -i raw.mp4 \
  -vf "scale=in_range=full:out_range=limited:out_color_matrix=bt709,format=yuv420p" \
  -c:v libx264 -profile:v high -level:v 4.1 -pix_fmt yuv420p \
  -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
  -crf 20 -preset medium -movflags +faststart -c:a copy Output-IG.mp4
```

---

## Standar Safe Zone & Mastering

| Parameter | Spesifikasi Baku Workspace | Tujuan |
| :--- | :--- | :--- |
| **Resolusi Kanvas** | `1080 × 1920` (Vertikal `9:16`) | Native full-screen Instagram Reels &amp; Story |
| **IG Story Safe Zone** | `y = 250px` s.d. `y = 1660px` | Bebas dari overlay profil atas &amp; kolom balas bawah |
| **Video Codec &amp; Warna** | `H.264 High Profile`, `yuv420p`, `BT.709` (`tv` range) | Anti *washed-out* dan anti gagal decode di HP |
| **Streaming &amp; Audio** | `+faststart`, stereo `AAC 48 kHz` (`192 kbps`) | Putar instan dan suara jernih di speaker ponsel |
| **Batas Ukuran File** | `< 45 MB` (di bawah batas peringatan 50 MB GitHub) | Mudah disimpan, di-push, dan diunduh ulang |

---

## Struktur Workspace

```text
Video-Maker/
├── docs/                                        # Hero banner SVG & galeri preview README
│   ├── banner.svg
│   └── previews/
├── konten-jahim-uin/                            # HIMTI UIN Jakarta 3D Whip-Pan Cutout Collage Reel (16:9, 60 FPS, 10.0s Loop)
├── antigravity-evolution-hybrid/                # Hybrid HyperFrames + Remotion 60 FPS Commercial Pipeline (16:9, 28.3s)
├── midnight-music-explainer-hyperframes/        # HyperFrames 9:16 Motion Editorial Visual Explainer (60 FPS, 25.0s)
├── unslop-ui-transformation-story/              # Real-Time UI Redline Motion Frames via unslop + HyperFrames (60 FPS, 17.0s)
├── dahlia-lagu-jadi-cerita/                     # Javanese Botanical Conservatory & Sunset Joglo Folk-Anime 60 FPS (2m14s) - Dahlia
├── recap-2026-in-frames/                        # 2026 In Frames: RGB LED Mosaic + 3D Memory Room + Beat Triptych (60 FPS, 28.1s)
├── lany-stuck-dream-pop-story/                  # Malibu Dream-Pop Handcrafted Anime 60 FPS (1m50s) - LANY
├── same-old-song-noir-story/                    # XO Trilogy Noir Handcrafted Anime 60 FPS (1m48s) - The Weeknd
├── kisah-kasih-di-sekolah-story/                # Retro 80s School Notebook & Chalkboard 60 FPS (1m21s, Request Penonton) - Obbie Messakh
├── akad-payung-teduh-story/                     # Sunlit Botanical Storybook 60 FPS (1m24s, Request Penonton) - Payung Teduh
├── snooze-sza-lofi-story/                       # 90s Lofi Golden-Hour R&B Anime Story (60 FPS, 1m17s) - SZA
├── moth-to-a-flame-interactive-pov/             # Webtoon Editorial Story + Interactive 3AM POV (30 FPS, 1m55s)
├── negoro-angin-lagu-jadi-cerita/               # 2D Dutch Winter LDR Storytelling (30 FPS, 2m04s)
├── kota-ini-tak-sama-tanpamu-lagu-jadi-cerita/  # 2D Romantic City Storytelling (30 FPS, 2m00s)
├── pulang-lagu-jadi-cerita/                     # 2D Character Storytelling Klimaks (30 FPS, 2m00s)
├── untuk-siapa-lagu-jadi-cerita/                # 2D Character Storytelling Full Song (30 FPS, 3m10s)
├── duka-lagu-jadi-cerita/                       # 2D Character Storytelling (60 FPS, 2m00s)
├── pesawat-futuristic-indonesia/                # 3D Cel-Shaded Keraton Langit Nusantara 2099 (Three.js + TTS)
├── merry-christmas-lagu-jadi-cerita/            # 2D Winter-Noir Storytelling (30 FPS, 59.5s)
├── serana-lagu-jadi-cerita/                     # 2D Character Storytelling (30 FPS, 60s)
├── arak-arakan-wisudawan-cinematic/             # 35mm Anamorphic Phonk Cinema Montage (60 FPS, 32.5s)
├── merry-christmas-music-ui/                    # Multi-UI Music Visualizer ala AE (60 FPS, 28s)
├── die-for-you-typography/                      # 3D Code-Editor Kinetic Typography (30 FPS, 30s)
├── AGENTS.md                                    # Aturan produksi & QA standar studio
└── README.md                                    # Dokumentasi & katalog studio
```

---

<div align="center">
  <sub>Dibangun dengan Remotion, React, Three.js, dan FFmpeg • Standar produksi terdokumentasi di <a href="./AGENTS.md">AGENTS.md</a></sub>
</div>
