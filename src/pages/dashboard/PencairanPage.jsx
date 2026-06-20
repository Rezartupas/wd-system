import { useState } from 'react'

/* ── Icons ─────────────────────────────────────────────────── */
function IconShare() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
    </svg>
  )
}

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
const CAMPAIGNS = [
  { id: 1,  title: 'Perjuangan Ibu Iim Melawan Kanker Rectum: Harapan di Tengah Cobaan',      saldo: 36292,  status: 'aktif',  link: 'https://niatbaik.id/c/1' },
  { id: 2,  title: 'Cahaya Harapan untuk Fahmi: Bantu Perjuangannya Melawan Penyakit',         saldo: 25657,  status: 'aktif',  link: 'https://niatbaik.id/c/2' },
  { id: 3,  title: 'Bantu Khayra Kecil Melawan Sindrom Nefrotik',                              saldo: 0,      status: 'aktif',  link: 'https://niatbaik.id/c/3' },
  { id: 4,  title: 'Darurat! Bantu Segera Bayi Dik Intan yang Mengidap Penyakit Langka',      saldo: 0,      status: 'aktif',  link: 'https://niatbaik.id/c/4' },
  { id: 5,  title: 'Bantu Pak Selamet Berjuang untuk Bertahan Hidup',                          saldo: 0,      status: 'aktif',  link: 'https://niatbaik.id/c/5' },
  { id: 6,  title: 'Dek Marlina, Gadis Remaja yang Berjuang Melawan Tumor Ganas',              saldo: 0,      status: 'aktif',  link: 'https://niatbaik.id/c/6' },
  { id: 7,  title: 'Mak Nengsih, Sang Pejuang Rongsokan yang Membutuhkan Bantuan Kita',       saldo: 0,      status: 'aktif',  link: 'https://niatbaik.id/c/7' },
  { id: 8,  title: 'Bantu Arka, Anak Satpam Kecil yang Berjuang Melawan Leukemia',            saldo: 0,      status: 'aktif',  link: 'https://niatbaik.id/c/8' },
  { id: 9,  title: 'Bantu Sabarudin: Pejuang Muda dari Majalengka Melawan Tumor Otak',        saldo: 0,      status: 'aktif',  link: 'https://niatbaik.id/c/9' },
  { id: 10, title: 'Peduli Mak Tati: Wujudkan Hidup Layak di Usia Senja',                     saldo: 0,      status: 'aktif',  link: 'https://niatbaik.id/c/10' },
  { id: 11, title: 'Bantu Pak Hasan Kembali Berdiri Setelah Kecelakaan',                       saldo: 8500,   status: 'draft',  link: 'https://niatbaik.id/c/11' },
  { id: 12, title: 'Ringankan Beban Keluarga Bu Sari yang Terdampak Banjir',                   saldo: 0,      status: 'draft',  link: 'https://niatbaik.id/c/12' },
  { id: 13, title: 'Dana Terhenti: Bantu Adik Rafa Sembuh dari TBC Tulang',                   saldo: 14200,  status: 'hold',   link: 'https://niatbaik.id/c/13' },
  { id: 14, title: 'Kampanye Lama – Pejuang Kanker Paru Pak Bambang',                          saldo: 0,      status: 'off',    link: 'https://niatbaik.id/c/14' },
  { id: 15, title: 'Yatim Piatu dari Garut Butuh Biaya Pendidikan',                            saldo: 0,      status: 'off',    link: 'https://niatbaik.id/c/15' },
]

const TABS     = ['Aktif', 'Draft', 'Hold', 'Off']
const TAB_KEYS = ['aktif', 'draft', 'hold', 'off']
const PER_PAGE = 10

function truncate(str, max = 55) {
  return str.length > max ? str.slice(0, max) + '...' : str
}

function formatNumber(n) {
  return new Intl.NumberFormat('id-ID').format(n)
}

/* ── Main Page ───────────────────────────────────────────────── */
/**
 * PencairanPage
 * Daftar campaign dengan filter tab (Aktif, Draft, Hold, Off),
 * tabel, dan pagination.
 */
