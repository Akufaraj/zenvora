# Zenvora Digital

Landing page untuk studio solusi digital (jasa website, aplikasi mobile, UI/UX, dan solusi digital). Dibuat dengan HTML5, CSS3, dan Vanilla JavaScript — tanpa framework dan tanpa build step.

## Files

```
index.html                     Struktur halaman dan seluruh konten
css/style.css                  Design system, komponen, animasi, responsif
js/script.js                   Semua interaksi + konfigurasi WhatsApp & kontak
assets/images/brand-mark.svg   Brand mark "Z"
assets/images/favicon.svg      Favicon
```

## Menjalankan secara lokal

Buka `index.html` langsung di browser, atau jalankan server statis:

```powershell
python -m http.server 3000
```

Lalu buka `http://localhost:3000/index.html`.

## Konfigurasi yang WAJIB diisi sebelum go live

Buka bagian paling atas `js/script.js`:

```js
const WHATSAPP_NUMBER = "6289643334333"; // +6289643334333

const SITE_CONFIG = {
  email: "farajmuafaa@gmail.com",
  instagram: "https://instagram.com/zenvoradigital.id"
};
```

- **WhatsApp** — nomor dalam format internasional tanpa `+`, `0`, spasi, atau tanda baca. Tombol CTA memakai pesan kontekstual; tautan pada info Contact langsung membuka `https://wa.me/6289643334333`.
- **Email** — alamat tujuan `mailto:`. Saat kosong, bagian Contact menampilkan status “Belum dikonfigurasi”.
- **Instagram** — URL profil lengkap. Ganti di `SITE_CONFIG.instagram` jika akun berubah; saat kosong, chip sosial tampil non-aktif dan tidak mengarang URL.

Semua CTA WhatsApp memakai satu helper `buildWhatsAppUrl()` dan pesan yang diatur di objek `MESSAGES` pada file yang sama. Pesan dibedakan berdasarkan konteks tombol:

| Tombol | Pesan awal |
| --- | --- |
| Navbar, Hero, Contact | `Halo Zenvora Digital, saya ingin berkonsultasi mengenai kebutuhan layanan digital.` |
| Kartu layanan | `Halo Zenvora Digital, saya ingin berkonsultasi mengenai layanan <nama layanan>.` |
| Pilih Paket Basic / Professional | Nama paket, opsi hosting (tanpa hosting / By Netlify / dengan custom domain), dan harga diskon sesuai pilihan. |
| Konsultasi Custom | `Halo Zenvora Digital, saya ingin berkonsultasi mengenai kebutuhan custom digital solution.` |

## Pricing & opsi hosting

- Basic (free maintenance 3 bulan): ~~Rp299.000~~ **Rp249.000** (No Hosting) / ~~Rp499.000~~ **Rp449.000** (With Hosting by Netlify) / **Rp599.000** (With Hosting and Custom Domain)
- Professional (free maintenance 1 tahun): ~~Rp599.000~~ **Rp549.000** (No Hosting) / ~~Rp799.000~~ **Rp749.000** (With Hosting by Netlify) / **Rp999.000** (With Hosting and Custom Domain)
- Custom Solution: **Custom Pricing** — termasuk free domain dan free maintenance 1 tahun

Harga lama ditampilkan tercoret sebagai penanda diskon. Klik opsi hosting pada kartu harga untuk mengubah pesan WhatsApp yang dikirim tombol CTA. Harga final (setelah diskon) dibaca dari atribut `data-price` pada `.hosting-option` dan tombol `.wa-link` di `index.html`, sehingga pesan WhatsApp selalu memakai harga aktif. Spesifikasi dan durasi hosting tidak ditentukan di halaman — dibahas saat konsultasi.

## Portfolio

Section Projects/Portfolio sengaja **disembunyikan** (`hidden` pada `<section id="projects">`) karena belum ada project nyata yang bisa dipublikasikan. Markup, filter, dan modal detail tetap dipertahankan agar mudah diaktifkan kembali:

1. Hapus atribut `hidden` pada `<section class="section projects" id="projects" hidden>`.
2. Tambahkan kembali menu `Projects` di navbar (`#primaryMenu`).
3. observing section `projects` sudah bisa ditambahkan pada daftar section di `js/script.js` jika ingin active-state mengikuti portfolio.

## Mengubah konten

- **Hero, About, Services, Process, Pricing, Contact** — edit langsung di `index.html`.
- **Pesan WhatsApp** — edit objek `MESSAGES` di `js/script.js`.
- **Warna, tipografi, spacing, animasi** — edit design tokens di bagian atas `css/style.css`.

## Catatan konten

- Tidak ada project, klien, testimonia, atau angka pencapaian fiktif yang ditampilkan.
- Testimonials menggunakan status “coming soon” yang jujur sampai ada masukan asli.
- Semua mockup website dan aplikasi dibuat murni dengan CSS — tidak ada gambar eksternal yang perlu diganti.
