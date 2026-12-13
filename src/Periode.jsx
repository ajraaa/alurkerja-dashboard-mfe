import React from 'react';

const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
export const PILIHAN_PERIODE = [
  ['semua', 'Semua waktu'], ['hari_ini', 'Hari ini'], ['7_hari', '7 hari terakhir'], ['30_hari', '30 hari terakhir'],
  ['bulan_ini', 'Bulan ini'], ['bulan_lalu', 'Bulan lalu'], ['tahun_ini', 'Tahun ini'], ['bulan', 'Pilih bulan dan tahun'], ['rentang', 'Rentang tanggal'],
];

const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const geser = (d, hari) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + hari);
const ISO = /^\d{4}-\d{2}-\d{2}$/;

// Mengubah pilihan periode menjadi tanggal awal dan akhir (keduanya ikut dihitung), atau null bila tanpa batas.
export function hitungPeriode(p, kini = new Date()) {
  const h = new Date(kini.getFullYear(), kini.getMonth(), kini.getDate());
  const y = h.getFullYear(), m = h.getMonth();
  switch (p?.jenis) {
    case 'hari_ini': return { dari: iso(h), sampai: iso(h) };
    case '7_hari': return { dari: iso(geser(h, -6)), sampai: iso(h) };
    case '30_hari': return { dari: iso(geser(h, -29)), sampai: iso(h) };
    case 'bulan_ini': return { dari: iso(new Date(y, m, 1)), sampai: iso(new Date(y, m + 1, 0)) };
    case 'bulan_lalu': return { dari: iso(new Date(y, m - 1, 1)), sampai: iso(new Date(y, m, 0)) };
    case 'tahun_ini': return { dari: `${y}-01-01`, sampai: `${y}-12-31` };
    case 'bulan': {
      const bl = Number(p.bulan ?? m), th = Number(p.tahun ?? y);
      return { dari: iso(new Date(th, bl, 1)), sampai: iso(new Date(th, bl + 1, 0)) };
    }
    case 'rentang': {
      const a = ISO.test(p.dari || '') ? p.dari : '', b = ISO.test(p.sampai || '') ? p.sampai : '';
      if (!a && !b) return null;
      return a && b && a > b ? { dari: b, sampai: a } : { dari: a, sampai: b };
    }
    default: return null;
  }
}

const fmt = (s) => new Date(`${s}T00:00:00`).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
export function labelPeriode(r) {
  if (!r) return 'Semua data';
  if (r.dari && r.sampai) return r.dari === r.sampai ? fmt(r.dari) : `${fmt(r.dari)} – ${fmt(r.sampai)}`;
  return r.dari ? `Sejak ${fmt(r.dari)}` : `Sampai ${fmt(r.sampai)}`;
}

export default function Periode({ nilai, ubah, rentang }) {
  const kini = new Date();
  const tahun = Array.from({ length: 6 }, (_, i) => kini.getFullYear() + 1 - i);
  const set = (perubahan) => ubah({ ...nilai, ...perubahan });
  return (
    <div className="dbx-periode">
      <label className="dbx-isian">Periode
        <select className="dbx-kolom" value={nilai.jenis} onChange={(e) => {
          const jenis = e.target.value;
          if (jenis === 'bulan') set({ jenis, bulan: nilai.bulan ?? kini.getMonth(), tahun: nilai.tahun ?? kini.getFullYear() });
          else if (jenis === 'rentang') set({ jenis, dari: nilai.dari || rentang?.dari || '', sampai: nilai.sampai || rentang?.sampai || '' });
          else set({ jenis });
        }}>
          {PILIHAN_PERIODE.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      </label>
      {nilai.jenis === 'bulan' && (
        <>
          <label className="dbx-isian">Bulan
            <select className="dbx-kolom" value={nilai.bulan} onChange={(e) => set({ bulan: Number(e.target.value) })}>
              {BULAN.map((b, i) => <option key={b} value={i}>{b}</option>)}
            </select>
          </label>
          <label className="dbx-isian">Tahun
            <select className="dbx-kolom" value={nilai.tahun} onChange={(e) => set({ tahun: Number(e.target.value) })}>
              {tahun.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </label>
        </>
      )}
      {nilai.jenis === 'rentang' && (
        <>
          <label className="dbx-isian">Dari
            <input className="dbx-kolom" type="date" value={nilai.dari || ''} max={nilai.sampai || undefined} onChange={(e) => set({ dari: e.target.value })} />
          </label>
          <label className="dbx-isian">Sampai
            <input className="dbx-kolom" type="date" value={nilai.sampai || ''} min={nilai.dari || undefined} onChange={(e) => set({ sampai: e.target.value })} />
          </label>
        </>
      )}
      <p className="dbx-ringkas" aria-live="polite">
        <b>{labelPeriode(rentang)}</b>
        {rentang && <span>Setiap kartu memakai tanggalnya sendiri, misalnya tanggal pengajuan, tanggal bayar, tanggal PO, atau tanggal invoice dibuat.</span>}
      </p>
    </div>
  );
}
