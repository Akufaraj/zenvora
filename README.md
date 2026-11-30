<div align="center">

  <img src="assets/images/zenvora2.svg" alt="Logo Zenvora Digital" width="84" height="94">
  <h1>Zenvora Digital</h1>
  <p><strong>Turning Ideas Into Digital Growth.</strong></p>
  <p>Landing page untuk studio solusi digital: website profesional, aplikasi mobile, desain UI/UX, dan sistem bisnis.</p>

  <p>
    <img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" alt="HTML5">
    <img src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white" alt="CSS3">
    <img src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript">
    <img src="https://img.shields.io/badge/build-no%20build%20step-success" alt="Tanpa build step">
  </p>

</div>

---

## Ringkasan

Repositori ini berisi landing page **Zenvora Digital** — situs statis satu halaman yang menampilkan layanan, proses kerja, paket harga, dan jalur kontak bisnis. Tidak ada framework, bundler, atau dependency manager: cukup HTML, CSS, dan JavaScript native.

Headline dan judul section menggunakan bahasa Inggris, sementara deskripsi layanan dan informasi bisnis ditulis dalam bahasa Indonesia agar mudah dipahami calon klien lokal.

## Fitur utama

- **Navbar sticky** dengan lima menu (Home, About, Services, Pricing, Contact), CTA *Konsultasi Gratis*, menu mobile, dan penanda section aktif.
- **Hero** dengan mockup website dan aplikasi yang dibuat murni dengan CSS, tanpa aset gambar eksternal.
- **About** dengan nilai *Innovation*, *Quality*, dan *Collaboration*.
- **Enam layanan**: Website Development, Mobile App Development, UI/UX Design, Custom Digital Solutions, E-Commerce Solutions, serta Maintenance & Support.
- **Proses lima tahap**: Consultation → Planning & Design → Development → Testing & Launch → Support & Maintenance.
- **Pricing** dengan tiga paket, opsi hosting, harga diskon, dan ringkasan manfaat.
- **Kontak WhatsApp-first**: semua CTA memakai pesan yang sesuai konteks tombol, dengan email dan Instagram sebagai alternatif.
- **Responsif dan aksesibel**: layout adaptif dari mobile hingga desktop, skip link, label ARIA, navigasi keyboard, dan dukungan `prefers-reduced-motion`.
- **Konten jujur**: tidak ada klien, testimonia, atau angka pencapaian fiktif. Testimonials diberi status *coming soon* sampai ada masukan asli; portfolio sengaja disembunyikan sampai ada proyek yang dapat dipublikasikan.

## Teknologi

| Lapisan | Pilihan |
| --- | --- |
| Markup | HTML5 semantik |
| Styling | CSS3 — custom properties, Flexbox, Grid, media query, animasi |
| Interaksi | Vanilla JavaScript (IIFE, ES6+) |
| Tipografi | Inter dan Space Grotesk melalui Google Fonts |
| Ikon | SVG inline |
| Hosting | Statis — GitHub Pages, Netlify, Vercel, atau server statis apa pun |

## Struktur proyek

```text
.
├── index.html                  Struktur halaman, konten, dan komponen
├── css/
│   └── style.css               Design tokens, komponen, animasi, responsive
├── js/
│   └── script.js               Konfigurasi kontak, pesan WhatsApp, interaksi
└── assets/
    └── images/
        ├── favicon.svg         Favicon situs
        ├── zenvora.svg         Brand mark cadangan
        ├── zenvora2.svg        Logo utama yang dipakai di navbar/footer
        └── zenvora2.png        Versi raster logo utama
```

## Menjalankan secara lokal

Situs ini tidak perlu instalasi. Buka `index.html` langsung di browser, atau gunakan server statis agar perilakunya sama seperti di hosting:

```powershell
python -m http.server 3000
```

Lalu buka `http://localhost:3000/index.html`.

Alternatif lain:

```bash
npx serve .
```

## Konfigurasi kontak

Semua nilai penting berada di bagian atas `js/script.js`:

```js
const WHATSAPP_NUMBER = "6281382406534"; // +6281382406534

const SITE_CONFIG = {
  email: "farajmuafaa@gmail.com",
  instagram: "https://instagram.com/zenvoradigital.id"
};
```

| Nilai | Format | Catatan |
| --- | --- | --- |
| `WHATSAPP_NUMBER` | Angka internasional tanpa `+`, `0` depan, spasi, atau tanda baca | Dipakai `wa.me` dan tombol CTA |
| `SITE_CONFIG.email` | Alamat email lengkap | Menjadi tautan `mailto:` |
| `SITE_CONFIG.instagram` | URL profil lengkap | Chip sosial tidak aktif jika dikosongkan |

