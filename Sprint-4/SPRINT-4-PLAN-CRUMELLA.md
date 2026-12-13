# Sprint 4 Plan — Crumella : Cake & Dessert (Kelompok 7)

Kelompok 7 · 13 Desember 2026

## 1. Tujuan Sprint 4

Memastikan seluruh fitur dan alur utama web **Crumella** di GitHub Pages (`https://rplunit052026.github.io/Kelompok-7/`) diuji langsung di browser, temuan bug ditindaklanjuti, tampilan dan fungsi konsisten, serta hasilnya terdokumentasi dan siap didemokan.

## 2. Ruang Lingkup & Area Pengujian

- **Navigasi & Header:** menu `Beranda`, `Menu`, `Cara pesan`, `Promo`, `Tentang`, `Kontak`, tombol `Masuk`, tombol `Keranjang` dan *badge*.
- **Hero & Banner:** tagline *"Sweet Moments, Better Days"*, tombol `Lihat menu` dan `Daftar & dapat diskon`.
- **Menu & Pencarian:** kolom pencarian, *chips* kategori, `Menu populer`, `Semua menu`, kartu produk.
- **Cara Pesan & Promo:** 4 langkah pemesanan, banner *"Get a sweet offer!"*, tombol `Daftar sekarang`.
- **Keranjang & Checkout:** tambah, ubah, hapus item, subtotal dan total, data pemesan, alamat, metode pembayaran.
- **Konfirmasi Pesanan:** *modal* `Pesanan diterima`, 4 tahap status, tombol `✕` dan `Kembali ke menu`.
- **Tentang, Kontak & Footer:** jam buka, lokasi, peta, `Chat WhatsApp`, email, Instagram.
- **Aksesibilitas & Responsif:** `aria-label`, navigasi keyboard, tampilan HP.
- **Admin (`admin.html`):** *splash*, *onboarding*, login, `Home`, kelola produk, `Pesanan masuk`, profil, `Reset Data Demo`, `Logout`.

## 3. Acceptance Criteria (AC)

- **AC-01:** `TC-01` s.d. `TC-10` dijalankan dan hasilnya (Lulus/Gagal) tercatat beserta bukti tangkapan layar.
- **AC-02:** Jumlah item, subtotal, total, dan *badge* keranjang sesuai; ringkasan *checkout* cocok dengan keranjang; data wajib yang kosong ditolak dengan pesan jelas.
- **AC-03:** Antarmuka, produk, ikon, dan navigasi berjalan baik di desktop dan HP.
- **AC-04:** Bug `High` dan `Medium` diperbaiki dan diuji ulang, atau dicatat alasan penundaannya; bug `Low` diperbaiki sesuai sisa waktu.
- **AC-05:** Nomor WhatsApp, email, Instagram, dan lokasi peta sudah diverifikasi; yang belum resmi dicatat untuk diganti.
- **AC-06:** Dokumentasi Sprint 4 dan panduan demo tersedia dan dapat diikuti kembali.
- **AC-07:** Admin hanya bisa diakses setelah login, dan perubahan produk serta pesanan konsisten dengan web pembeli.

## 4. Rencana Kerja

Usulan 5 hari kerja; sesuaikan dengan jadwal kelompok dan isi nama penanggung jawab.

| Hari | Kegiatan | Keluaran | PIC |
|---|---|---|---|
| 1 | Uji `TC-01` s.d. `TC-04`; verifikasi BUG-01, 02, 04, 06, 08 | Hasil uji dan bukti | |
| 2 | Uji `TC-05` s.d. `TC-10`; verifikasi BUG-03, 05, 07, 09, 10; verifikasi BUG-11, 12; catat bug baru | Hasil uji dan register bug terbaru | |
| 3 | Perbaiki bug `High` dan `Medium` | Kode diperbarui di GitHub Pages | |
| 4 | Perbaiki bug `Low`, uji ulang (*retest*) dan cek regresi; kumpulkan *User Feedback* | Status bug `FIXED` atau `DITUNDA` | |
| 5 | Susun dokumentasi, latihan demo | Laporan Sprint 4 | |

## 5. Prioritas Perbaikan Bug

Saat ini tercatat 12 bug `OPEN` (2 High, 4 Medium, 6 Low). Temuan berasal dari audit statis HTML, sehingga sebagian masih perlu dikonfirmasi di browser.