export default function PencairanPage() {
  const [activeTab, setActiveTab] = useState(0)
  const [page, setPage]           = useState(1)

  const filtered = CAMPAIGNS.filter(c => c.status === TAB_KEYS[activeTab])
  const total    = filtered.length
  const pages    = Math.max(1, Math.ceil(total / PER_PAGE))
  const start    = (page - 1) * PER_PAGE
  const rows     = filtered.slice(start, start + PER_PAGE)

  function handleTabChange(i) {
    setActiveTab(i)
    setPage(1)
  }

  return (
    <section aria-labelledby="pencairan-heading" className="max-w-5xl mx-auto">
      {/* ── Header ── */}
      <div className="flex items-center justify-between mb-5 flex-wrap gap-2">
        <h1 id="pencairan-heading" className="text-xl font-bold text-[#1a2535]">
          Pencairan{' '}
          <span
            className="text-sm font-semibold ml-1 px-2 py-0.5 rounded-full"
            style={{ background: '#e8f8f0', color: '#2bbda4' }}
          >
            {CAMPAIGNS.length}
          </span>
        </h1>

        {/* Pagination info */}
        {total > 0 && (
          <span className="text-xs text-[#8ba0b8]">
            {start + 1} – {Math.min(start + PER_PAGE, total)} / {total}
          </span>
        )}
      </div>

      {/* ── Tabs ── */}
      <div
        className="flex items-center gap-1 mb-4 p-1 rounded-xl w-fit"
        style={{ background: '#eef1f5' }}
        role="tablist"
        aria-label="Filter status campaign"
      >
        {TABS.map((tab, i) => (
          <button
            key={tab}
            id={`tab-${tab.toLowerCase()}`}
            role="tab"
            aria-selected={activeTab === i}
            aria-controls={`tabpanel-${tab.toLowerCase()}`}
            className="px-4 py-1.5 rounded-lg text-sm font-semibold transition-all duration-150"
            style={
              activeTab === i
                ? {
                    background: 'linear-gradient(135deg, #52c277 0%, #2bbda4 50%, #3a9bd5 100%)',
                    color: '#ffffff',
                    boxShadow: '0 2px 8px #2bbda430',
                  }
                : { color: '#6b7a8d' }
            }
            onClick={() => handleTabChange(i)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* ── Table ── */}
      <div
        className="rounded-2xl overflow-hidden"
        style={{
          background: '#ffffff',
          border: '1px solid #e5e9ef',
          boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
        }}
        role="tabpanel"
        id={`tabpanel-${TABS[activeTab].toLowerCase()}`}
        aria-labelledby={`tab-${TABS[activeTab].toLowerCase()}`}
      >
        {rows.length === 0 ? (
          <div className="py-16 text-center text-[#8ba0b8] text-sm">
            Tidak ada campaign dengan status ini.
          </div>
        ) : (
          <table className="w-full text-sm" aria-label={`Daftar campaign ${TABS[activeTab]}`}>
            <thead>
              <tr style={{ borderBottom: '1px solid #e5e9ef', background: '#f8fafc' }}>
                <th className="py-3 px-4 text-left text-xs font-semibold text-[#8ba0b8] w-10">#</th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-[#8ba0b8]">Campaign</th>
                <th className="py-3 px-4 text-right text-xs font-semibold text-[#8ba0b8] w-36">Saldo Tersedia</th>
                <th className="py-3 px-4 text-center text-xs font-semibold text-[#8ba0b8] w-14">Link</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((c, idx) => (
                <tr
                  key={c.id}
                  style={{ borderBottom: idx < rows.length - 1 ? '1px solid #f0f2f5' : 'none' }}
                  className="hover:bg-[#f8fafc] transition-colors duration-100"
                >
                  <td className="py-3 px-4 text-[#8ba0b8] font-medium">
                    {start + idx + 1}
                  </td>
                  <td className="py-3 px-4 text-[#1a2535] font-medium">
                    {truncate(c.title)}
                  </td>
                  <td className="py-3 px-4 text-right">
                    {c.saldo > 0 ? (
                      <span
                        className="inline-block px-2.5 py-0.5 rounded-md text-xs font-bold"
                        style={{ background: '#fff3cd', color: '#b86a00' }}
                      >
                        {formatNumber(c.saldo)}
                      </span>
                    ) : (
                      <span className="text-[#c8d0da]">—</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <a
                      href={c.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center p-1.5 rounded-lg transition-colors duration-150"
                      style={{ color: '#3a9bd5' }}
                      aria-label={`Buka link campaign ${c.title}`}
                      onMouseEnter={(e) => (e.currentTarget.style.background = '#e8f2fb')}
                      onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                    >
                      <IconShare />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* ── Pagination ── */}
      {pages > 1 && (
        <div className="flex items-center justify-end gap-2 mt-4">
          <button
            className="p-2 rounded-lg border text-[#6b7a8d] transition-colors duration-150 disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ borderColor: '#e5e9ef', background: '#fff' }}
            disabled={page === 1}
            onClick={() => setPage(p => p - 1)}
            aria-label="Halaman sebelumnya"
          >
            <IconChevronLeft />
          </button>
          <span className="text-xs text-[#8ba0b8] px-2">
            {page} / {pages}
          </span>
          <button
            className="p-2 rounded-lg border text-[#6b7a8d] transition-colors duration-150 disabled:opacity-40 disabled:cursor-not-allowed"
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
