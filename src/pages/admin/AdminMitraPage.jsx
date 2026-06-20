import { useState } from 'react'

/* ── Icons ─────────────────────────────────────────────────── */
function IconSearch() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </svg>
  )
}
function IconChevronLeft() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="15 18 9 12 15 6"/>
    </svg>
  )
}
function IconChevronRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="9 18 15 12 9 6"/>
    </svg>
  )
}
function IconEye() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
    </svg>
  )
}
function IconCheck() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  )
}
function IconX() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
    </svg>
  )
}

/* ── Mock data ──────────────────────────────────────────────── */
const PARTNERS = [
  { id: 1,  nama: 'Sahabat Qurthuba',          pic: 'Mohammad Reza Saputra',   email: 'islamicqurthuba@gmail.com',   phone: '08567880335', rekening: 'Mandiri 1310022256111', atasNama: 'Yayasan Islamic Qurthuba',  campaign: 3,  totalDonasi: 6_980_000_000, status: 'aktif',   bergabung: '12-03-2023' },
  { id: 2,  nama: 'Rumah Zakat Nusantara',      pic: 'Ahmad Faruqi',            email: 'rz.nusantara@gmail.com',       phone: '08123456789', rekening: 'Mandiri 0987654321',     atasNama: 'Yayasan Rumah Zakat',       campaign: 8,  totalDonasi: 1_840_000_000, status: 'aktif',   bergabung: '05-01-2022' },
  { id: 3,  nama: 'Dompet Dhuafa Jogja',        pic: 'Siti Rahayu',             email: 'dd.jogja@gmail.com',           phone: '08234567890', rekening: 'BCA 3456789012',         atasNama: 'Lembaga Dompet Dhuafa',     campaign: 6,  totalDonasi: 1_420_000_000, status: 'aktif',   bergabung: '18-06-2022' },
  { id: 4,  nama: 'Aksi Cepat Tanggap',         pic: 'Budi Santoso',            email: 'act.center@gmail.com',         phone: '08345678901', rekening: 'BCA 4567890123',         atasNama: 'Yayasan Aksi Cepat Tanggap',campaign: 5,  totalDonasi: 1_210_000_000, status: 'aktif',   bergabung: '22-09-2022' },
  { id: 5,  nama: 'Yayasan Peduli Kasih',       pic: 'Dewi Lestari',            email: 'pedulikasih@gmail.com',        phone: '08456789012', rekening: 'BCA 1234567890',         atasNama: 'Yayasan Peduli Kasih Indonesia',campaign: 4, totalDonasi: 980_000_000, status: 'aktif',   bergabung: '14-11-2022' },
  { id: 6,  nama: 'Laznas BMH',                 pic: 'Hendra Gunawan',          email: 'laznas.bmh@gmail.com',         phone: '08567890123', rekening: 'BNI 5678012345',         atasNama: 'Lembaga Amil Zakat BMH',    campaign: 5,  totalDonasi: 870_000_000,  status: 'aktif',   bergabung: '30-01-2023' },
  { id: 7,  nama: 'Al Ikhlas Foundation',       pic: 'Rina Octavia',            email: 'alikhlas.fnd@gmail.com',       phone: '08678901234', rekening: 'BSI 2345678901',         atasNama: 'Yayasan Al Ikhlas',         campaign: 2,  totalDonasi: 640_000_000,  status: 'aktif',   bergabung: '07-04-2023' },
  { id: 8,  nama: 'Yayasan Harapan Bangsa',     pic: 'Taufik Hidayat',          email: 'harapanbangsa@gmail.com',      phone: '08789012345', rekening: 'BRI 5678901234',         atasNama: 'Yayasan Harapan Bangsa',    campaign: 2,  totalDonasi: 420_000_000,  status: 'aktif',   bergabung: '19-07-2023' },
  { id: 9,  nama: 'Yayasan Cahaya Insani',      pic: 'Mulyono Prakoso',         email: 'cahayainsani@gmail.com',       phone: '08890123456', rekening: 'BRI 6789012345',         atasNama: 'Yayasan Cahaya Insani',     campaign: 1,  totalDonasi: 180_000_000,  status: 'aktif',   bergabung: '03-10-2023' },
  { id: 10, nama: 'Yayasan Berkah Bersama',     pic: 'Supriyanto Wibowo',       email: 'berkahbersama@gmail.com',      phone: '08901234567', rekening: 'BNI 7890123456',         atasNama: 'Yayasan Berkah Bersama',    campaign: 0,  totalDonasi: 0,             status: 'pending', bergabung: '15-06-2026' },
  { id: 11, nama: 'Lembaga Amal Sejahtera',     pic: 'Wulandari Kusuma',        email: 'amalsejahtera@gmail.com',      phone: '09012345678', rekening: 'BCA 8901234567',         atasNama: 'Lembaga Amal Sejahtera',    campaign: 0,  totalDonasi: 0,             status: 'pending', bergabung: '18-06-2026' },
  { id: 12, nama: 'Komunitas Peduli Anak',      pic: 'Agus Prabowo',            email: 'pedulianak@gmail.com',         phone: '09123456789', rekening: 'Mandiri 9012345678',     atasNama: 'Komunitas Peduli Anak',     campaign: 0,  totalDonasi: 0,             status: 'nonaktif', bergabung: '08-02-2022' },
]

