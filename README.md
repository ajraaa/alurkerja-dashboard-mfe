# alurkerja-dashboard-mfe

Micro Frontend untuk menampilkan dashboard AlurKerja di External Page. Susunan kartu dan query tetap diatur di Studio; komponen ini hanya menggambar ulang tampilannya.

Bedanya dari dashboard bawaan:

- Tinggi tabel mengikuti jumlah baris yang tampil.
- Jumlah baris dipilih lewat dropdown: 10, 20, 50, 100, atau Semua.
- Kolom tabel bisa diurutkan, dicari, dan diunduh sebagai CSV.
- Parameter question yang punya daftar pilihan tampil sebagai dropdown.
- Kartu tanpa data menampilkan keterangan.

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

- Data diambil memakai token pengguna yang sedang login, jadi hak aksesnya mengikuti AlurKerja. Tidak ada token atau data yang disimpan di repo ini.
- API yang dipakai adalah API yang dipanggil App sendiri dan belum didokumentasikan, jadi bisa berubah.
- Token hanya diterima sekali saat halaman dibuka. Bila sudah kedaluwarsa, halaman meminta dimuat ulang.
