// Semua permintaan memakai token pengguna yang sedang login (diberikan App).
// Tidak ada token, alamat, atau data yang disimpan di repo ini.
const baca = (kunci) => {
  try { return window.localStorage.getItem(kunci); } catch { return null; }
};

export class GalatApi extends Error {
  constructor(jenis, pesan) { super(pesan); this.jenis = jenis; }
}

export function buatKlien(params = {}, config = {}) {
  const tenant = params.activeTenant || baca('app_active-tenant') || '';
  const tenantId = config.tenant_id || baca('tenantId') || '';
  const base = String(config.api_base || window.location.origin).replace(/\/$/, '');
  const mode = () => String(config.mode || baca(`app_act-env-mode:${tenant}`) || 'LIVE').toUpperCase();

  async function panggil(jalur, opsi = {}) {
    if (!params.token) throw new GalatApi('sesi', 'Token login belum diterima dari App.');
    if (!tenantId) throw new GalatApi('konfigurasi', 'ID workspace tidak ditemukan. Isi tenant_id di konfigurasi.');
    let res;
    try {
      res = await fetch(`${base}/api/v1/report/${encodeURIComponent(tenantId)}${jalur}`, {
        ...opsi,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${params.token}`,
          'x-active-tenant': tenant,
          'x-act-env': mode(),
        },
      });
    } catch {
      throw new GalatApi('jaringan', 'Server tidak dapat dihubungi. Periksa koneksi internet, lalu muat ulang.');
    }
    const isi = await res.json().catch(() => null);
    if (res.status === 401) throw new GalatApi('sesi', 'Sesi di halaman ini sudah berakhir.');
    if (res.status === 403) throw new GalatApi('akses', 'Anda tidak punya akses ke data ini.');
    const pesan = isi?.message || isi?.error || '';
    if (/not found in schema/i.test(String(pesan))) {
      throw new GalatApi('mode', `Prosesnya belum tersedia di mode ${mode() === 'TEST' ? 'Test' : 'Live'}.`);
    }
    if (!res.ok || isi?.success === false) throw new GalatApi('server', String(pesan) || `Permintaan gagal (${res.status}).`);
    return isi;
  }

  return {
    mode,
    dashboard: (id) => panggil(`/dashboard/${encodeURIComponent(id)}/app`),
    jalankan: async (questionId, parameters, dashboardId) => {
      const isi = await panggil(`/question/${encodeURIComponent(questionId)}/execute-query`, {
        method: 'POST',
        body: JSON.stringify({ parameters, dashboard_id: Number(dashboardId) }),
      });
      return isi?.data?.results || [];
    },
  };
}
