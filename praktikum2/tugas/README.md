# Dokumentasi & Penjelasan Kode Web Company Profile TechNova
**Mata Kuliah:** Workshop Desain Web / Praktikum 2  
**File yang Dianalisis:** [`index.html`](file:///c:/Users/Dedy%20Candra/Documents/semester1/web/praktikum2/tugas/index.html) dan [`style.css`](file:///c:/Users/Dedy%20Candra/Documents/semester1/web/praktikum2/tugas/style.css)

---

## 📌 1. Ringkasan Proyek

Website ini merupakan sebuah **Company Profile** untuk perusahaan fiktif bernama **TechNova** yang bergerak di bidang solusi teknologi (layanan Cloud, VPS Hosting, Manajemen Jaringan, dan Keamanan Siber). Halaman dibangun menggunakan HTML5 semantik dan CSS3 murni (vanilla CSS) yang modern, rapi, interaktif, dan responsif.

---

## 🎯 2. Pemenuhan Kriteria Tugas

Berdasarkan berkas spesifikasi [`tugas.txt`](file:///c:/Users/Dedy%20Candra/Documents/semester1/web/praktikum2/tugas/tugas.txt), berikut adalah rekap pemenuhan kriterianya:

| No | Kriteria Tugas | Implementasi dalam Kode |
|---|---|---|
| 1 | Struktur HTML yang benar | Menggunakan tag HTML5 semantik (`<header>`, `<nav>`, `<section>`, `<article>/div`, `<footer>`). |
| 2 | Navigasi dengan tautan internal | Menu navbar mengarahkan ke anchor ID: `#beranda`, `#layanan`, `#harga`, `#kontak`. |
| 3 | Logo perusahaan & gambar produk/jasa | Logo di navbar (`assets/logo1.png`), banner hero (`assets/hero.jpg`), dan 3 gambar kartu layanan (`vpsProduct.jpg`, `network.jpg`, `security.jpg`). |
| 4 | Tabel paket layanan / harga | Elemen `<table>` di seksi `#harga` dengan kolom spesifikasi, penyimpanan, bandwidth, dan harga/bulan. |
| 5 | Daftar fitur atau keunggulan | Seksi `.features` dengan daftar `<ul>` dan badge keunggulan kompetitif. |
| 6 | Formulir kontak | Formulir di seksi `#kontak` dengan input nama, email, textarea pesan, dan tombol kirim. |
| 7 | Ragam representasi warna | Diterapkan 4 jenis format warna: **Named** (`white`), **HEX** (`#374151`), **RGB/RGBA** (`rgb(110, 190, 255)`), dan **HSL** (`hsl(213, 80%, 45%)`). |
| 8 | Gaya CSS menarik & modern | Menggunakan teknik card layout, drop shadow, hover transition micro-animation, serta palet warna harmonis. |
| 9 | Tampilan responsif | Menggunakan `@media (max-width: 768px)` untuk fleksibilitas pada layar smartphone dan tablet. |
| 10 | Footer lengkap | Footer berisi informasi hak cipta (&copy;) dan link media sosial eksternal (Instagram, Twitter, LinkedIn, GitHub). |

---

## 📄 3. Bedah Detail Struktur HTML (`index.html`)

Berikut adalah penjelasan setiap bagian kode di file [`index.html`](file:///c:/Users/Dedy%20Candra/Documents/semester1/web/praktikum2/tugas/index.html):

### A. Dokumen Head (Baris 1–11)
```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="TechNova – Solusi teknologi terpercaya..." />
  <title>TechNova | Company Profile</title>
  <link rel="icon" href="assets/favicon1.jpg" type="image/jpeg" />
  <link rel="stylesheet" href="style.css" />
</head>
```
* `<!DOCTYPE html>`: Mendeklarasikan bahwa dokumen ini bertipe HTML5 standar.
* `<html lang="id">`: Menentukan bahasa utama konten adalah bahasa Indonesia.
* `<meta charset="UTF-8" />`: Mengatur pengkodean karakter standar UTF-8 agar simbol dan karakter khusus terbaca dengan baik.
* `<meta name="viewport" ... />`: Konfigurasi wajib agar web responsif di layar mobile (skala 1:1 mengikuti lebar perangkat).
* `<meta name="description" ... />`: Meta deskripsi untuk optimasi SEO mesin pencari.
* `<link rel="icon" ... />`: Memasang ikon favicon di tab browser.
* `<link rel="stylesheet" href="style.css" />`: Menghubungkan file styling eksternal `style.css`.

---

### B. Navbar / Navigasi Atas (Baris 13–27)
```html
<header id="top">
  <nav class="navbar">
    <div class="nav-brand">
      <img src="assets/logo1.png" alt="Logo TechNova" class="nav-logo" />
      <span class="brand-name">TechNova</span>
    </div>
    <ul class="nav-links">
      <li><a href="#beranda">Beranda</a></li>
      <li><a href="#layanan">Layanan</a></li>
      <li><a href="#harga">Harga</a></li>
      <li><a href="#kontak">Kontak</a></li>
    </ul>
  </nav>
</header>
```
* Menggunakan elemen semantik `<header>` dan `<nav>`.
* `.nav-brand`: Menampung logo gambar dan nama identitas brand perusahaan.
* `.nav-links`: Menggunakan daftar `<ul>` berisi tautan jangkar (internal anchor link: `#beranda`, `#layanan`, `#harga`, `#kontak`) yang memungkinkan pengunjung melompat langsung ke bagian halaman yang dituju tanpa perlu reload.

---

### C. Hero Section (Baris 28–36)
```html
<section id="beranda" class="hero">
  <img src="assets/hero.jpg" alt="Hero Banner" class="hero-img" />
  <div class="hero-overlay">
    <h1>Solusi Teknologi <span>Terpercaya</span></h1>
    <p>Kami hadir untuk mempercepat transformasi digital bisnis Anda dengan layanan terbaik.</p>
    <a href="#layanan" class="btn-primary">Lihat Layanan</a>
  </div>
</section>
```
* Bagian pembuka paling atas dengan visual penuh (*full-screen hero banner*).
* Gambar banner ditempatkan di lapisan belakang, lalu di atasnya diberi teks judul `<h1>`, deskripsi singkat `<p>`, serta tombol ajakan bertindak (*Call-to-Action / CTA*) `.btn-primary`.

---

### D. Seksi Keunggulan / Features (Baris 37–48)
```html
<section class="features">
  <h2>Keunggulan Kami</h2>
  <ul class="feature-list">
    <li>✅ Uptime 99.9% dijamin</li>
    <li>✅ Dukungan teknis 24/7</li>
    ...
  </ul>
</section>
```
* Menampilkan *selling point* atau keunggulan kompetitif TechNova.
* Menggunakan `<ul>` dan `<li>` dengan emoji centang (✅) yang nantinya di-styling menjadi badge pill di CSS.

---

### E. Seksi Layanan Kami (Baris 49–75)
```html
<section id="layanan" class="services">
  <h2>Layanan Kami</h2>
  <div class="service-cards">
    <div class="card">
      <img src="assets/vpsProduct.jpg" alt="VPS Hosting" />
      <div class="card-body">
        <h3>VPS Hosting</h3>
        <p>Server virtual pribadi dengan performa tinggi...</p>
      </div>
    </div>
    <!-- Card Jaringan & Card Keamanan -->
  </div>
</section>
```
* Berisi 3 kartu produk/layanan (*Cards Layout*):
  1. **VPS Hosting** (`assets/vpsProduct.jpg`)
  2. **Manajemen Jaringan** (`assets/network.jpg`)
  3. **Keamanan Siber** (`assets/security.jpg`)
* Setiap `.card` mengemas gambar di bagian atas dan `.card-body` (judul `<h3>` + paragraf penjelasan) di bagian bawah.

---

### F. Seksi Tabel Harga (Baris 76–115)
```html
<section id="harga" class="pricing">
  <h2>Paket Layanan &amp; Harga</h2>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>Paket</th>
          <th>Spesifikasi</th>
          <th>Penyimpanan</th>
          <th>Bandwidth</th>
          <th>Harga/Bulan</th>
        </tr>
      </thead>
      <tbody>
        <!-- Data baris Starter, Business, Enterprise -->
      </tbody>
    </table>
  </div>
</section>
```
* Menyajikan paket harga dalam bentuk tabel terstruktur: **Starter**, **Business**, dan **Enterprise**.
* Elemen pembungkus `.table-wrap` berfungsi mencegah tabel rusak pada layar sempit/ponsel dengan memungkinkan *horizontal scroll*.
* Menggunakan tag tabel standar: `<table>`, `<thead>`, `<tbody>`, `<tr>` (baris), `<th>` (header kolom), dan `<td>` (sel data).

---

### G. Seksi Formulir Kontak (Baris 116–134)
```html
<section id="kontak" class="contact">
  <h2>Hubungi Kami</h2>
  <form id="form-kontak" action="#" method="post">
    <div class="form-group">
      <label for="nama">Nama Lengkap</label>
      <input type="text" id="nama" name="nama" placeholder="Masukkan nama Anda" required />
    </div>
    <div class="form-group">
      <label for="email">Email</label>
      <input type="email" id="email" name="email" placeholder="contoh@email.com" required />
    </div>
    <div class="form-group">
      <label for="pesan">Pesan</label>
      <textarea id="pesan" name="pesan" rows="5" placeholder="Tuliskan pesan Anda..." required></textarea>
    </div>
    <button type="submit" class="btn-primary" id="btn-kirim">Kirim Pesan</button>
  </form>
</section>
```
* Formulir komunikasi interaktif dengan atribut validasi HTML5 bawaan (`required`).
* Terdapat 3 field input:
  1. `<input type="text">` untuk nama lengkap.
  2. `<input type="email">` untuk validasi format alamat email otomatis.
  3. `<textarea>` untuk pesan multi-baris.
* Tombol kirim menggunakan elemen `<button type="submit">`.

---

### H. Footer (Baris 135–146)
```html
<footer class="footer">
  <div class="footer-content">
    <p>&copy; 2025 TechNova. Semua hak dilindungi.</p>
    <div class="social-links">
      <a href="#" id="link-instagram" aria-label="Instagram">Instagram</a>
      <a href="#" id="link-twitter" aria-label="Twitter">Twitter</a>
      <a href="#" id="link-linkedin" aria-label="LinkedIn">LinkedIn</a>
      <a href="#" id="link-github" aria-label="GitHub">GitHub</a>
    </div>
  </div>
</footer>
```
* Penutup halaman yang memuat hak cipta entitas (`&copy;`) dan tautan eksternal ke profil media sosial lengkap dengan atribut aksesibilitas `aria-label`.

---

## 🎨 4. Bedah Detail Aturan CSS (`style.css`)

File [`style.css`](file:///c:/Users/Dedy%20Candra/Documents/semester1/web/praktikum2/tugas/style.css) mengatur tata letak, hierarki tipografi, pewarnaan, animasi transisi, dan responsivitas.

### A. Penggunaan Representasi Format Warna (Kriteria 7)
Salah satu poin penting tugas adalah variasi model penulisan warna dalam CSS:
1. **Named Color (Warna Bernama):**
   * Contoh: `color: white;`, `border: none;`.
2. **HEX Code (Heksadesimal):**
   * Contoh: `#374151` (abu-abu gelap elegan untuk teks), `#f8fafc` (latar abu terang lembut), `#e5e7eb` (garis border pemisah), `#d1d5db` (border form input).
3. **RGB / RGBA (Red, Green, Blue, Alpha):**
   * Format RGB: `rgb(110, 190, 255)` (highlight biru muda pada judul), `rgb(191, 218, 255)` (border badge), `rgb(240, 246, 255)` (zebra row pada tabel).
   * Format RGBA (dengan transparansi): `rgba(0, 0, 0, 0.06)` (bayangan halus navbar), `rgba(100, 160, 230, 0.15)` (glow fokus input form).
4. **HSL (Hue, Saturation, Lightness):**
   * Diterapkan untuk warna korporat utama berkarakter teknologi modern (Hue 213 = Biru Samudra):
     * `hsl(213, 60%, 25%)` untuk warna judul seksi (`h2`).
     * `hsl(213, 80%, 30%)` untuk logo teks brand.
     * `hsl(213, 80%, 45%)` untuk tombol utama (`.btn-primary`).
     * `hsl(213, 80%, 38%)` untuk *hover state* tombol utama.
     * `hsl(213, 40%, 20%)` untuk latar belakang footer gelap.

---

### B. Reset Global & Tipografi Dasar (Baris 1–23)
```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Arial, sans-serif;
  color: #374151;
  background-color: #f8fafc;
  line-height: 1.7;
}
```
* `* { box-sizing: border-box; }`: Memastikan padding dan border dihitung di dalam lebar/tinggi elemen sehingga layout tidak mudah bergeser/pecah.
* `font-family: 'Segoe UI', ...`: Memberikan font modern, bersih, dan nyaman dibaca.
* `line-height: 1.7`: Memberi jarak antar-baris teks yang lega agar tidak melelahkan mata.

---

### C. Navigasi Fixed (Baris 25–77)
```css
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: white;
  padding: 14px 60px;
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 100;
  border-bottom: 1px solid #e5e7eb;
  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.06);
}
```
* `position: fixed`: Navbar tetap menempel di posisi atas layar saat pengguna menggulir halaman (*scrolling*).
* `z-index: 100`: Menempatkan navbar di lapisan paling atas agar tidak tertutup elemen lain.
* `display: flex; justify-content: space-between`: Membagi area secara otomatis antara logo di sisi kiri dan menu di sisi kanan.
* Efek transisi warna link pada `.nav-links a:hover` memberikan feedback visual interaktif.

---

### D. Hero Banner & Overlay (Baris 78–122)
```css
.hero {
  position: relative;
  height: 100vh;
  overflow: hidden;
}
.hero-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.6);
}
.hero-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  ...
}
```
* `height: 100vh`: Mengatur tinggi hero section tepat 100% dari tinggi layar monitor pengunjung.
* `object-fit: cover`: Memastikan gambar memenuhi ruang tanpa merusak aspek rasio aslinya.
* `filter: brightness(0.6)`: Meredupkan gambar banner sebesar 40% agar teks putih di atasnya mudah dibaca (*high contrast*).
* `position: absolute; inset: 0`: Meregangkan overlay dari ujung ke ujung, lalu Flexbox memusatkan teks secara vertikal dan horizontal.

---

### E. Tombol Interaktif (Baris 123–142)
```css
.btn-primary {
  display: inline-block;
  background-color: hsl(213, 80%, 45%);
  color: white;
  padding: 12px 30px;
  border-radius: 6px;
  font-weight: 600;
  transition: background-color 0.2s, transform 0.15s;
}
.btn-primary:hover {
  background-color: hsl(213, 80%, 38%);
  transform: translateY(-1px);
}
```
* Memakai transisi halus (`transition`).
* Pada saat kursor diletakkan di atas tombol (`:hover`), warnanya menggelap sedikit dan posisinya naik 1 piksel (`translateY(-1px)`) untuk menghasilkan sensasi tombol yang timbul dan responsif.

---

### F. Kartu Layanan / Cards (Baris 170–219)
```css
.service-cards {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  justify-content: center;
}
.card {
  width: 290px;
  background-color: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  transition: transform 0.2s, box-shadow 0.2s;
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}
```
* Kartu disusun horizontal berjajar dengan `display: flex`.
* Memiliki efek hover elegan: kartu terangkat 4px ke atas dan bayangannya menjadi lebih dalam dan lembut.

---

### G. Styling Tabel & Zebra-Striping (Baris 220–267)
```css
tbody tr:nth-child(even) {
  background-color: rgb(240, 246, 255);
}
tbody tr:hover {
  background-color: #e0ecff;
}
```
* Menggunakan pseudo-class `:nth-child(even)` untuk membuat warna belang-belang (*zebra striping*) sehingga tabel data yang padat lebih mudah dibaca baris demi baris.
* Baris tabel juga memiliki efek hover highlight (`#e0ecff`) saat kursor melintas.

---

### H. Styling Formulir & Focus State (Baris 268–321)
```css
.form-group input:focus,
.form-group textarea:focus {
  border-color: rgb(100, 160, 230);
  box-shadow: 0 0 0 3px rgba(100, 160, 230, 0.15);
  background-color: white;
}
```
* Memberikan status fokus (`:focus`) dengan efek garis luar berwarna biru muda transparan (*focus ring*), memudahkan pengguna mengetahui input mana yang sedang aktif.

---

### I. Responsivitas Layar / Media Queries (Baris 359–394)
```css
@media (max-width: 768px) {
  .navbar {
    flex-direction: column;
    gap: 12px;
    padding: 14px 20px;
  }
  .nav-links {
    gap: 16px;
  }
  .hero {
    height: 380px;
  }
  .hero-overlay h1 {
    font-size: 1.7rem;
  }
  .card {
    width: 100%;
    max-width: 380px;
  }
  ...
}
```
* Mengatur penyesuaian otomatis ketika situs dibuka pada layar dengan lebar maksimal 768 piksel (ponsel pintar & tablet vertikal):
  * Susunan navbar beralih dari horizontal ke vertikal (kolom).
  * Tinggi hero banner dikurangi dari 100vh menjadi 380px agar konten di bawahnya langsung terlihat tanpa scrolling terlalu panjang.
  * Ukuran font judul utama disesuaikan agar tidak terpotong.
  * Lebar kartu layanan berubah menjadi 100% (lebar penuh) dengan batas maksimal 380px agar pas di tengah layar smartphone.

---

## 🚀 5. Cara Menjalankan Halaman Web

1. Pastikan seluruh file berikut berada dalam satu folder:
   * `index.html`
   * `style.css`
   * Folder `assets/` (memuat logo, gambar banner, dan foto produk)
2. Buka file `index.html` langsung melalui browser pilihan Anda (Google Chrome, Microsoft Edge, Mozilla Firefox) dengan klik ganda (*double click*) atau menggunakan ekstensi **Live Server** di VS Code.
