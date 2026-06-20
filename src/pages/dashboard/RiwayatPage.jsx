import { useState } from 'react'

/* ── Icons ─────────────────────────────────────────────────── */
function IconChevronLeft() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="15 18 9 12 15 6" />
    </svg>
  )
}

function IconChevronRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  )
}

/* ── Mock data ───────────────────────────────────────────────── */
const RIWAYAT = [
  { id: 1,  title: 'Kakek Sebatangkara dan Kucing Setia: Bersama Hingga Akhir',                  tanggal: '03-02-2026', nominal: 197001 },
  { id: 2,  title: 'Bantu Sabarudin: Pejuang Muda dari Majalengka Melawan Kanker',               tanggal: '03-02-2026', nominal: 258533 },
  { id: 3,  title: 'Peduli Mak Tati: Wujudkan Hidup Layak di Usia Senja',                        tanggal: '03-02-2026', nominal: 331514 },
  { id: 4,  title: 'Bantu Arka, Anak Satpam Kecil yang Berjuang Melawan Leukemia',               tanggal: '03-02-2026', nominal: 216962 },
  { id: 5,  title: 'Bantu Pak Selamet Berjuang untuk Bertahan Hidup',                             tanggal: '03-02-2026', nominal: 245830 },
  { id: 6,  title: 'Hilangnya Senyum di Gerobak Cilok: Bantu Pemulihan Pak Emon',                tanggal: '03-02-2026', nominal: 391967 },
  { id: 7,  title: 'DI BALIK RATUSAN NYAWA YANG TERSAMBUNG (2)',                                  tanggal: '03-02-2026', nominal: 4134717 },
  { id: 8,  title: 'DI BALIK RATUSAN NYAWA YANG TERSAMBUNG (1)',                                  tanggal: '26-11-2025', nominal: 4376308 },
  { id: 9,  title: '10 Tahun Doa Tak Bertopi Seorang Mak Non...',                                 tanggal: '29-09-2025', nominal: 5833034 },
  { id: 10, title: 'Sudah Bungluk! Mak Asih Tetap Berjualan…',                                   tanggal: '30-06-2025', nominal: 5747234 },
  { id: 11, title: 'Nenek Asri: Penjual Koran yang Masih Semangat di Usia 78 Tahun',             tanggal: '30-06-2025', nominal: 2105440 },
  { id: 12, title: 'Pak Darmin, Petani Tua yang Kehilangan Sawah Satu-satunya',                  tanggal: '15-05-2025', nominal: 1893200 },
]

const PER_PAGE = 10

function formatNumber(n) {
  return new Intl.NumberFormat('id-ID').format(n)
}

/* ── Main Page ───────────────────────────────────────────────── */
/**
 * RiwayatPage
 * Menampilkan riwayat pencairan yang sudah berhasil diproses.
 */
export default function RiwayatPage() {
  const [page, setPage] = useState(1)

  const total = RIWAYAT.length
  const pages = Math.max(1, Math.ceil(total / PER_PAGE))
  const start = (page - 1) * PER_PAGE
  const rows  = RIWAYAT.slice(start, start + PER_PAGE)

  return (
    <section aria-labelledby="riwayat-heading" className="max-w-5xl mx-auto">
      {/* ── Header ── */}
      <div className="flex items-center justify-between mb-5 flex-wrap gap-2">
        <h1 id="riwayat-heading" className="text-xl font-bold text-[#1a2535]">
          Riwayat
        </h1>
        <span className="text-xs text-[#8ba0b8]">
          {start + 1} – {Math.min(start + PER_PAGE, total)} / {total}
        </span>
      </div>

      {/* ── Pagination top ── */}
      {pages > 1 && (
        <div className="flex items-center justify-end gap-2 mb-3">
          <button
            className="p-2 rounded-lg border text-[#6b7a8d] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ borderColor: '#e5e9ef', background: '#fff' }}
            disabled={page === 1}
            onClick={() => setPage(p => p - 1)}
            aria-label="Halaman sebelumnya"
          >
            <IconChevronLeft />
          </button>
          <button
            className="p-2 rounded-lg border text-[#6b7a8d] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ borderColor: '#e5e9ef', background: '#fff' }}
            disabled={page === pages}
            onClick={() => setPage(p => p + 1)}
            aria-label="Halaman berikutnya"
          >
            <IconChevronRight />
          </button>
        </div>
      )}

      {/* ── Table ── */}
      <div
        className="rounded-2xl overflow-hidden"
        style={{
          background: '#ffffff',
          border: '1px solid #e5e9ef',
          boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
        }}
      >
        <table className="w-full text-sm" aria-label="Riwayat pencairan">
          <thead>
            <tr style={{ borderBottom: '1px solid #e5e9ef', background: '#f8fafc' }}>
              <th className="py-3 px-4 text-left text-xs font-semibold text-[#8ba0b8]">Campaign</th>
              <th className="py-3 px-4 text-center text-xs font-semibold text-[#8ba0b8] w-32">Tanggal</th>
              <th className="py-3 px-4 text-right text-xs font-semibold text-[#8ba0b8] w-36">Pencairan Bersih</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, idx) => (
              <tr
                key={r.id}
                style={{ borderBottom: idx < rows.length - 1 ? '1px solid #f0f2f5' : 'none' }}
                className="hover:bg-[#f8fafc] transition-colors duration-100"
              >
                <td className="py-3 px-4">
                  <a
                    href="#"
                    className="font-medium hover:underline underline-offset-2 transition-colors"
                    style={{ color: '#3a9bd5' }}
                    onClick={(e) => e.preventDefault()}
                  >
                    {r.title.length > 55 ? r.title.slice(0, 55) + '...' : r.title}
                  </a>
                </td>
                <td className="py-3 px-4 text-center text-[#8ba0b8] text-xs font-medium whitespace-nowrap">
                  {r.tanggal}
                </td>
                <td className="py-3 px-4 text-right">
                  <span
                    className="inline-block px-2.5 py-0.5 rounded-md text-xs font-bold"
                    style={{ background: '#e8f8f0', color: '#27a060' }}
                  >
                    {formatNumber(r.nominal)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ── Pagination bottom ── */}
      {pages > 1 && (
        <div className="flex items-center justify-end gap-2 mt-4">
          <button
            className="p-2 rounded-lg border text-[#6b7a8d] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ borderColor: '#e5e9ef', background: '#fff' }}
            disabled={page === 1}
            onClick={() => setPage(p => p - 1)}
            aria-label="Halaman sebelumnya"
          >
            <IconChevronLeft />
          </button>
          <span className="text-xs text-[#8ba0b8] px-2">{page} / {pages}</span>
          <button
            className="p-2 rounded-lg border text-[#6b7a8d] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ borderColor: '#e5e9ef', background: '#fff' }}
            disabled={page === pages}
            onClick={() => setPage(p => p + 1)}
            aria-label="Halaman berikutnya"
          >
            <IconChevronRight />
          </button>
        </div>
      )}
    </section>
  )
}