const STATUS_OPTS = ['Semua', 'Aktif', 'Pending', 'Nonaktif']
const STATUS_KEYS = ['', 'aktif', 'pending', 'nonaktif']
const PER_PAGE = 8

function formatRupiah(n) {
  if (n === 0) return '—'
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(n)
}

/* ── Status badge ─────────────────────────────────────────── */
function StatusBadge({ status }) {
  const map = {
    aktif:     { label: 'Aktif',    color: '#27a060', bg: '#e8f8f0' },
    pending:   { label: 'Pending',  color: '#b86a00', bg: '#fff3cd' },
    nonaktif:  { label: 'Nonaktif', color: '#6b7a8d', bg: '#f0f2f5' },
  }
  const s = map[status] ?? map.nonaktif
  return (
    <span className="inline-flex px-2 py-0.5 rounded-full text-xs font-bold" style={{ color: s.color, background: s.bg }}>
      {s.label}
    </span>
  )
}

/* ── Detail Modal ─────────────────────────────────────────── */
function PartnerModal({ partner, onClose, onActivate, onDeactivate }) {
  if (!partner) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.5)' }}
      onClick={onClose}>
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-bold text-[#1a2535]">Detail Mitra</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg text-[#8ba0b8] hover:bg-gray-100 transition-colors"
            aria-label="Tutup"><IconX /></button>
        </div>

        {/* Avatar */}
        <div className="flex items-center gap-3 mb-5 p-3 rounded-xl" style={{ background: '#f8fafc', border: '1px solid #e5e9ef' }}>
          <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg shrink-0"
            style={{ background: 'linear-gradient(135deg,#3a9bd5,#2bbda4)' }}>
            {partner.nama.charAt(0)}
          </div>
          <div>
            <p className="font-bold text-[#1a2535] text-sm">{partner.nama}</p>
            <p className="text-xs text-[#8ba0b8]">{partner.email}</p>
          </div>
          <div className="ml-auto"><StatusBadge status={partner.status} /></div>
        </div>

        <dl className="grid grid-cols-[120px_1fr] gap-x-3 gap-y-2.5 text-sm mb-6">
          {[
            ['PIC',        partner.pic],
            ['No. HP',     partner.phone],
            ['Rekening',   partner.rekening],
            ['Atas Nama',  partner.atasNama],
            ['Campaign',   `${partner.campaign} campaign`],
            ['Total Dana', formatRupiah(partner.totalDonasi)],
            ['Bergabung',  partner.bergabung],
          ].map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="font-medium text-[#8ba0b8] text-xs">{k}</dt>
              <dd className="font-semibold text-[#1a2535] text-xs">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="flex gap-2">
          {partner.status === 'pending' && (
            <button onClick={() => onActivate(partner.id)}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold text-white"
              style={{ background: 'linear-gradient(135deg,#52c277,#2bbda4)' }}>
              <IconCheck /> Aktifkan
            </button>
          )}
          {partner.status === 'aktif' && (
            <button onClick={() => onDeactivate(partner.id)}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold text-white"
              style={{ background: 'linear-gradient(135deg,#ef4444,#dc2626)' }}>
              <IconX /> Nonaktifkan
            </button>
          )}
          <button onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors"
            style={{ background: '#f0f2f5', color: '#6b7a8d' }}>
            Tutup
          </button>
        </div>
      </div>
    </div>
  )
}

