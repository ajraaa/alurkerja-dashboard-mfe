// Warna permukaan dan teks mengikuti token tema App; warna data sudah diuji untuk buta warna.
export const CSS = `
.dbx{--s1:#257de0;--s2:#f47230;--s3:#00b894;--s4:#f2a600;--kartu:var(--card,#fff);--teks:var(--foreground,#191919);--redup:var(--muted-foreground,#666);--garis:var(--border,#e5e5e5);--halus:var(--muted,#f5f5f5);
  position:relative;container-type:inline-size;color:var(--teks);font-size:14px;line-height:1.5;text-align:left}
.dark .dbx{--s1:#338ced;--s2:#e76624;--s3:#00a888;--s4:#d28e05}
.dbx *{box-sizing:border-box}
.dbx h2,.dbx h3,.dbx p{margin:0}
.dbx button,.dbx input,.dbx select{font:inherit;color:inherit}
.dbx button{cursor:pointer;background:none;border:0;padding:0}
.dbx :focus-visible{outline:2px solid var(--s1);outline-offset:2px}
.dbx-kepala{display:flex;flex-wrap:wrap;gap:12px 24px;align-items:flex-end;justify-content:space-between;margin-bottom:20px}
.dbx-kepala h2{font-size:22px;line-height:1.3;font-weight:600;letter-spacing:-.01em}
.dbx-kepala p{color:var(--redup);max-width:65ch}
.dbx-alat{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;color:var(--redup);font-size:13px}
.dbx-mode{padding:2px 10px;border-radius:999px;background:var(--halus);color:var(--teks)}
.dbx .dbx-tombol{height:34px;padding:0 14px;border:1px solid var(--garis);border-radius:999px;background:var(--kartu);color:var(--teks);font-size:13px;white-space:nowrap}
.dbx .dbx-tombol:hover:not(:disabled){background:var(--halus)}
.dbx .dbx-tombol:disabled{opacity:.45;cursor:default}
.dbx-tab{display:flex;gap:4px;overflow-x:auto;overflow-y:hidden;border-bottom:1px solid var(--garis);margin-bottom:20px}
.dbx .dbx-tab button{padding:10px 14px;color:var(--redup);white-space:nowrap;border-bottom:2px solid transparent}
.dbx .dbx-tab button:hover{color:var(--teks)}
.dbx .dbx-tab button[aria-selected=true]{color:var(--teks);font-weight:600;border-color:var(--teks)}
.dbx-saring{display:flex;flex-wrap:wrap;gap:12px;margin-bottom:20px}
.dbx-isian{display:grid;gap:4px;font-size:13px;color:var(--redup)}
.dbx-periode{display:grid;gap:10px;flex:1 1 100%}
.dbx-baris-filter{display:grid;grid-template-columns:128px minmax(0,1fr);gap:4px 12px;align-items:center}
.dbx-label{font-size:13px;color:var(--redup)}
.dbx-chips{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.dbx .dbx-chip{height:32px;padding:0 12px;border:1px solid var(--garis);border-radius:999px;background:var(--kartu);color:var(--teks);font-size:13px;white-space:nowrap;font-variant-numeric:tabular-nums}
.dbx .dbx-chip:hover{background:var(--halus)}
.dbx .dbx-chip[aria-pressed=true]{background:var(--teks);border-color:var(--teks);color:var(--kartu);font-weight:500}
.dbx-pemisah{width:1px;height:20px;margin:0 4px;background:var(--garis)}
.dbx-rentang .dbx-kolom{height:32px;width:160px}
.dbx-rentang[data-aktif=true] .dbx-kolom{border-color:var(--teks)}
.dbx-rentang span{color:var(--redup)}
.dbx-ringkas{display:grid;gap:2px;font-size:13px;color:var(--redup);max-width:75ch;padding-left:140px;margin:2px 0 0}
.dbx-ringkas b{font-weight:600;color:var(--teks)}
.dbx-kolom{height:36px;padding:0 12px;border:1px solid var(--garis);border-radius:10px;background:var(--kartu);color:var(--teks)}
.dbx-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:16px;align-items:stretch}
.dbx-kartu{grid-column:span var(--lebar,12);display:flex;flex-direction:column;min-width:0;padding:18px 20px;border:1px solid var(--garis);border-radius:14px;background:var(--kartu);transition:opacity .15s}
.dbx-kartu[data-muat=true]{opacity:.55}
.dbx-judul{display:flex;flex-wrap:wrap;gap:8px 16px;justify-content:space-between;align-items:flex-start;margin-bottom:14px}
.dbx-judul h3{font-size:15px;font-weight:600;line-height:1.4}
.dbx-judul p{font-size:13px;color:var(--redup);max-width:75ch}
.dbx-nilai{font-size:28px;font-weight:600;line-height:1.2;letter-spacing:-.015em;overflow-wrap:anywhere}
.dbx-nilai[data-nol=true]{color:var(--redup)}
.dbx-batang{display:grid;grid-template-columns:fit-content(50%) minmax(0,1fr);gap:2px 12px}
.dbx .dbx-baris{display:grid;grid-column:1/-1;grid-template-columns:subgrid;align-items:center;width:100%;min-height:30px;padding:2px 6px;border-radius:8px;text-align:left}
.dbx .dbx-baris:hover,.dbx .dbx-baris:focus-visible{background:var(--halus)}
.dbx-baris>span:first-child{color:var(--redup);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dbx-jalur{display:flex;align-items:center;gap:8px;min-width:0}
.dbx-isi{height:14px;border-radius:0 4px 4px 0;background:var(--s1);flex:0 0 auto;min-width:2px}
.dbx-angka{font-variant-numeric:tabular-nums;white-space:nowrap}
.dbx-tegak{position:relative;display:flex;gap:8px;height:204px;padding-left:56px}
.dbx-kisi{position:absolute;left:0;right:0;border-top:1px solid var(--garis);font-size:12px;color:var(--redup);font-variant-numeric:tabular-nums}
.dbx-kisi span{position:absolute;left:0;top:-9px;background:var(--kartu);padding-right:8px}
.dbx .dbx-pilar{position:relative;flex:1 1 0;min-width:0;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;padding-bottom:38px}
.dbx-pilar i{display:block;width:24px;max-width:70%;min-height:2px;border-radius:4px 4px 0 0;background:var(--s1)}
.dbx-pilar b{font-weight:500;font-size:12px;margin-bottom:4px;white-space:nowrap}
.dbx-pilar em{position:absolute;top:calc(100% - 34px);font-style:normal;font-size:12px;line-height:16px;color:var(--redup);text-align:center;white-space:nowrap}
.dbx-pilar small{display:block;font-size:12px}
.dbx-utuh{display:flex;gap:2px;height:10px;margin-bottom:14px;border-radius:999px;overflow:hidden;background:var(--halus)}
.dbx-legenda{display:grid;gap:2px;margin:0;padding:0;list-style:none}
.dbx-legenda li{display:grid;grid-template-columns:10px minmax(0,1fr) auto 48px;gap:10px;align-items:center;min-height:28px}
.dbx-legenda i{width:10px;height:10px;border-radius:3px}
.dbx-legenda li>span:last-child{color:var(--redup);text-align:right;font-variant-numeric:tabular-nums}
.dbx-alat-tabel{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;justify-content:space-between;margin-bottom:8px}
.dbx-cari{width:min(280px,100%)}
.dbx-gulir{overflow-x:auto;margin:0 -20px;padding:0 20px}
.dbx table{width:100%;border-collapse:collapse;font-size:13.5px}
.dbx th{padding:0;text-align:left;font-weight:500;color:var(--redup);border-bottom:1px solid var(--garis);white-space:nowrap}
.dbx th button{display:inline-flex;gap:4px;padding:9px 10px;white-space:nowrap}
.dbx th button:hover{color:var(--teks)}
.dbx td{padding:9px 10px;border-bottom:1px solid var(--garis);vertical-align:top;white-space:nowrap}
.dbx td>div{max-width:320px;overflow:hidden;text-overflow:ellipsis}
.dbx tbody tr:last-child td{border-bottom:0}
.dbx tbody tr:hover td{background:var(--halus)}
.dbx .kanan{text-align:right;font-variant-numeric:tabular-nums}
.dbx td.kanan>div{margin-left:auto}
.dbx-kaki{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;justify-content:space-between;margin-top:12px;color:var(--redup);font-size:13px}
.dbx-kaki label{display:inline-flex;gap:8px;align-items:center}
.dbx-halaman{display:flex;gap:8px;align-items:center}
.dbx-kosong{padding:18px;border-radius:10px;background:var(--halus);color:var(--redup)}
.dbx-kosong b{display:block;color:var(--teks);font-weight:600}
.dbx-galat{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;padding:14px 18px;border:1px solid var(--garis);border-radius:10px;background:var(--halus)}
.dbx-rangka{height:14px;border-radius:6px;background:var(--halus)}
.dbx-tip{position:absolute;z-index:20;pointer-events:none;max-width:260px;padding:8px 12px;border:1px solid var(--garis);border-radius:10px;background:var(--kartu);box-shadow:0 6px 20px rgba(0,0,0,.12);font-size:13px}
.dbx-tip b{display:block;font-size:14px;font-weight:600}
.dbx-tip span{color:var(--redup)}
.dbx-panel{width:min(860px,calc(100vw - 32px));max-height:calc(100dvh - 64px);padding:20px;border:1px solid var(--garis);border-radius:16px;background:var(--kartu);color:var(--teks)}
.dbx-panel::backdrop{background:rgba(0,0,0,.4)}
@container (max-width:860px){.dbx-baris-filter{grid-template-columns:1fr}.dbx-ringkas{padding-left:0}.dbx-kartu{grid-column:span 12}.dbx-kartu[data-jenis=number]{grid-column:span 6}}
@container (max-width:460px){.dbx-kartu[data-jenis=number]{grid-column:span 12}}
@media (prefers-reduced-motion:reduce){.dbx-kartu{transition:none}}
`;
