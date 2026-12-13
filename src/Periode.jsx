import React from 'react';

const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const BULAN_PANJANG = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const CEPAT = [['semua', 'Semua waktu'], ['hari_ini', 'Hari ini'], ['7_hari', '7 hari'], ['30_hari', '30 hari'], ['bulan_ini', 'Bulan ini'], ['bulan_lalu', 'Bulan lalu'], ['tahun_ini', 'Tahun ini']];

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
    case 'tahun': { const th = Number(p.tahun ?? y); return { dari: `${th}-01-01`, sampai: `${th}-12-31` }; }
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

function Tombol({ aktif, onClick, children, label }) {
  return <button type="button" className="dbx-chip" aria-pressed={aktif} aria-label={label} onClick={onClick}>{children}</button>;
}

export default function Periode({ nilai, ubah, rentang }) {
  const kini = new Date();
  const tahunKini = kini.getFullYear();
  const daftarTahun = Array.from({ length: 4 }, (_, i) => tahunKini - 3 + i);
  const pakaiBulanTahun = nilai.jenis === 'bulan' || nilai.jenis === 'tahun';
  const tahunTerpilih = pakaiBulanTahun ? Number(nilai.tahun ?? tahunKini) : null;
  const rentangAktif = nilai.jenis === 'rentang';

  const klikTahun = (t) => ubah(nilai.jenis === 'tahun' && tahunTerpilih === t ? { jenis: 'semua' } : { jenis: 'tahun', tahun: t });
  const klikBulan = (b) => {
    const th = tahunTerpilih ?? tahunKini;
    if (nilai.jenis === 'bulan' && Number(nilai.bulan) === b && tahunTerpilih === th) ubah({ jenis: 'tahun', tahun: th }); // klik ulang = setahun penuh
    else ubah({ jenis: 'bulan', bulan: b, tahun: th });
  };
  const ubahRentang = (bagian) => ubah({ jenis: 'rentang', dari: rentangAktif ? nilai.dari || '' : '', sampai: rentangAktif ? nilai.sampai || '' : '', ...bagian });

  return (
    <div className="dbx-periode" role="group" aria-label="Filter periode">
      <div className="dbx-baris-filter">
        <span className="dbx-label">Periode</span>
        <div className="dbx-chips">
          {CEPAT.map(([v, l]) => <Tombol key={v} aktif={nilai.jenis === v} onClick={() => ubah({ jenis: v })}>{l}</Tombol>)}
        </div>
      </div>
      <div className="dbx-baris-filter">
        <span className="dbx-label">Tahun dan bulan</span>
        <div className="dbx-chips">
          {daftarTahun.map((t) => <Tombol key={t} aktif={tahunTerpilih === t} onClick={() => klikTahun(t)}>{t}</Tombol>)}
          <span className="dbx-pemisah" aria-hidden="true" />
          {BULAN.map((b, i) => (
            <Tombol key={b} aktif={nilai.jenis === 'bulan' && Number(nilai.bulan) === i} label={`${BULAN_PANJANG[i]} ${tahunTerpilih ?? tahunKini}`} onClick={() => klikBulan(i)}>{b}</Tombol>
          ))}
        </div>
      </div>
      <div className="dbx-baris-filter">
        <span className="dbx-label">Rentang tanggal</span>
        <div className="dbx-chips dbx-rentang" data-aktif={rentangAktif}>
          <input className="dbx-kolom" type="date" aria-label="Dari tanggal" value={rentangAktif ? nilai.dari || '' : ''} onChange={(e) => ubahRentang({ dari: e.target.value })} />
          <span aria-hidden="true">–</span>
          <input className="dbx-kolom" type="date" aria-label="Sampai tanggal" value={rentangAktif ? nilai.sampai || '' : ''} onChange={(e) => ubahRentang({ sampai: e.target.value })} />
          {rentangAktif && <button type="button" className="dbx-tombol" onClick={() => ubah({ jenis: 'semua' })}>Hapus</button>}
        </div>
      </div>
      <p className="dbx-ringkas" aria-live="polite">
        <b>{labelPeriode(rentang)}</b>
        {rentang && <span>Setiap kartu memakai tanggalnya sendiri, misalnya tanggal pengajuan, tanggal bayar, tanggal PO, atau tanggal invoice dibuat.</span>}
      </p>
    </div>
  );
}
