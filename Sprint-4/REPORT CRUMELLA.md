# Laporan Sprint 4 — Crumella : Cake & Dessert (Kelompok 7)

**Tanggal laporan:** 13 Desember 2026
**Objek uji:** https://rplunit052026.github.io/Kelompok-7/
**Status sprint:** Belum selesai. Audit statis sudah dilakukan, pengujian fungsional di browser belum tercatat.

## 1. Tujuan Sprint 4

Memastikan seluruh fitur dan alur utama web Crumella berjalan baik, konsisten secara visual maupun fungsional, serta terdokumentasi dengan jelas.

## 2. Ringkasan Hasil

| Indikator | Jumlah |
|---|---|
| Test case direncanakan | 10 |
| Test case sudah dijalankan | 0 |
| Temuan bug (audit statis, 9 dan 13 Desember 2026) | 12 |
| Bug `OPEN` | 12 (2 High, 4 Medium, 6 Low) |
| Bug `FIXED` | 0 |

Audit dilakukan terhadap HTML yang dikirim server, tanpa menjalankan JavaScript. Daftar menu, pencarian, keranjang, login, dan *checkout* belum diuji.

## 3. Hasil Pengujian per Test Case

Isi kolom **Hasil** dengan `Lulus` atau `Gagal` setelah diuji di browser.

| ID | Modul | Temuan audit terkait | Hasil | Bukti / Catatan |
|---|---|---|---|---|
| TC-01 | Navigasi & Header | BUG-04, BUG-06 | Belum diuji | |
| TC-02 | Hero & Banner | BUG-02, BUG-03, BUG-10 | Belum diuji | |
| TC-03 | Menu, Pencarian & Kategori | BUG-01, BUG-04 | Belum diuji | |
| TC-04 | Cara Pesan & Promo | BUG-01, BUG-02, BUG-08 | Belum diuji | |
| TC-05 | Keranjang & Checkout | Belum ada (belum teraudit) | Belum diuji | |
| TC-06 | Konfirmasi Pesanan | BUG-03 | Belum diuji | |
| TC-07 | Tentang, Kontak & Footer | BUG-03, 05, 07, 09, 10 | Belum diuji | |
| TC-08 | Aksesibilitas & Responsif | BUG-04, BUG-10 | Belum diuji | |
| TC-09 | Admin: Login & Dashboard | BUG-11, BUG-12 | Belum diuji | |
| TC-10 | Admin: Menu, Pesanan & Profil | BUG-12 | Belum diuji | |

## 4. Laporan Bug

| ID | Severity | Temuan | Rekomendasi | Status |
|---|---|---|---|---|
| BUG-01 | High | Konten menu dan cara pesan kosong pada HTML awal | Konten statis atau `<noscript>`, *loading/error state* | OPEN |
| BUG-02 | Medium | Nilai dan syarat diskon tidak jelas | Cantumkan besaran, syarat, masa berlaku | OPEN |
| BUG-03 | Medium | Klaim pelacakan dan pengantaran tidak tampak di halaman | Sediakan fitur atau ubah teks; jelaskan ongkir dan area | OPEN |
| BUG-04 | Medium | Ikon dan tombol kurang label aksesibel | Tambah `aria-label` dan `aria-live` | OPEN |
| BUG-05 | Medium | Peta berpotensi gagal tampil, alamat tidak spesifik | Embed resmi Google Maps dan alamat lengkap | OPEN |
| BUG-06 | Low | Urutan navbar beda dengan urutan section | Samakan urutan | OPEN |
| BUG-07 | Low | Instagram bukan tautan, email belum terbukti aktif | Buat tautan, verifikasi email | OPEN |
| BUG-08 | Low | Judul promo berbahasa Inggris | Selaraskan bahasa | OPEN |
| BUG-09 | Low | Hari dan jam buka terbaca menempel | Pisahkan elemen teks | OPEN |
| BUG-10 | Low | Alt teks belum terkonfirmasi, nama gambar generik | Lengkapi alt, ganti nama berkas | OPEN |
| BUG-11 | High | Kredensial admin tampil di halaman login | Hapus teks bantuan, ganti password | OPEN |
| BUG-12 | Low | Bahasa admin campuran | Selaraskan bahasa | OPEN |

Sebagian temuan masih berupa dugaan dan perlu diverifikasi di browser.

## 5. Status Acceptance Criteria

| AC | Kriteria | Status |
|---|---|---|
| AC-01 | Seluruh alur utama diuji dan hasilnya tercatat | Belum terpenuhi |
| AC-02 | Perhitungan keranjang dan ringkasan *checkout* sesuai | Belum diuji |
| AC-03 | Antarmuka, ikon, dan navigasi berjalan baik | Belum terpenuhi (ada bug terbuka) |
| AC-04 | Kontak dan lokasi resmi diverifikasi, batasan alur pesanan dicatat | Belum terpenuhi |
| AC-05 | Dokumentasi dan panduan demo tersedia | Sebagian: test case, demo checklist, dan register bug sudah ada |

## 6. Panduan Demonstrasi

1. Buka web, tunjukkan menu *header*, tombol `Masuk` dan `Keranjang`, serta *hero* beserta tombolnya.
2. Tunjukkan `Cara pesan` dan `Menu` (pencarian, `Menu populer`, `Semua menu`), tambahkan produk, lalu ubah jumlah di `Keranjang`.
3. Lanjutkan pemesanan, isi data, selesaikan pesanan, lalu tunjukkan `Promo` dan tombol `Daftar sekarang`.
4. Tunjukkan `Tentang`, `Kontak & Lokasi`, *footer*, dan ringkasan hasil pengujian.
5. Tunjukkan admin: login, kelola produk, `Pesanan masuk`, `Update status`, `Logout`.

## 7. Kesimpulan & Tindak Lanjut

Crumella **belum dapat dinyatakan lulus Sprint 4** karena test case belum dijalankan dan 12 temuan masih terbuka. Langkah berikutnya:

1. Jalankan TC-01 s.d. TC-10 dan lampirkan tangkapan layar.
2. Verifikasi dan perbaiki BUG-01 dan BUG-11, lalu bug Medium (BUG-02 s.d. BUG-05).
3. Perbaiki bug Low, lakukan uji ulang, dan perbarui status.
4. Perbarui laporan ini serta kumpulkan *User Feedback*.
