# Black Box & White Box Testing — Crumella (Kelompok 7)

Objek uji: Web **Crumella** (`https://rplunit052026.github.io/Kelompok-7/`), browser desktop.

Struktur form checkout Crumella: `Nama penerima`, `Alamat pengiriman`, `Metode pembayaran` (Transfer bank / E-wallet / Bayar di tempat (COD)), `Ringkasan pesanan`. Checkout hanya bisa dibuka dari keranjang (`Your sweet cart`). Tidak ada kolom WhatsApp dan tidak ada kode pesanan.

> Bukti: screenshot di `Testing/dokumentasi/`.

---

# BAGIAN A — BLACK BOX TESTING

Teknik: **Equivalence Partitioning (EP)**, **Boundary Value Analysis (BVA)**, dan uji fungsional alur.

## A.1 Form Checkout (EP & BVA)

| ID | Input / Skenario | Kelas | Hasil yang Diharapkan | Hasil Aktual | Status | Bukti |
|---|---|---|---|---|---|---|
| `BB-CO-01` | Semua field valid (nama, alamat, metode bayar), lalu kirim | Valid | Pesanan terkirim, muncul jendela `Pesanan diterima` + kode pesanan | Jendela `Pesanan diterima` tampil dengan 4 tahap status. Tidak ada kode pesanan | `FAIL` | `BB-CO-01.png` |
| `BB-CO-02` | `Nama penerima` kosong | Invalid | Muncul pesan error, pesanan tidak terkirim | Muncul "Please fill out this field." pada `Nama penerima`, pesanan tidak terkirim | `PASS` | `BB-CO-02.png` |
| `BB-CO-03` | `Alamat pengiriman` kosong | Invalid | Muncul pesan error | Muncul "Please fill out this field." pada `Alamat pengiriman` | `PASS` | `BB-CO-03.png` |
| `BB-CO-04` | `Nama penerima` hanya angka/simbol | Invalid | Ditolak | Diterima, muncul `Pesanan diterima` | `FAIL` | `BB-CO-04.png` |
| `BB-CO-05` | `Nama penerima` 1 huruf | BVA batas bawah | Diterima | Diterima, muncul `Pesanan diterima` | `PASS` | `BB-CO-05.png` |
| `BB-CO-06` | `Nama penerima` sangat panjang (±100 huruf) | BVA atas | Ditolak, atau diterima dengan tampilan tidak rusak | Diterima, tampilan tidak rusak. Tidak ada batas panjang nama | `PASS` | `BB-CO-06.png` |
| `BB-CO-07` | `Alamat pengiriman` 1 karakter | BVA batas bawah | Ditolak (alamat tidak lengkap) | Diterima, muncul `Pesanan diterima` | `FAIL` | `BB-CO-07.png` |
| `BB-CO-08` | Field wajib lain dikosongkan | Invalid | Muncul pesan error | Tidak ada field wajib lain selain nama dan alamat | `BLOCKED` | — |
| `BB-CO-09` | Semua field dikosongkan | Invalid | Pesan error, pesanan tidak terkirim | Muncul "Please fill out this field." pada `Nama penerima`, pesanan tidak terkirim | `PASS` | `BB-CO-09.png` |
| `BB-CO-10` | Akses checkout tanpa item di keranjang | Invalid | Checkout tidak bisa dibuka | Keranjang kosong hanya menampilkan "Keranjangmu masih kosong. Pilih dessert favoritmu dulu." dan tombol `Lihat menu`, tidak ada tombol `Checkout` | `PASS` | `BB-KR-06.png` |

## A.2 Keranjang (EP & BVA)

| ID | Skenario | Hasil yang Diharapkan | Hasil Aktual | Status | Bukti |
|---|---|---|---|---|---|
| `BB-KR-01` | Tambah 1 produk (`Red Velvet Berry Slice`) | Item muncul, subtotal benar | Item muncul, kuantitas 1, `Subtotal Rp 28.000`, `Delivery Rp 15.000`, `Total Rp 43.000` | `PASS` | `BB-KR-01.png` |
| `BB-KR-02` | Tambah produk yang sama sekali lagi (klik `+`) | Kuantitas bertambah, total diperbarui | Kuantitas jadi 2, `Subtotal Rp 56.000`, `Total Rp 71.000` | `PASS` | `BB-KR-02.png` |
| `BB-KR-03` | Kurangi kuantitas dari 1 (klik `−`) | Item dihapus atau kuantitas tetap 1 | Item terhapus, keranjang menampilkan "Keranjangmu masih kosong. Pilih dessert favoritmu dulu." dan tombol `Lihat menu` | `PASS` | `BB-KR-03.png` |
| `BB-KR-05` | Tambah kuantitas berkali-kali (sampai 25) | Total sesuai atau ada batas maksimal | `Berry Cheesecake` kuantitas 25: `Subtotal Rp 700.000`, `Delivery Rp 15.000`, `Total Rp 715.000`. Hitungan benar, tidak ada batas maksimal | `PASS` | `BB-KR-05.png` |
| `BB-KR-06` | Hapus item (ikon tempat sampah) | Item hilang, total diperbarui | Item terhapus, keranjang kosong dengan tombol `Lihat menu` | `PASS` | `BB-KR-06.png` |

> Kuantitas diubah lewat tombol `−` dan `+` (tidak ada kolom ketik), jadi nilai 0 dan negatif diuji lewat tombol.

## A.3 Status Pesanan (jendela `Pesanan diterima`)

Crumella tidak memakai kode pesanan. Status pesanan tampil sebagai garis waktu 4 tahap setelah checkout.

