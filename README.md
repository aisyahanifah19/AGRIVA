# AGRIVA Website

## Cara menjalankan
1. Ekstrak folder AGRIVA.
2. Buka folder tersebut di Visual Studio Code.
3. Pasang ekstensi **Live Server** jika belum ada.
4. Klik kanan `index.html` → **Open with Live Server**.

## Halaman
- `index.html` — Home
- `about.html` — About Us
- `catalog.html` — Catalog (20 produk contoh, search, filter, sort, cart, checkout WhatsApp)
- `articles.html` — Articles
- `contact.html` — Contact dan peta Purwantoro, Wonogiri

## Bagian yang bisa kamu ubah
- Produk: `js/products.js` (nama, harga, kategori, deskripsi, foto).
- Artikel: array `articles` di `js/main.js`.
- Visi, misi, cerita: `about.html`.
- Nomor WhatsApp: cari `6288210152228` lalu ganti jika suatu saat berubah.
- Instagram: cari `agriva.official`.
- Lokasi peta: `contact.html`.

Catatan:
- Konten produk dan artikel saat ini adalah contoh/dummy untuk memudahkan penggantian.
- Foto menggunakan URL Unsplash, jadi perlu koneksi internet agar tampil.
- Checkout mengirim ringkasan keranjang melalui WhatsApp; pembayaran dan pengiriman dikonfirmasi manual oleh admin.
- Form kontak juga membuka WhatsApp. Email belum ditampilkan karena alamat email resmi belum diberikan.
