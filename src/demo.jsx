// Halaman contoh: semua angka dan nama di sini rekaan, tidak terhubung ke server mana pun.
import React from 'react';
import { createRoot } from 'react-dom/client';
import Dashboard from './Dashboard';

const tabel = (id, title, description, kolom, extra = {}) => ({ id, title, description, visualization_type: 'table', chart_config: {}, parameters: [{ name: 'Jumlah_Data', default_value: 'Semua' }], query: `SELECT ${kolom.map((k) => `1 AS "${k}"`).join(', ')} FROM x`, ...extra });
const grafik = (id, title, description, jenis, a, b) => ({ id, title, description, visualization_type: jenis, parameters: [], chart_config: jenis === 'pie' ? { label_column: a, value_column: b } : { x_axis: a, y_axis: [b] }, query: `SELECT 1 AS "${a}", 2 AS "${b}" FROM x` });
const nilai = (id, title, description) => ({ id, title, description, visualization_type: 'number', parameters: [], chart_config: { value_column: 'N' }, query: 'SELECT 1 AS "N" FROM x' });
const KOLOM = ['Nomor', 'Tanggal', 'Pelanggan', 'Pekerjaan', 'Nilai', 'Pajak', 'Status'];
const questions = [
  nilai(1, '1.1 Menunggu dibayar (Rp)', 'Pengajuan yang belum dibayar'), nilai(2, '1.2 Rata-rata proses (hari)', 'Dari dibuat sampai selesai'), nilai(3, '1.3 Lewat batas waktu', 'Semua proses'),
  grafik(4, '1.4 Uang keluar per bulan (Rp juta)', 'Klik batang untuk rincian', 'bar', 'Bulan', 'Nominal'), grafik(5, '1.5 Nilai per pelanggan (Rp juta)', 'Sepuluh terbesar', 'bar', 'Pelanggan', 'Nominal'), grafik(6, '1.6 Status tagihan', 'Semua tagihan', 'pie', 'Status', 'Jumlah'),
  tabel(7, '1.7 Daftar tagihan', 'Tinggi tabel mengikuti jumlah baris', KOLOM), tabel(8, '1.8 Barang belum diterima', '', ['Nomor', 'Keterangan', 'Jumlah']), tabel(9, 'Rincian', '', KOLOM),
];
const nama = ['Sumber Makmur', 'Cahaya Timur', 'Mitra Bersama', 'Bintang Utara', 'Karya Mandiri'];
const tagihan = Array.from({ length: 37 }, (_, i) => ({ Nomor: `INV-${String(i + 1).padStart(3, '0')}`, Tanggal: `${String((i % 28) + 1).padStart(2, '0')}-0${(i % 6) + 1}-2030`, Pelanggan: nama[i % 5], Pekerjaan: `Pemasangan tahap ${(i % 4) + 1}`, Nilai: (12500000 + i * 3750000).toLocaleString('id-ID'), Pajak: i % 5 ? (1375000 + i * 412500).toLocaleString('id-ID') : '-', Status: i % 3 ? 'Lunas' : 'Belum' }));
const HASIL = {
  1: [{ N: '126500000' }], 2: [{ N: '3.25' }], 3: [{ N: 0 }],
  4: ['2030-01', '2030-02', '2030-03', '2030-04', '2030-05', '2030-06'].map((b, i) => ({ Bulan: `${b}: 1`, Nominal: String([820, 1140.5, 960, 1480, 1310, 1725][i]) })),
  5: nama.map((n, i) => ({ Pelanggan: `${n}: 1`, Nominal: String([1527.5, 1351, 1250.1, 847.6, 241.5][i]) })),
  6: [{ Status: 'Lunas: 24', Jumlah: 24 }, { Status: 'Belum: 13', Jumlah: 13 }],
  7: tagihan, 8: [{ Nomor: 'Tidak ada', Keterangan: 'Semua barang sudah diterima', Jumlah: null }], 9: tagihan.slice(0, 6),
};
const letak = [[1, 0, 0, 4], [2, 4, 0, 4], [3, 8, 0, 4], [4, 0, 4, 5], [5, 5, 4, 4], [6, 9, 4, 3], [7, 0, 9, 12], [8, 0, 20, 12]];
const dashboard = { name: 'Contoh dashboard', layout_config: { tabs: [{ id: 'a', name: 'Ringkasan' }, { id: 'b', name: 'Daftar' }] }, questions, dashboard_items: letak.map(([id, x, y, w]) => ({ i: `k${id}`, type: 'question', question_id: id, x, y, w, h: 4, tab: id < 7 ? 'a' : 'b', ...(id === 4 ? { drill_down: { question_id: 9, param_map: { Bulan: 'bulan' } } } : {}) })) };

window.fetch = async (url) => {
  const m = String(url).match(/question\/(\d+)\/execute-query/);
  await new Promise((r) => setTimeout(r, 200));
  return new Response(JSON.stringify(m ? { success: true, data: { results: HASIL[m[1]] } } : dashboard), { status: 200 });
};
if (new URLSearchParams(window.location.search).has('gelap')) document.documentElement.classList.add('dark');

createRoot(document.getElementById('root')).render(
  <Dashboard item={{ additional_mfe_config: { dashboard_id: '1', tenant_id: '1', judul: 'Contoh dashboard', deskripsi: 'Semua data di halaman ini rekaan.' } }} alurkerjaParams={{ token: 'contoh', activeTenant: 'contoh' }} />,
);