| ID | Skenario | Hasil yang Diharapkan | Hasil Aktual | Status | Bukti |
|---|---|---|---|---|---|
| `BB-TR-01` | Lihat status setelah checkout berhasil | Status pesanan tampil | Tampil 4 tahap: `Pesanan dikonfirmasi`, `Sedang dipanggang di dapur`, `Kurir menuju alamatmu`, `Sampai, selamat menikmati`. Tahap aktif: `Pesanan dikonfirmasi` | `PASS` | `BB-CO-01.png` |
| `BB-TR-02` | Cari pesanan dengan kode kosong | Peringatan input kosong | Tidak ada input kode | `BLOCKED` | — |
| `BB-TR-03` | Cari pesanan dengan kode tidak terdaftar | Pesan "tidak ditemukan" | Tidak ada input kode | `BLOCKED` | — |

## A.4 Informasi Pengiriman & Jam Buka (acuan `TC-CNT-02`)

| ID | Skenario | Hasil yang Diharapkan | Hasil Aktual | Status |
|---|---|---|---|---|
| `BB-IN-01` | Cek info area antar | Area antar tertulis jelas | Tidak ada info area antar | `FAIL` |
| `BB-IN-02` | Cek info ongkir | Ongkir / cara hitung tertulis di halaman informasi | Ongkir flat `Rp 15.000` hanya muncul di keranjang. Tidak dijelaskan di halaman informasi | `FAIL` |
| `BB-IN-03` | Cek estimasi waktu | Estimasi waktu tertulis | Tidak ada estimasi waktu | `FAIL` |
| `BB-IN-04` | Konsistensi jam buka vs footer | Informasi konsisten | Footer menulis pesan lewat website setiap hari, bertentangan dengan jam buka | `FAIL` |

---

# BAGIAN B — WHITE BOX TESTING

Teknik: **Basis Path Testing** (*Flow Graph*, *Cyclomatic Complexity*, jalur independen).

> Pseudocode di bawah disusun dari perilaku web yang terlihat di screenshot. Cocokkan dengan kode JS asli sebelum dikumpulkan. Validasi pesan "Please fill out this field." berasal dari browser (atribut `required` pada form), jadi cabang `if` pada kode bisa berbeda.

## B.1 Proses `kirimPesanan()` (submit form checkout)

```
1 mulai (klik kirim pesanan)
2 if (nama kosong)       → 3 tampil error nama     → 7
4 if (alamat kosong)     → 5 tampil error alamat   → 7
6 simpan pesanan, tampil jendela "Pesanan diterima"
7 selesai
```

**Edge (E = 8):** 1→2, 2→3, 2→4, 3→7, 4→5, 4→6, 5→7, 6→7
**Node (N = 7)**

**Cyclomatic Complexity:**
- V(G) = E − N + 2 = 8 − 7 + 2 = **3**
- V(G) = simpul keputusan + 1 = 2 + 1 = **3**

| Jalur | Simpul dilalui | Skenario |
|---|---|---|
| `P1` | 1-2-3-7 | Nama kosong |
| `P2` | 1-2-4-5-7 | Nama terisi, alamat kosong |
| `P3` | 1-2-4-6-7 | Semua valid, pesanan diterima |

| ID | Jalur | Data Uji | Hasil Aktual | Status | Bukti |
|---|---|---|---|---|---|
| `WB-CO-01` | P1 | nama = "" | Error pada `Nama penerima` | `PASS` | `BB-CO-02.png` |
| `WB-CO-02` | P2 | nama = "FARA", alamat = "" | Error pada `Alamat pengiriman` | `PASS` | `BB-CO-03.png` |
| `WB-CO-03` | P3 | nama dan alamat valid | `Pesanan diterima` tampil | `PASS` | `BB-CO-01.png` |

> Jalur dikonfirmasi dari perilaku web. Untuk bukti kode, tambahkan `console.log("jalur P1")` di tiap cabang lalu screenshot Console (F12).

## B.2 Proses `ubahKuantitas()` (tombol `−` dan `+` di keranjang)

```
1 mulai (klik − atau +)
2 if (kuantitas baru < 1)   → 3 hapus item dari keranjang   → 5
4 perbarui kuantitas, hitung subtotal dan total (subtotal + ongkir 15.000)
5 selesai
```

**Edge (E = 5):** 1→2, 2→3, 2→4, 3→5, 4→5
**Node (N = 5)**

**Cyclomatic Complexity:** V(G) = 5 − 5 + 2 = **2** (1 keputusan + 1)

| Jalur | Simpul dilalui | Skenario |
|---|---|---|
| `P1` | 1-2-3-5 | Klik `−` saat kuantitas 1 |
| `P2` | 1-2-4-5 | Klik `+` atau `−` dengan kuantitas tetap ≥ 1 |

| ID | Jalur | Data Uji | Hasil Aktual | Status | Bukti |
|---|---|---|---|---|---|
| `WB-KR-01` | P1 | klik `−` pada kuantitas 1 | Item terhapus, keranjang kosong | `PASS` | `BB-KR-03.png` |
| `WB-KR-02` | P2 | klik `+` dari 1 ke 2 | Kuantitas 2, `Subtotal Rp 56.000`, `Total Rp 71.000` | `PASS` | `BB-KR-02.png` |

---

# Temuan (untuk Bug Report)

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

## Ringkasan Hasil

**Black Box** (total `22` skenario)
- `PASS`: `12`
- `FAIL`: `7` (`BB-CO-01`, `BB-CO-04`, `BB-CO-07`, `BB-IN-01` s/d `BB-IN-04`)
- `BLOCKED`: `3` (`BB-CO-08`, `BB-TR-02`, `BB-TR-03`)

**White Box** (total `5` jalur)
- `PASS`: `5`
- `FAIL`: `0`
