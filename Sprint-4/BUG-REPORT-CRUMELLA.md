# Bug & Improvement Notes — Crumella (Kelompok 7)

## 1. Status Bug Fungsional
Tidak ditemukan bug fungsional penghambat pada konten statis yang diaudit. Fitur berbasis JavaScript (menu, pencarian, keranjang, login, checkout) belum diuji dan perlu diverifikasi manual di browser.

## 2. Catatan Konfigurasi & Penyempurnaan Lanjutan
| ID | Kategori | Catatan / Rencana Tindak Lanjut | Status |
|---|---|---|---|
| `NOTE-01` | Konten Inti | Daftar menu dan langkah "Cara pesan" dirender lewat JavaScript tanpa fallback; bila JS gagal, hanya judul kosong yang tampil. Akan ditambahkan konten statis atau `<noscript>` berisi tautan WhatsApp, serta *loading/error state*. | `PLANNED` |
| `NOTE-02` | Promo | Promo "diskon spesial" belum mencantumkan besaran, syarat, dan masa berlaku. Akan dilengkapi nilai diskon, minimal belanja, dan periode promo. | `PLANNED` |
| `NOTE-03` | Konten & Fitur | Hero menjanjikan pantauan pesanan sampai ke pintu, tetapi belum ada fitur "Lacak pesanan", info area antar, ongkir, atau kebijakan pesanan di luar jam buka. Akan ditambahkan fitur/informasi tersebut atau teks disesuaikan. | `PLANNED` |
| `NOTE-04` | Aksesibilitas | Ikon pencarian (🔍) dan tombol "Keranjang0" belum punya label aksesibel. Akan ditambahkan `aria-label`, `placeholder`/`<label>` pada input pencarian, dan `aria-live` untuk jumlah keranjang. | `PLANNED` |
| `NOTE-05` | Kontak & Lokasi | Embed Google Maps memakai format tidak resmi dan hanya mencari "Lapangan Merdeka Langsa"; alamat belum spesifik. Akan diganti kode embed resmi dengan lokasi toko, alamat lengkap, dan tautan "Buka di Google Maps". | `PLANNED` |
| `NOTE-06` | Navigasi | Urutan navbar ("Menu" sebelum "Cara pesan") berbeda dengan urutan section di halaman. Akan diselaraskan. | `NOTED` |
| `NOTE-07` | Kontak | Instagram `@crumella.id` belum berupa tautan, dan email `halo@crumella.id` perlu dipastikan aktif. Akan dijadikan tautan dan email diverifikasi atau diganti. | `NOTED` |
| `NOTE-08` | Bahasa | Judul promo "Get a sweet offer!" berbahasa Inggris, sedangkan halaman berbahasa Indonesia. Akan diselaraskan atau dijadikan gaya merek yang konsisten. | `NOTED` |
| `NOTE-09` | Tampilan | Jam buka terbaca "Senin - Jumat08:00 - 20:00" tanpa pemisah hari dan jam. Akan dipisah dengan elemen/spasi eksplisit. | `NOTED` |
| `NOTE-10` | Aksesibilitas & Aset | Nama berkas logo generik (`image-01.png`) dan alt gambar hero belum terkonfirmasi. Akan diberi nama berkas bermakna, alt deskriptif, dan `loading="lazy"`. | `NOTED` |

## 3. Temuan (untuk Bug Report)

| No | Temuan | Test Case | Saran |
|---|---|---|---|
| 1 | Tidak ada kode / nomor pesanan setelah checkout | `BB-CO-01`, `BB-TR-01` | Tampilkan kode pesanan di jendela `Pesanan diterima` |
| 2 | Nama penerima menerima angka/simbol | `BB-CO-04` | Validasi hanya huruf dan spasi |
| 3 | Alamat 1 karakter diterima | `BB-CO-07` | Tentukan panjang minimal alamat |
| 4 | Tidak ada batas panjang nama | `BB-CO-06` | Tambah `maxlength` |
| 5 | Tidak ada kontak pembeli (WhatsApp/telepon) | `BB-CO-08` | Tambah field kontak agar penjual bisa konfirmasi |
| 6 | Tidak ada input pelacakan, garis waktu status hanya tampil sesaat setelah checkout | `BB-TR-02`, `BB-TR-03` | Sediakan cara melacak pesanan lewat kode atau nama |
| 7 | Info area antar, ongkir, estimasi waktu belum ada, footer bertentangan dengan jam buka | `BB-IN-01` s/d `BB-IN-04` | Lengkapi informasi dan samakan jam buka |
| 8 | Pesan validasi dan label masih bahasa Inggris (`Please fill out this field.`, `Delivery`, `Your sweet cart`) | `BB-CO-02`, `BB-KR-01` | Samakan ke bahasa Indonesia |
| 9 | Tidak ada batas maksimal kuantitas (25 porsi diterima) | `BB-KR-05` | Tentukan batas maksimal sesuai stok |

---

## 4. Area yang Belum Teruji
Menu & pencarian, keranjang, login/daftar, checkout (diskon & WhatsApp), responsif mobile, dan kinerja (Lighthouse).
