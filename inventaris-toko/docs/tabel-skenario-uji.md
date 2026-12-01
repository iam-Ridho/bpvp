# Tabel Skenario Uji

**Proyek:** inventaris-toko · **Penguji:** [nama peserta] · **Tanggal:** [tanggal uji]  
**Alat:** Vitest 5.1, React Testing Library 16.3, jsdom  
**Perintah:** `npm run test:run` (130 test, 8 berkas, semua lolos) · `npm run coverage` (lib/: 97% pernyataan, 100% fungsi)

**Jenis pengujian:** N = normal, B = nilai batas, S = masukan salah/tidak valid, R = regresi (bug yang pernah ada).

## Skenario Uji

| ID | Fungsi / komponen | Skenario | Jenis | Masukan | Hasil yang diharapkan | Hasil aktual | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| UJ-01 | keranjangReducer | Tambah barang baru | N | Tambah Sabun Cuci Piring | 1 baris, jumlah 1 | 1 baris, jumlah 1 | Lolos |
| UJ-02 | keranjangReducer | Tambah barang yang sama | N | Tambah Sabun 2× | 1 baris, jumlah 2 | 1 baris, jumlah 2 | Lolos |
| UJ-03 | keranjangReducer | Barang stok habis | B | Tambah Pensil 2B (stok 0) | Keranjang tetap kosong | Kosong | Lolos |
| UJ-04 | keranjangReducer | Melebihi stok | B | Tambah Pasta Gigi 5× (stok 3) | Jumlah 3 | 3 | Lolos |
| UJ-05 | keranjangReducer | Jumlah tidak valid | S | `ubahJumlah` 0, −3, `""`, `"abc"` | Baris dihapus | Dihapus | Lolos |
| UJ-06 | keranjangReducer | Aksi tidak dikenal | S | `type: "aneh"` | Error `"Aksi tidak dikenal: aneh"` | Error sesuai | Lolos |
| UJ-07 | keranjangReducer | State lama tidak berubah | N | Tambah pada state lama | State lama sama persis | Sama | Lolos |
| UJ-08 | persenDiskon | Tepat di bawah ambang | B | 49.999 | 0% | 0% | Lolos |
| UJ-09 | persenDiskon | Tepat di ambang 5% | B | 50.000 | 5% | 5% | Lolos |
| UJ-10 | persenDiskon | Tepat di ambang 10% | B | 100.000 | 10% | 10% | Lolos |
| UJ-11 | persenDiskon | Tepat di ambang 15% | B | 200.000 | 15% | 15% | Lolos |
| UJ-12 | hitungRingkasan | Keranjang kosong | B | `[]` | Semua 0 | Semua 0 | Lolos |
| UJ-13 | hitungRingkasan | Belanja diskon 15% | N | 14 sabun + 2 air | Subtotal 218.000, diskon 32.700, total 185.300 | Sama | Lolos |
| UJ-14 | hitungRingkasan | Pembulatan diskon | B | Harga 99.999 × 1 | Diskon 5.000 (dari 4.999,95) | 5.000 | Lolos |
| UJ-15 | skemaBarang | Data valid | N | ATK-004, Penggaris, `"7000"`, `"10"` | Sukses; harga 7000 dan stok 10 berupa angka | Sesuai | Lolos |
| UJ-16 | skemaBarang | Kode salah format | S | `"atk-004"` | `"Format kode: ..."` | Sesuai | Lolos |
| UJ-17 | skemaBarang | Harga desimal | S | `"7500.5"` | `"Harga harus bilangan bulat."` | Sesuai | Lolos |
| UJ-18 | skemaBarang | Stok 0 | B | `"0"` | Diterima | Diterima | Lolos |
| UJ-19 | buatSkemaPembayaran | Uang kurang Rp 1 | B | Total 58.500, bayar 58.499 | `"Uang yang dibayar kurang dari total."` | Sesuai | Lolos |
| UJ-20 | buatSkemaPembayaran | Uang pas | B | Bayar 58.500 | Diterima | Diterima | Lolos |
| UJ-21 | terapkanKueri | Pencarian huruf besar | N | Kata `"SABUN"` | 2 barang | 2 | Lolos |
| UJ-22 | terapkanKueri | Halaman di luar batas | B | Halaman 0 / 9 | Dikoreksi ke 1 / 3 | 1 / 3 | Lolos |
| UJ-23 | terapkanKueri | Tidak ada yang cocok | B | Kata `"zzz"` | Total 0, 1 halaman | Sesuai | Lolos |
| UJ-24 | statusStok | Batas menipis | B | Stok 9 / 10 | Menipis / tersedia | Sesuai | Lolos |
| UJ-25 | validasiBarang | Kode ganda saat edit | B | Edit id 1 dengan kode ATK-001 | Tidak ada galat kode | Tidak ada | Lolos |
| UJ-26 | binarySearch | Array kosong | B | `[], 1` | Indeks −1, langkah 0 | Sesuai | Lolos |
| UJ-27 | bubbleSort | Data sudah terurut | B | `[1..5]` | 4 perbandingan (berhenti awal) | 4 | Lolos |
| UJ-28 | FormPembayaran | Uang kurang | S | Ketik 50.000, klik Bayar | Pesan galat, `aria-invalid`, `onBayar` tidak dipanggil | Sesuai | Lolos |
| UJ-29 | FormPembayaran | Pembayaran valid | N | `" Budi "`, 60.000 | Kembalian Rp 1.500; data `{pelanggan: "Budi", bayar: 60000}` | Sesuai | Lolos |
| UJ-30 | Paginasi | Navigasi | N | Klik "3" lalu "Sebelumnya" di halaman 2 | `onPindah(3)`, `onPindah(1)` | Sesuai | Lolos |
| UJ-31 | useDebounce | Ketik cepat | N | `"s" → "sa" → "sab"` | Nilai baru setelah 300 ms | Sesuai | Lolos |
| UJ-32 | useLocalStorage | JSON rusak | S | `"{bukan json"` | Kembali ke nilai awal | Sesuai | Lolos |
| UJ-33 | Keranjang (kasir) | Kolom jumlah dikosongkan | R | Backspace pada jumlah 1, lalu ketik 4 | Baris tetap ada; total Rp 57.000 | Sesuai (setelah perbaikan) | Lolos |

## Bug yang Ditemukan dan Diperbaiki

| No. | Lokasi | Gejala | Ditemukan oleh | Penyebab | Perbaikan | Tes pengaman |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | components/kasir/Keranjang.js | Menghapus angka di kolom jumlah langsung menghapus baris barang | Tes komponen (`user.clear`) | Nilai `""` dikirim ke reducer sebagai jumlah 0 | Komponen `InputJumlah`: nilai kosong disimpan sementara, tidak dikirim | UJ-33 |
| 2 | lib/kueri.js | Urutan harga-naik dan stok-naik belum pernah diuji | Laporan coverage (baris tidak tercakup) | Test belum lengkap | Tambah 3 test pengurutan | `kueri.test.js` |