Jika nomor WhatsApp kosong atau tidak valid, CTA tidak membuka tautan palsu — pengguna mendapat pesan bahwa nomor belum dikonfigurasi.

### Pesan WhatsApp

Semua CTA memakai helper `buildWhatsAppUrl()` dan objek `MESSAGES` di `js/script.js`, sehingga pesan bisa diubah dari satu tempat.

| Konteks tombol | Pesan awal |
| --- | --- |
| Navbar, Hero, Contact | `Halo Zenvora Digital, saya ingin berkonsultasi mengenai kebutuhan layanan digital.` |
| Kartu layanan | `Halo Zenvora Digital, saya ingin berkonsultasi mengenai layanan <nama layanan>.` |
| Paket Basic / Professional | Nama paket, opsi hosting, dan harga aktif sesuai pilihan |
| Custom Solution | `Halo Zenvora Digital, saya ingin berkonsultasi mengenai kebutuhan custom digital solution.` |

Untuk keperluan pengujian dan integrasi, tersedia API kecil di browser:

```js
window.ZenvoraDigital.config
window.ZenvoraDigital.messages
window.ZenvoraDigital.isWhatsAppConfigured()
window.ZenvoraDigital.buildWhatsAppUrl("Pesan contoh")
window.ZenvoraDigital.messageFor(buttonElement)
```

## Pricing

| Paket | No Hosting | Hosting and Free Domain/year | Catatan |
| --- | --- | --- | --- |
| Basic | ~~Rp499.000~~ **Rp349.000** | ~~Rp1.799.000~~ **Rp749.000** | Perpanjangan Rp399.000/tahun |
| Professional | ~~Rp799.000~~ **Rp649.000** | ~~Rp1.999.000~~ **Rp999.000** | Perpanjangan Rp449.000/tahun |
| Custom Solution | **Custom Pricing** | — | Termasuk free domain dan free maintenance 1 tahun |

Harga lama ditampilkan tercoret sebagai penanda diskon. Nilai yang masuk ke pesan WhatsApp dibaca dari atribut `data-price` pada opsi hosting dan tombol CTA, jadi pesan selalu memakai harga aktif setelah opsi dipilih. Rincian spesifikasi hosting dibahas saat konsultasi.

## Mengubah konten

- **Teks, layanan, harga, dan section** — edit langsung di `index.html`.
- **Pesan dan konfigurasi WhatsApp** — edit `MESSAGES` dan konstanta konfigurasi di `js/script.js`.
- **Warna, tipografi, radius, dan spacing** — edit design token di `:root` pada bagian atas `css/style.css` (`--accent`, `--highlight`, `--bg`, `--radius`, dan sebagainya).
- **Portfolio** — section `#projects` sengaja memakai atribut `hidden`. Untuk mengaktifkannya kembali: hapus atribut `hidden`, tambahkan menu `Projects` di `#primaryMenu`, lalu tambahkan `projects` ke daftar section yang memantau state navigasi di `js/script.js`.

## Kualitas

- Tidak ada overflow horizontal pada pengujian lebar 320–1440 px.
- Tidak ada tautan kosong atau gambar rusak pada kondisi konfigurasi terisi.
- `node --check js/script.js` digunakan untuk memeriksa sintaks JavaScript.
- Pengujian Lighthouse lokal terakhir: **Accessibility 100, Best Practices 100, SEO 100**.

## Deployment

Proyek ini siap dipublish sebagai situs statis:

1. Push perubahan ke branch utama.
2. Di GitHub, buka **Settings → Pages**.
3. Pilih **Deploy from a branch**, lalu pilih branch utama dan folder `/ (root)`.
4. Simpan. Setelah aktif, situs dapat diakses melalui `https://<username>.github.io/<nama-repo>/`.

Platform statis lain seperti Netlify atau Vercel juga dapat langsung menggunakan folder root tanpa konfigurasi build.

## Kontribusi

Kontribusi kecil seperti perbaikan teks, penyesuaian responsif, atau perbaikan aksesibilitas sangat terbuka.

1. Fork repositori dan buat branch baru.
2. Lakukan perubahan dengan gaya kode yang konsisten.
3. Jalankan `node --check js/script.js` dan cek tampilan di beberapa lebar layar.
4. Ajukan pull request dengan penjelasan singkat tentang perubahan.

## Kontak

- **WhatsApp:** +62 813-8240-6534
- **Email:** farajmuafaa@gmail.com
- **Instagram:** [@zenvoradigital.id](https://instagram.com/zenvoradigital.id)

## Lisensi

Belum ada lisensi tertulis di repositori ini. Hubungi pemilik repositori untuk penggunaan kode di luar keperluan referensi dan kontribusi.
