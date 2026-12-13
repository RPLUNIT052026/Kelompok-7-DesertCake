# Master Test Cases — Website Crumella (Kelompok 7)

| | |
|---|---|
| **Objek Uji** | https://rplunit052026.github.io/Kelompok-7/ |
| **Dokumen Acuan** | `BUG-REPORT-CRUMELLA.md` |
| **Total Skenario** | 10 Test Case |
| **Hasil** |  1 PASS ·  8 FAIL ·  1 BLOCKED ·  0 PENDING |
| **Browser Uji** | Opera di Windows (sesuai tangkapan layar). Browser kedua (Chrome/Firefox) belum terdokumentasi |
| **Bukti** | Folder `bukti/` (10 berkas, daftar lengkap ada di bagian *Lampiran Bukti*) |

**Metode:** (1) inspeksi isi HTML lewat *View Page Source* (Ctrl+U), (2) pengamatan visual di browser, (3) uji keyboard manual dengan tombol Tab. Uji yang butuh DevTools (*Inspect*) atau perubahan lebar jendela dan belum dilakukan berstatus `BLOCKED`.

---

## Ringkasan Hasil

| No | Test ID | Work Package | Komponen yang diuji | Bug terkait | Severity | Status |
|---|---|---|---|---|---|---|
| 1 | [TC-CNT-01](#tc-cnt-01--konten-cadangan-saat-javascript-nonaktif) | WP-01 | Section `#cara`, `#menu` | BUG-01 | High |  `FAIL` |
| 2 | [TC-CNT-02](#tc-cnt-02--klaim-pantau-pesanan-info-antar-dan-jam-buka) | WP-01 | Hero dan footer | BUG-03 | Medium |  `FAIL` |
| 3 | [TC-CNT-03](#tc-cnt-03--kontak-lokasi-dan-peta-google-maps) | WP-01 | Kontak & Lokasi, peta | BUG-05 | Medium |  `FAIL` |
| 4 | [TC-CNT-04](#tc-cnt-04--tautan-instagram-dan-email-di-footer) | WP-01 | Footer (Instagram, email) | BUG-07 | Low |  `FAIL` |
| 5 | [TC-CNT-05](#tc-cnt-05--konsistensi-bahasa-antarmuka) | WP-01 | Section `#promo` | BUG-08 | Low |  `FAIL` |
| 6 | [TC-CNT-06](#tc-cnt-06--struktur-jam-buka) | WP-01 | Section Jam Buka | BUG-09 | Low |  `BLOCKED` |
| 7 | [TC-PRM-01](#tc-prm-01--rincian-promo-dan-diskon) | WP-02 | Section `#promo`, hero | BUG-02 | Medium |  `FAIL` |
| 8 | [TC-NAV-01](#tc-nav-01--urutan-navbar-dan-urutan-section) | WP-03 | Navbar dan urutan section | BUG-06 | Low |  `FAIL` |
| 9 | [TC-A11Y-01](#tc-a11y-01--label-aksesibel-pencarian-keranjang-dan-masuk) | WP-04 | Pencarian, Keranjang, Masuk | BUG-04 | Medium |  `PASS` (dengan catatan) |
| 10 | [TC-A11Y-02](#tc-a11y-02--gambar-alt-nama-berkas-dan-lazy-loading) | WP-04 | Gambar hero dan logo | BUG-10 | Low |  `FAIL` |

---

## 1. Konten, Fallback & Informasi Halaman (`WP-01`)

### TC-CNT-01 — Konten cadangan saat JavaScript nonaktif

| | |
|---|---|
| **Work Package** | WP-01 |
| **Komponen** | Section `#cara`, `#menu` |
| **Bug terkait** | BUG-01 (High) |
| **Status** |  `FAIL` |

**Langkah uji**
1. Buka web, tekan F12, lalu Ctrl+Shift+P, ketik *Disable JavaScript*, Enter, dan muat ulang halaman.
2. Lihat bagian *Cara pesan*, *Menu populer*, dan *Semua menu*.
3. Aktifkan kembali JavaScript dan muat ulang.

**Input / Fixture:** Halaman `https://rplunit052026.github.io/Kelompok-7/` dengan JavaScript nonaktif.

**Expected Result:** Dengan JS mati, tiap bagian menampilkan konten statis atau pesan pengganti (mis. tautan WhatsApp), bukan judul kosong. Dengan JS aktif, menu dan langkah pemesanan tampil normal.

**Actual Result:** Dengan JS mati, bagian Cara pesan, Menu populer, dan Semua menu kosong, tanpa isi maupun pesan pengganti. Pada View Page Source:
- `#cara` (baris 38–42) hanya berisi judul, paragraf pengantar, dan `<div class="steps" id="steps"></div>` yang kosong.
- `#menu` (baris 44–54) hanya berisi judul dan elemen kosong `#chips`, `#pop`, `#all`.

Langkah pemesanan, kategori, dan kartu menu dibuat oleh JavaScript. Dengan JS aktif, bagian Cara pesan tampil normal (4 langkah). Sesuai BUG-01.

**Bukti**

![Source #menu, baris 44–54]<img width="1250" height="236" alt="tc cnt 01 b source menu" src="https://github.com/user-attachments/assets/bb8d85ad-5fc5-4037-9513-e546068aae6f" />

*tc-cnt-01-b-source-menu.png — View Page Source `#menu`: hanya judul dan elemen kosong.*

![Source #cara dan #menu, baris 37–55]<img width="1266" height="352" alt="tc nav 01 b source cara dan menu" src="https://github.com/user-attachments/assets/03a1ed74-61e8-4e3d-81fb-be32ef015100" />

*tc-nav-01-b-source-cara-dan-menu.png — `#steps` pada baris 41 kosong (bukti ini juga dipakai TC-NAV-01).*

![Cara pesan dengan JavaScript aktif]<img width="1600" height="552" alt="tc cnt 01 a cara pesan js aktif" src="https://github.com/user-attachments/assets/a6a22f5e-a3c1-4be6-bc53-bb0cf1857f4f" />

*tc-cnt-01-a-cara-pesan-js-aktif.png — Cara pesan tampil normal saat JS aktif.*

---

### TC-CNT-02 — Klaim pantau pesanan, info antar, dan jam buka

| | |
|---|---|
| **Work Package** | WP-01 |
| **Komponen** | Hero dan footer (klaim pantau pesanan, jam buka) |
| **Bug terkait** | BUG-03 (Medium) |
| **Status** |  `FAIL` |

**Langkah uji**
1. Cari fitur atau halaman *Lacak pesanan*.
2. Cari informasi area antar, ongkir, estimasi waktu, dan kebijakan pesanan di luar jam buka.
3. Bandingkan kalimat *setiap hari* di footer dengan jam buka di bagian Kontak.

**Input / Fixture:** Halaman Beranda dan Kontak.

**Expected Result:** Janji *pantau sampai ke depan pintu* didukung fitur nyata, atau teksnya disesuaikan. Informasi antar dan kebijakan di luar jam buka tersedia. Kalimat footer tidak bertentangan dengan jam buka.

**Actual Result:**
- **Klaim pantau pesanan: sebagian terpenuhi.** Hero menyebut *pantau sampai ke depan pintumu*. Setelah memesan, muncul jendela *Pesanan diterima* dengan 4 tahap: Pesanan dikonfirmasi, Sedang dipanggang di dapur, Kurir menuju alamatmu, Sampai (selamat menikmati).
- **Info antar: tidak ada.** Area antar, ongkir, dan estimasi waktu tidak ditemukan di Cara pesan, Tentang, Kontak, maupun saat checkout.
- **Footer vs jam buka: bertentangan.** Footer menyebut pesan lewat website *setiap hari*, sedangkan jam buka dibatasi 08:00–20:00 (Senin–Jumat) dan 08:00–22:00 (Sabtu–Minggu). Tidak ada penjelasan untuk pesanan di luar jam buka.

Sebagian sesuai BUG-03.

**Bukti**

![Jendela Pesanan diterima]<img width="1599" height="899" alt="tc cnt 02 a modal pesanan diterima" src="https://github.com/user-attachments/assets/dfce5082-b603-4d7a-89fa-c65f06eb14c2" />

*tc-cnt-02-a-modal-pesanan-diterima.png — empat tahap pelacakan.*

![Footer]<img width="948" height="288" alt="tc cnt 04 a footer" src="https://github.com/user-attachments/assets/9d5f945f-7c3f-4016-add5-d6d6e45415d9" />

*tc-cnt-04-a-footer.png — kalimat "Pesan lewat website ini setiap hari".*

![Kontak dan jam buka]<img width="1160" height="603" alt="tc cnt 03 a kontak lokasi peta" src="https://github.com/user-attachments/assets/ab139cc3-003f-43ed-8b13-9cc5e031afb1" />

*tc-cnt-03-a-kontak-lokasi-peta.png — jam buka berbeda antara hari kerja dan akhir pekan.*

![Hero]<img width="1366" height="768" alt="tc nav 01 a navbar dan hero" src="https://github.com/user-attachments/assets/119f8738-ce89-4b3f-ace6-1e9b2511679b" />

*tc-nav-01-a-navbar-dan-hero.png — kalimat hero "pantau sampai ke depan pintumu".*

---

### TC-CNT-03 — Kontak, lokasi, dan peta Google Maps

| | |
|---|---|
| **Work Package** | WP-01 |
| **Komponen** | Kontak & Lokasi, embed Google Maps |
| **Bug terkait** | BUG-05 (Medium) |
| **Status** |  `FAIL` |

**Langkah uji**
1. Gulir ke *Kontak & Lokasi* dan tunggu peta termuat.
2. Periksa pin peta menunjuk toko atau Lapangan Merdeka.
3. Cek alamat teks dan tautan *Open in Maps* di pojok peta.
4. Ulangi di Chrome dan satu browser lain.

**Input / Fixture:** Browser Chrome, serta Opera atau Firefox.

**Expected Result:** Peta tampil di semua browser, menunjuk lokasi yang benar, dan alamat lengkap (nama jalan) serta tautan ke Google Maps tersedia.

**Actual Result:** Peta tampil dengan pin di Lapangan Merdeka Langsa, dan tautan *Open in Maps* (berbahasa Inggris) ada di pojok peta. Alamat teks hanya *Sekitar Lapangan Merdeka, Kota Langsa, Aceh*, tanpa nama jalan. Yang bermasalah tinggal alamat yang kurang lengkap. Sebagian sesuai BUG-05.


**Bukti**

![Kontak dan peta]<img width="1160" height="603" alt="tc cnt 03 a kontak lokasi peta" src="https://github.com/user-attachments/assets/f2c273af-1f8e-488e-aa1c-e4fe417f983f" />

*tc-cnt-03-a-kontak-lokasi-peta.png — peta, alamat tanpa nama jalan, dan tombol WhatsApp.*

---

### TC-CNT-04 — Tautan Instagram dan email di footer

| | |
|---|---|
| **Work Package** | WP-01 |
| **Komponen** | Footer: Instagram dan email |
| **Bug terkait** | BUG-07 (Low) |
| **Status** |  `FAIL` |

**Langkah uji**
1. Klik `@crumella.id`.
2. Klik `halo@crumella.id`.
3. (Opsional) Kirim email uji dan cek apakah ada pesan gagal terkirim.

**Input / Fixture:** Footer halaman.

**Expected Result:** Instagram dapat diklik dan membuka akun yang benar di tab baru. Email membuka aplikasi surat dan alamat aktif (tidak bounce).

**Actual Result:** `@crumella.id` hanya teks biasa dan tidak bisa diklik. `halo@crumella.id` sudah berupa tautan (bergaris bawah). Sesuai BUG-07. Keaktifan alamat email (langkah 3) belum diuji.

**Bukti**

![Footer]<img width="948" height="288" alt="tc cnt 04 a footer" src="https://github.com/user-attachments/assets/ef11a4ff-92b5-425a-88bf-c6bb877166ae" />

*tc-cnt-04-a-footer.png — email bergaris bawah, Instagram tanpa garis bawah.*

---

### TC-CNT-05 — Konsistensi bahasa antarmuka

| | |
|---|---|
| **Work Package** | WP-01 |
| **Komponen** | Section `#promo`, judul |
| **Bug terkait** | BUG-08 (Low) |
| **Status** |  `FAIL` |

**Langkah uji:** Baca seluruh judul dan teks tombol di halaman, lalu catat yang berbahasa Inggris.

**Input / Fixture:** Seluruh halaman.

**Expected Result:** Bahasa antarmuka konsisten (Indonesia), atau pemakaian bahasa Inggris pada judul merek memang disengaja dan seragam.

**Actual Result:** Judul promo *Get a sweet offer!* berbahasa Inggris, sedangkan teks pendamping dan bagian lain berbahasa Indonesia. Sesuai BUG-08.

**Bukti**

![Judul promo]<img width="1233" height="605" alt="tc cnt 05 a promo judul inggris" src="https://github.com/user-attachments/assets/12482217-bac2-47b5-9de3-f9920e8f3a76" />

*tc-cnt-05-a-promo-judul-inggris.png — "Get a sweet offer!" di tengah teks berbahasa Indonesia.*

---

### TC-CNT-06 — Struktur jam buka

| | |
|---|---|
| **Work Package** | WP-01 |
| **Komponen** | Section Jam Buka |
| **Bug terkait** | BUG-09 (Low) |
| **Status** |  `BLOCKED` |

**Langkah uji**
1. Lihat bagian *Jam Buka* di layar.
2. Klik kanan, *Inspect*, dan cek apakah hari dan jam berada di elemen terpisah.
3. Perkecil jendela ke lebar 390 px.

**Input / Fixture:** Desktop dan lebar 390 px.

**Expected Result:** Hari dan jam terpisah jelas (tidak tertulis menempel seperti `Jumat08:00`) pada tampilan visual dan struktur HTML.

**Actual Result:** Di desktop, hari dan jam tampil terpisah (*Senin - Jumat* di kiri, *08:00 - 20:00* di kanan). Teks terbaca menempel (`Jumat08:00`) hanya pada isi HTML. Struktur elemen dan lebar 390 px belum dicek di browser, jadi belum bisa disimpulkan.

**Bukti**

![Jam buka di desktop]<img width="1160" height="603" alt="tc cnt 03 a kontak lokasi peta" src="https://github.com/user-attachments/assets/f0dcd605-19ec-4017-8963-1ab1802a4f9e" />

*tc-cnt-03-a-kontak-lokasi-peta.png — tampilan desktop (langkah 1).*

---

## 2. Promo & Diskon (`WP-02`)

### TC-PRM-01 — Rincian promo dan diskon

| | |
|---|---|
| **Work Package** | WP-02 |
| **Komponen** | Section `#promo` (tombol *Daftar sekarang*) dan hero (tombol *Daftar & dapat diskon*) |
| **Bug terkait** | BUG-02 (Medium) |
| **Status** |  `FAIL` |

**Langkah uji:** Baca bagian *Get a sweet offer!* dan teks pada tombol daftar. Catat apakah tertulis besaran diskon, minimal belanja, masa berlaku, dan syarat.

**Input / Fixture:** Halaman Beranda.

**Expected Result:** Nilai diskon (persen atau rupiah), syarat, dan masa berlaku dicantumkan jelas.

**Actual Result:** Teks promo hanya menyebut diskon spesial untuk pesanan pertama, tanpa besaran, syarat, dan masa berlaku. Tombol di bagian promo bertuliskan *Daftar sekarang*, sedangkan tombol di hero bertuliskan *Daftar & dapat diskon*. Sesuai BUG-02.

**Bukti**

![Section promo]<img width="1231" height="459" alt="tc prm 01 a promo tombol" src="https://github.com/user-attachments/assets/dd861b07-411d-47e8-a9f6-7781ddc0b07b" />

*tc-prm-01-a-promo-tombol.png — teks promo dan tombol "Daftar sekarang".*

![Hero]<img width="1366" height="768" alt="tc nav 01 a navbar dan hero" src="https://github.com/user-attachments/assets/e7472f56-e70b-4dac-b9e3-235f1881c1a9" />

*tc-nav-01-a-navbar-dan-hero.png — tombol hero "Daftar & dapat diskon".*

---

## 3. Navigasi (`WP-03`)

### TC-NAV-01 — Urutan navbar dan urutan section

| | |
|---|---|
| **Work Package** | WP-03 |
| **Komponen** | Navbar vs urutan section |
| **Bug terkait** | BUG-06 (Low) |
| **Status** |  `FAIL` |

**Langkah uji**
1. Catat urutan navbar dari kiri ke kanan.
2. Gulir halaman dari atas ke bawah dan catat urutan section.
3. Bandingkan keduanya.

**Input / Fixture:** Navbar: Beranda, Menu, Cara pesan, Promo, Tentang, Kontak.

**Expected Result:** Urutan navbar sama dengan urutan section di halaman.

**Actual Result:** Navbar berurutan *Menu* lalu *Cara pesan*. Pada View Page Source, `id="cara"` berada di baris 38 dan `id="menu"` di baris 44, sehingga di halaman *Cara pesan* muncul lebih dulu daripada *Menu*. Urutannya tertukar. Sesuai BUG-06.

**Bukti**

![Navbar]<img width="1366" height="768" alt="tc nav 01 a navbar dan hero" src="https://github.com/user-attachments/assets/bfe16d9a-fa17-49b8-a516-c6cef40bf7a3" />

*tc-nav-01-a-navbar-dan-hero.png — urutan navbar.*

![Source #cara dan #menu]<img width="1266" height="352" alt="tc nav 01 b source cara dan menu" src="https://github.com/user-attachments/assets/f14acdf9-660b-433e-a175-eb32b4886bd1" />

*tc-nav-01-b-source-cara-dan-menu.png — `#cara` (baris 38) berada sebelum `#menu` (baris 44).*

---

## 4. Aksesibilitas (`WP-04`)

### TC-A11Y-01 — Label aksesibel pencarian, Keranjang, dan Masuk

| | |
|---|---|
| **Work Package** | WP-04 |
| **Komponen** | Tombol Masuk, tombol Keranjang (header), dan kolom pencarian (section Menu) |
| **Bug terkait** | BUG-04 (Medium) |
| **Status** |  `PASS`  |

**Langkah uji**
1. Klik kanan ikon 🔍, tombol *Keranjang*, dan *Masuk*, lalu pilih *Inspect* (atau lihat lewat View Page Source).
2. Cek atribut `aria-label` atau `<label>` pada masing-masing.
3. Tekan Tab di keyboard dan pastikan ketiganya bisa difokuskan.

**Input / Fixture:** Header halaman dan section Menu.

**Expected Result:** Semua kontrol punya label aksesibel (mis. *Cari menu*, *Keranjang, 0 item*), bisa difokuskan lewat keyboard, dan jumlah keranjang tidak menempel pada teks.

**Actual Result:**

| Kontrol | Temuan pada source | Hasil |
|---|---|---|
| Masuk (baris 18) | `<button class="pill out" id="authBtn">Masuk</button>`. Tidak ada `aria-label`, tetapi teks tombol menjadi nama aksesibel |  |
| Keranjang (baris 19) | `aria-label="Buka keranjang"`. Label ini menggantikan teks tombol, jadi "Keranjang0" tidak terbaca menempel oleh pembaca layar |  |
| Pencarian (baris 48) | Ikon 🔍 diberi `aria-hidden="true"`, kolom input diberi `aria-label="Cari menu"` |  |
| Fokus keyboard (Tab) | Fokus berpindah dari Masuk ke Keranjang, lalu ke kolom pencarian *Cari dessert, pastry, atau minuman* (dicatat manual oleh penguji) |  |

**Catatan:** `aria-label` keranjang tidak memuat jumlah item (`<span id="cnt">0</span>`), sehingga jumlahnya tidak ikut diumumkan pembaca layar. Contoh pada Expected Result (*Keranjang, 0 item*) tidak terpenuhi persis. Ini saran perbaikan, bukan kegagalan, karena label dan fokus keyboard sudah ada. Apakah `aria-label` diperbarui oleh JavaScript saat jumlah berubah belum dicek.

Temuan ini **tidak mendukung** deskripsi awal BUG-04 (*Keranjang0* menempel dan pencarian hanya emoji). Disarankan BUG-04 direvisi atau diturunkan severity-nya.

**Bukti**

![Source header]<img width="1306" height="147" alt="tc a11y 01 a source header" src="https://github.com/user-attachments/assets/84991968-45d5-447d-b716-ab46b0c4d884" />

*tc-a11y-01-a-source-header.png — baris 15–20: tombol Masuk dan Keranjang beserta `aria-label`.*

![Source pencarian]<img width="1250" height="236" alt="tc cnt 01 b source menu" src="https://github.com/user-attachments/assets/460687bd-bcec-4272-8007-84f1fb2bb45e" />

*tc-cnt-01-b-source-menu.png — baris 48: ikon `aria-hidden` dan `aria-label="Cari menu"`.*

---

### TC-A11Y-02 — Gambar: alt, nama berkas, dan lazy loading

| | |
|---|---|
| **Work Package** | WP-04 |
| **Komponen** | Gambar hero dan footer |
| **Bug terkait** | BUG-10 (Low) |
| **Status** |  `FAIL` |

**Langkah uji**
1. Inspect tiap gambar dan catat atribut `alt`.
2. Catat nama berkas gambar (mis. `image-01.png`).
3. Cek atribut `loading`.

**Input / Fixture:** Gambar hero (red velvet, lava cake) dan logo footer.

**Expected Result:** Setiap gambar punya alt deskriptif, nama berkas bermakna, dan gambar di bawah layar memakai `loading="lazy"`.

**Actual Result:** Logo memakai berkas `image-01.png` (nama tidak deskriptif) dengan alt *Logo Crumella*. Alt gambar hero sudah deskriptif. Sesuai BUG-10. Atribut `loading` belum dicatat.



---

## Matriks Keterlacakan Bug → Test Case

| Bug ID | Severity | Test Case | Status | Kesimpulan terhadap bug |
|---|---|---|---|---|
| BUG-01 | High | `TC-CNT-01` |  `FAIL` | Terkonfirmasi |
| BUG-02 | Medium | `TC-PRM-01` |  `FAIL` | Terkonfirmasi |
| BUG-03 | Medium | `TC-CNT-02` |  `FAIL` | Sebagian: fitur pelacakan ada, info antar tidak ada, footer bertentangan dengan jam buka |
| BUG-04 | Medium | `TC-A11Y-01` |  `PASS` | Tidak terbukti sebagai kegagalan. Hanya saran: sertakan jumlah item pada `aria-label` keranjang |
| BUG-05 | Medium | `TC-CNT-03` |  `FAIL` | Sebagian: peta benar, alamat tanpa nama jalan |
| BUG-06 | Low | `TC-NAV-01` |  `FAIL` | Terkonfirmasi |
| BUG-07 | Low | `TC-CNT-04` |  `FAIL` | Terkonfirmasi: Instagram bukan tautan. Keaktifan email belum diuji |
| BUG-08 | Low | `TC-CNT-05` |  `FAIL` | Terkonfirmasi |
| BUG-09 | Low | `TC-CNT-06` |  `BLOCKED` | Belum dapat disimpulkan |
| BUG-10 | Low | `TC-A11Y-02` |  `FAIL` | Terkonfirmasi (nama berkas). Alt hero sudah baik |

---

## Lampiran Bukti

Semua berkas ada di folder `bukti/`.

| Berkas | Menunjukkan | Dipakai oleh |
|---|---|---|
| `tc-cnt-01-a-cara-pesan-js-aktif.png` | Bagian Cara pesan tampil normal saat JS aktif | TC-CNT-01 |
| `tc-cnt-01-b-source-menu.png` | View Page Source `#menu` (baris 44–54), elemen kosong dan `aria-label="Cari menu"` | TC-CNT-01, TC-A11Y-01 |
| `tc-cnt-02-a-modal-pesanan-diterima.png` | Jendela *Pesanan diterima* dengan 4 tahap pelacakan (foto layar) | TC-CNT-02 |
| `tc-cnt-03-a-kontak-lokasi-peta.png` | Kontak & Lokasi: jam buka, alamat, peta, tombol WhatsApp | TC-CNT-02, TC-CNT-03, TC-CNT-06 |
| `tc-cnt-04-a-footer.png` | Footer: email bergaris bawah, Instagram teks biasa, kalimat *setiap hari* | TC-CNT-02, TC-CNT-04 |
| `tc-cnt-05-a-promo-judul-inggris.png` | Judul promo *Get a sweet offer!* | TC-CNT-05 |
| `tc-prm-01-a-promo-tombol.png` | Teks promo dan tombol *Daftar sekarang* | TC-PRM-01 |
| `tc-nav-01-a-navbar-dan-hero.png` | Navbar dan hero (tombol *Daftar & dapat diskon*, kalimat *pantau sampai ke depan pintumu*) | TC-NAV-01, TC-PRM-01, TC-CNT-02 |
| `tc-nav-01-b-source-cara-dan-menu.png` | View Page Source baris 37–55: `#cara` (baris 38) sebelum `#menu` (baris 44) | TC-NAV-01, TC-CNT-01 |
| `tc-a11y-01-a-source-header.png` | View Page Source baris 15–20: tombol Masuk dan Keranjang | TC-A11Y-01 |

---

## Catatan Cakupan

- Fungsi menu, pencarian, keranjang, login, checkout, tampilan responsif, dan kinerja belum diuji secara fungsional karena berjalan lewat JavaScript.
- Halaman admin (`admin.html`) belum termasuk dalam master test case ini.