| Bug | Severity | Test case | Tindakan |
|---|---|---|---|
| BUG-01 Konten menu dan cara pesan kosong tanpa JavaScript | High | TC-03, TC-04 | Tambah konten statis atau `<noscript>`, serta *loading/error state* |
| BUG-02 Nilai dan syarat diskon tidak jelas | Medium | TC-02, TC-04 | Cantumkan besaran, syarat, masa berlaku |
| BUG-03 Klaim pelacakan dan pengantaran tidak sesuai | Medium | TC-02, TC-06, TC-07 | Sesuaikan teks; jelaskan area antar, ongkir, jam pesan |
| BUG-04 Ikon dan tombol kurang label aksesibel | Medium | TC-01, TC-03, TC-08 | Tambah `aria-label` dan `aria-live` |
| BUG-05 Peta dan alamat kurang spesifik | Medium | TC-07 | Pakai embed resmi dan alamat lengkap |
| BUG-06 Urutan navbar beda dengan urutan section | Low | TC-01 | Samakan urutan |
| BUG-07 Instagram bukan tautan, email belum pasti aktif | Low | TC-07 | Buat tautan, verifikasi email |
| BUG-08 Judul promo berbahasa Inggris | Low | TC-04 | Selaraskan bahasa; perbarui teks di test case dan demo |
| BUG-09 Hari dan jam buka menempel | Low | TC-07 | Pisahkan elemen teks |
| BUG-10 Alt teks dan nama gambar generik | Low | TC-02, TC-08 | Lengkapi alt, ganti nama berkas |
| BUG-11 Kredensial admin tampil di halaman login | High | TC-09 | Hapus teks bantuan, ganti password |
| BUG-12 Bahasa admin campuran | Low | TC-09, TC-10 | Selaraskan bahasa |

ID test di laporan bug (misalnya `TC-CNT-01`) berbeda dengan ID di Master Test Cases (`TC-01`). Kolom *Test case* di atas adalah usulan pemetaan agar keduanya bisa ditelusuri.

## 6. Rencana Demo

1. Header, menu navigasi, dan *hero*.
2. `Cara pesan`, pencarian, kategori, `Menu populer`, `Semua menu`, tambah ke keranjang.
3. Ubah dan hapus item, *checkout*, *modal* `Pesanan diterima` beserta 4 tahap status.
4. `Promo`, lalu alur `Masuk` / `Daftar sekarang`.
5. `Tentang`, `Kontak & Lokasi`, *footer*.
6. Tampilan HP dan ringkasan hasil pengujian.
7. Admin: login, kelola produk, `Pesanan masuk`, `Update status`, `Logout`.

Dibanding Demo Checklist awal, urutan ini menambahkan kategori, hapus item, tahap status, alur masuk, dan tampilan HP.

## 7. Definition of Done

- Semua test case punya status dan bukti.
- Tidak ada bug `Critical` atau `High` yang masih `OPEN`.
- Perbaikan sudah tayang di GitHub Pages dan lulus uji ulang.
- Register bug, hasil uji, dan panduan demo sudah diperbarui.

## 8. Risiko & Batasan

- Menu, pencarian, keranjang, login, dan *checkout* **belum diuji** pada audit awal, sehingga bug baru mungkin muncul dan butuh waktu tambahan.
- Nilai diskon, ongkir, area antar, dan kontak resmi perlu diputuskan kelompok sebelum BUG-02, 03, 05, dan 07 bisa ditutup.

## 9. Luaran Sprint 4 (Development & Integration)

| Luaran | Isi | Status |
|---|---|---|
| Sprint Backlog | Daftar kerja dari bagian 4 dan 5 beserta PIC | Belum |
| Product Release 3 | Versi web terbaru yang tayang di GitHub Pages | Belum |
| Integration Testing | Uji alur menu → keranjang → *checkout* → konfirmasi (`TC-03`, `TC-05`, `TC-06`, `TC-10`) | Belum |
| Updated Source Code | Kode hasil perbaikan di repositori | Belum |
| Bug Fixing Report | Register bug dengan status, perbaikan, dan hasil uji ulang | Belum |
| User Feedback | Catatan masukan dari beberapa pengguna yang mencoba alur pemesanan, beserta tindak lanjutnya | Belum |

*User Feedback* dikumpulkan pada Hari 4, setelah bug `High` dan `Medium` diperbaiki.