/* ── Main Page ──────────────────────────────────────────── */
export default function AdminMitraPage() {
  const [statusFilter, setStatusFilter] = useState(0)
  const [search, setSearch]             = useState('')
  const [page, setPage]                 = useState(1)
  const [selected, setSelected]         = useState(null)
  const [partners, setPartners]         = useState(PARTNERS)

  const filtered = partners.filter((p) => {
    const matchStatus = STATUS_KEYS[statusFilter] === '' || p.status === STATUS_KEYS[statusFilter]
    const q = search.toLowerCase()
    const matchSearch = !q || p.nama.toLowerCase().includes(q) || p.email.toLowerCase().includes(q) || p.pic.toLowerCase().includes(q)
    return matchStatus && matchSearch
  })

  const total = filtered.length
  const pages = Math.max(1, Math.ceil(total / PER_PAGE))
  const start = (page - 1) * PER_PAGE
  const rows  = filtered.slice(start, start + PER_PAGE)

  const handleActivate   = (id) => { setPartners((p) => p.map((m) => m.id === id ? { ...m, status: 'aktif' }    : m)); setSelected(null) }
  const handleDeactivate = (id) => { setPartners((p) => p.map((m) => m.id === id ? { ...m, status: 'nonaktif' } : m)); setSelected(null) }

  return (
    <>
      <section aria-labelledby="mitra-heading" className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
          <div>
            <h1 id="mitra-heading" className="text-xl font-extrabold text-[#1a2535]">Data Mitra</h1>
            <p className="text-sm text-[#8ba0b8] mt-0.5">Kelola yayasan dan mitra penggalangan dana</p>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold">
            <span className="px-2.5 py-1 rounded-full" style={{ background: '#e8f8f0', color: '#27a060' }}>
              {partners.filter(p => p.status === 'aktif').length} Aktif
            </span>
            <span className="px-2.5 py-1 rounded-full" style={{ background: '#fff3cd', color: '#b86a00' }}>
              {partners.filter(p => p.status === 'pending').length} Pending
            </span>
          </div>
        </div>

        {/* ── Toolbar ── */}
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <div className="flex items-center gap-1 p-1 rounded-xl w-fit" style={{ background: '#eef1f5' }} role="tablist">
            {STATUS_OPTS.map((s, i) => (
              <button key={s} role="tab" aria-selected={statusFilter === i}
                className="px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150"
                style={statusFilter === i
                  ? { background: 'linear-gradient(135deg,#3a9bd5,#2bbda4)', color: '#fff', boxShadow: '0 2px 8px #3a9bd430' }
                  : { color: '#6b7a8d' }}
                onClick={() => { setStatusFilter(i); setPage(1) }}>
                {s}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl flex-1 min-w-[200px]"
            style={{ background: '#fff', border: '1px solid #e5e9ef', maxWidth: 320 }}>
            <span style={{ color: '#8ba0b8' }}><IconSearch /></span>
            <input type="text" placeholder="Cari nama, email, atau PIC…"
              className="flex-1 text-sm outline-none placeholder:text-[#8ba0b8]"
              style={{ background: 'transparent', color: '#1a2535' }}
              value={search} onChange={(e) => { setSearch(e.target.value); setPage(1) }} />
          </div>
        </div>

        {/* ── Table ── */}
        <div className="rounded-2xl overflow-hidden bg-white mb-4"
          style={{ border: '1px solid #e5e9ef', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
          {rows.length === 0 ? (
            <div className="py-16 text-center text-[#8ba0b8] text-sm">Tidak ada mitra ditemukan.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm" aria-label="Daftar mitra">
                <thead>
                  <tr style={{ borderBottom: '1px solid #e5e9ef', background: '#f8fafc' }}>
                    <th className="py-3 px-4 text-left text-xs font-semibold text-[#8ba0b8]">Nama Yayasan</th>
                    <th className="py-3 px-4 text-left text-xs font-semibold text-[#8ba0b8] hidden md:table-cell">PIC</th>
                    <th className="py-3 px-4 text-center text-xs font-semibold text-[#8ba0b8] hidden sm:table-cell">Campaign</th>
                    <th className="py-3 px-4 text-right text-xs font-semibold text-[#8ba0b8] hidden lg:table-cell">Total Pencairan</th>
                    <th className="py-3 px-4 text-center text-xs font-semibold text-[#8ba0b8] hidden sm:table-cell">Bergabung</th>
                    <th className="py-3 px-4 text-center text-xs font-semibold text-[#8ba0b8]">Status</th>
                    <th className="py-3 px-4 text-center text-xs font-semibold text-[#8ba0b8]">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((p, idx) => (
                    <tr key={p.id}
                      style={{ borderBottom: idx < rows.length - 1 ? '1px solid #f0f2f5' : 'none' }}
                      className="hover:bg-[#f8fafc] transition-colors duration-100">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold shrink-0"
                            style={{ background: 'linear-gradient(135deg,#3a9bd5,#2bbda4)' }}>
                            {p.nama.charAt(0)}
                          </div>
                          <div>
                            <p className="font-semibold text-[#1a2535] text-xs">{p.nama}</p>
                            <p className="text-[0.65rem] text-[#8ba0b8]">{p.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-xs text-[#4a637c] hidden md:table-cell">{p.pic}</td>
                      <td className="py-3 px-4 text-center text-xs text-[#8ba0b8] hidden sm:table-cell">{p.campaign}</td>
                      <td className="py-3 px-4 text-right text-xs font-medium text-[#1a2535] hidden lg:table-cell whitespace-nowrap">{formatRupiah(p.totalDonasi)}</td>
                      <td className="py-3 px-4 text-center text-xs text-[#8ba0b8] hidden sm:table-cell whitespace-nowrap">{p.bergabung}</td>
                      <td className="py-3 px-4 text-center"><StatusBadge status={p.status} /></td>
                      <td className="py-3 px-4 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <button onClick={() => setSelected(p)}
                            className="p-1.5 rounded-lg transition-colors hover:bg-[#e8f2fb]"
                            style={{ color: '#3a9bd5' }} aria-label={`Detail ${p.nama}`}>
                            <IconEye />
                          </button>
                          {p.status === 'pending' && (
                            <button onClick={() => handleActivate(p.id)}
                              className="p-1.5 rounded-lg transition-colors hover:bg-[#e8f8f0]"
                              style={{ color: '#27a060' }} aria-label={`Aktifkan ${p.nama}`}>
                              <IconCheck />
                            </button>
                          )}
                          {p.status === 'aktif' && (
                            <button onClick={() => handleDeactivate(p.id)}
                              className="p-1.5 rounded-lg transition-colors hover:bg-[#fee2e2]"
                              style={{ color: '#ef4444' }} aria-label={`Nonaktifkan ${p.nama}`}>
                              <IconX />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* ── Pagination ── */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-[#8ba0b8]">
            {total > 0 ? `${start + 1}–${Math.min(start + PER_PAGE, total)} dari ${total} mitra` : '0 mitra'}
          </span>
          {pages > 1 && (
            <div className="flex items-center gap-2">
              <button className="p-2 rounded-lg border text-[#6b7a8d] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                style={{ borderColor: '#e5e9ef', background: '#fff' }}
                disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
                <IconChevronLeft />
              </button>
              <span className="text-xs text-[#8ba0b8] px-2">{page} / {pages}</span>
              <button className="p-2 rounded-lg border text-[#6b7a8d] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                style={{ borderColor: '#e5e9ef', background: '#fff' }}
                disabled={page === pages} onClick={() => setPage((p) => p + 1)}>
                <IconChevronRight />
              </button>
            </div>
          )}
        </div>
      </section>

      <PartnerModal partner={selected} onClose={() => setSelected(null)} onActivate={handleActivate} onDeactivate={handleDeactivate} />
    </>
  )
}
