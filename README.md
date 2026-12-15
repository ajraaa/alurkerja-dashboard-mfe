# alurkerja-dashboard-mfe

Micro Frontend untuk menampilkan dashboard AlurKerja di External Page. Susunan kartu dan query tetap diatur di Studio; komponen ini hanya menggambar ulang tampilannya.

Bedanya dari dashboard bawaan:

- Tinggi tabel mengikuti jumlah baris yang tampil.
- Jumlah baris dipilih lewat dropdown: 10, 20, 50, 100, atau Semua.
- Kolom tabel bisa diurutkan, dicari, dan diunduh sebagai CSV.
- Parameter question yang punya daftar pilihan tampil sebagai dropdown.
- Kartu tanpa data menampilkan keterangan.
- Filter waktu dalam satu baris: pemilih bulan dan tahun, satu field rentang tanggal dengan kalender (klik tanggal awal lalu akhir), dan tombol pilihan cepat (semua waktu, hari ini, 7 hari, bulan ini, tahun ini). Pilihan disimpan per dashboard di browser.

Filter Periode mengirim `tgl_dari` dan `tgl_sampai` (format YYYY-MM-DD, keduanya inklusif) ke setiap question. Query memakainya lewat blok opsional, misalnya `[[AND c.start_time_ >= CAST({{tgl_dari}} AS date)]] [[AND c.start_time_ < CAST({{tgl_sampai}} AS date) + 1]]`. Parameter ini tidak perlu didaftarkan di Studio, jadi dashboard bawaan tidak berubah.

## Memasang di AlurKerja

Studio › External Page › Create › tab Content › Micro Frontend:

| Isian | Nilai |
|---|---|
| Url | alamat `remoteEntry.js` hasil deploy |
| Component Scope | `dashboard_viewer` |
| Component Name | `Dashboard` |
| Height | `auto` |

Konfigurasi tambahan (`additional_mfe_config`, semua berupa teks):

| Kunci | Wajib | Isi |
|---|---|---|
| `dashboard_id` | ya | ID dashboard di Studio |
| `judul`, `deskripsi` | tidak | Pengganti judul dan teks pembuka |
| `filter_periode` | tidak | `tidak` untuk menyembunyikan filter Periode (bawaan tampil) |
| `periode_awal` | tidak | Pilihan awal: `semua` (bawaan), `bulan_ini`, `tahun_ini`, dll. |
| `param_dari`, `param_sampai` | tidak | Nama parameter tanggal di query (bawaan `tgl_dari`, `tgl_sampai`) |
| `tanpa_judul` | tidak | `ya` bila judul sudah ditampilkan oleh External Page |
| `baris_awal` | tidak | 10, 20, 50, atau 100 (bawaan 10) |
| `tenant_id`, `mode`, `api_base` | tidak | Hanya bila nilai dari App tidak terbaca |

## Pengembangan

```
npm install
npm run dev      # http://localhost:4173, memakai data rekaan
npm run build
npm run deploy   # build lalu kirim ke branch gh-pages
```

## Catatan

- Warna diatur di baris atas `src/styles.js`. Biru mengikuti warna resmi AlurKerja (`#226ABE`, mode gelap `#297FE4` dan `#3F97FF`); grafik bagian memakai urutan biru, kuning, ungu, hijau. Urutannya sudah diuji untuk buta warna, jadi uji ulang bila diganti.
- Data diambil memakai token pengguna yang sedang login, jadi hak aksesnya mengikuti AlurKerja. Tidak ada token atau data yang disimpan di repo ini.
- API yang dipakai adalah API yang dipanggil App sendiri dan belum didokumentasikan, jadi bisa berubah.
- Token hanya diterima sekali saat halaman dibuka. Bila sudah kedaluwarsa, halaman meminta dimuat ulang.
