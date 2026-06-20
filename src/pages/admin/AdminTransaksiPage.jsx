import { useState } from 'react'

/* ── Icons ─────────────────────────────────────────────────── */
function IconSearch() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </svg>
  )
}
function IconFilter() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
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
function IconEye() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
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

/* ── Mock data ──────────────────────────────────────────────── */
const ALL_TX = [
  { id: 'TX-2847', mitra: 'Yayasan Peduli Kasih',       campaign: 'Bantu Arka Lawan Leukemia',          nominal: 4_134_717, status: 'sukses',  tgl: '20-06-2026', metode: 'Transfer BCA',   rekening: 'BCA 1234567890' },
  { id: 'TX-2846', mitra: 'Rumah Zakat Nusantara',      campaign: 'DI Balik Ratusan Nyawa (2)',         nominal: 8_263_411, status: 'sukses',  tgl: '20-06-2026', metode: 'Transfer Mandiri', rekening: 'Mandiri 0987654321' },
  { id: 'TX-2845', mitra: 'Sahabat Qurthuba',           campaign: 'Ibu Iim Melawan Kanker Rectum',     nominal: 2_580_000, status: 'pending', tgl: '19-06-2026', metode: 'Transfer BNI',   rekening: 'BNI 1310022256111' },
  { id: 'TX-2844', mitra: 'Yayasan Harapan Bangsa',     campaign: 'Peduli Mak Tati Usia Senja',        nominal: 1_893_200, status: 'pending', tgl: '19-06-2026', metode: 'Transfer BRI',   rekening: 'BRI 5678901234' },
  { id: 'TX-2843', mitra: 'Al Ikhlas Foundation',       campaign: 'Bayi Dik Intan Penyakit Langka',    nominal: 3_105_000, status: 'ditolak', tgl: '18-06-2026', metode: 'Transfer BSI',   rekening: 'BSI 2345678901' },
  { id: 'TX-2842', mitra: 'Dompet Dhuafa Jogja',        campaign: 'Pak Selamet Bertahan Hidup',        nominal: 5_747_234, status: 'sukses',  tgl: '18-06-2026', metode: 'Transfer Mandiri', rekening: 'Mandiri 3456789012' },
  { id: 'TX-2841', mitra: 'Aksi Cepat Tanggap',         campaign: 'Sabarudin Melawan Tumor Otak',      nominal: 3_376_308, status: 'sukses',  tgl: '17-06-2026', metode: 'Transfer BCA',   rekening: 'BCA 4567890123' },
  { id: 'TX-2840', mitra: 'Laznas BMH',                 campaign: 'Nenek Asri Penjual Koran 78 Thn',   nominal: 2_105_440, status: 'sukses',  tgl: '17-06-2026', metode: 'Transfer BNI',   rekening: 'BNI 5678012345' },
  { id: 'TX-2839', mitra: 'Sahabat Qurthuba',           campaign: '10 Tahun Doa Tak Bertopi Mak Non',  nominal: 5_833_034, status: 'pending', tgl: '16-06-2026', metode: 'Transfer BNI',   rekening: 'BNI 1310022256111' },
  { id: 'TX-2838', mitra: 'Yayasan Cahaya Insani',      campaign: 'Fahmi Lawan Penyakit Keras',        nominal: 1_450_000, status: 'pending', tgl: '16-06-2026', metode: 'Transfer BRI',   rekening: 'BRI 6789012345' },
  { id: 'TX-2837', mitra: 'Yayasan Peduli Kasih',       campaign: 'Dek Marlina Lawan Tumor Ganas',     nominal: 2_240_000, status: 'sukses',  tgl: '15-06-2026', metode: 'Transfer BCA',   rekening: 'BCA 1234567890' },
  { id: 'TX-2836', mitra: 'Rumah Zakat Nusantara',      campaign: 'Pak Darmin Petani Kehilangan Sawah',nominal: 1_893_200, status: 'ditolak', tgl: '15-06-2026', metode: 'Transfer Mandiri', rekening: 'Mandiri 0987654321' },
  { id: 'TX-2835', mitra: 'Al Ikhlas Foundation',       campaign: 'Ringankan Beban Keluarga Bu Sari',  nominal: 980_000,   status: 'sukses',  tgl: '14-06-2026', metode: 'Transfer BSI',   rekening: 'BSI 2345678901' },
  { id: 'TX-2834', mitra: 'Laznas BMH',                 campaign: 'Sudah Bungluk! Mak Asih Berjualan', nominal: 5_747_234, status: 'sukses',  tgl: '14-06-2026', metode: 'Transfer BNI',   rekening: 'BNI 5678012345' },
  { id: 'TX-2833', mitra: 'Yayasan Harapan Bangsa',     campaign: 'Bantu Pak Hasan Kembali Berdiri',   nominal: 1_200_000, status: 'pending', tgl: '13-06-2026', metode: 'Transfer BRI',   rekening: 'BRI 5678901234' },
]

const STATUSES = ['Semua', 'Pending', 'Sukses', 'Ditolak']
const STATUS_KEYS = ['', 'pending', 'sukses', 'ditolak']
const PER_PAGE = 10

function formatRupiah(n) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(n)
}
function truncate(s, max = 40) { return s.length > max ? s.slice(0, max) + '…' : s }

/* ── Status badge ─────────────────────────────────────────── */
function StatusBadge({ status }) {
  const map = {
    sukses:  { label: 'Sukses',  color: '#27a060', bg: '#e8f8f0' },
    pending: { label: 'Pending', color: '#b86a00', bg: '#fff3cd' },
    ditolak: { label: 'Ditolak', color: '#b91c1c', bg: '#fee2e2' },
  }
  const s = map[status] ?? map.pending
  return (
    <span className="inline-flex px-2 py-0.5 rounded-full text-xs font-bold" style={{ color: s.color, background: s.bg }}>
      {s.label}
    </span>
  )
}

/* ── Detail Modal ─────────────────────────────────────────── */
function TxModal({ tx, onClose, onApprove, onReject }) {
  if (!tx) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.5)' }}
      onClick={onClose}>
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-bold text-[#1a2535]">Detail Transaksi</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg text-[#8ba0b8] hover:bg-gray-100 transition-colors"
            aria-label="Tutup">
            <IconX />
          </button>
        </div>
        <dl className="grid grid-cols-[130px_1fr] gap-x-3 gap-y-3 text-sm mb-6">
          {[
            ['ID', tx.id],
            ['Mitra',     tx.mitra],
            ['Campaign',  tx.campaign],
            ['Nominal',   formatRupiah(tx.nominal)],
            ['Rekening',  tx.rekening],
            ['Metode',    tx.metode],
            ['Tanggal',   tx.tgl],
            ['Status',    null],
          ].map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="font-medium text-[#8ba0b8]">{k}</dt>
              <dd className="font-semibold text-[#1a2535]">
                {k === 'Status' ? <StatusBadge status={tx.status} /> : v}
              </dd>
            </div>
          ))}
        </dl>
        {tx.status === 'pending' && (
          <div className="flex gap-3">
            <button onClick={() => onApprove(tx.id)}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold text-white transition-all hover:-translate-y-0.5"
              style={{ background: 'linear-gradient(135deg, #52c277, #2bbda4)', boxShadow: '0 2px 12px #2bbda440' }}>
              <IconCheck /> Setujui
            </button>
            <button onClick={() => onReject(tx.id)}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold text-white transition-all hover:-translate-y-0.5"
              style={{ background: 'linear-gradient(135deg, #ef4444, #dc2626)', boxShadow: '0 2px 12px #ef444440' }}>
              <IconX /> Tolak
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

/* ── Main Page ──────────────────────────────────────────── */
export default function AdminTransaksiPage() {
  const [statusFilter, setStatusFilter] = useState(0)
  const [search, setSearch]             = useState('')
  const [page, setPage]                 = useState(1)
  const [selectedTx, setSelectedTx]     = useState(null)
  const [txList, setTxList]             = useState(ALL_TX)

  const filtered = txList.filter((t) => {
    const matchStatus = STATUS_KEYS[statusFilter] === '' || t.status === STATUS_KEYS[statusFilter]
    const q = search.toLowerCase()
    const matchSearch = !q || t.mitra.toLowerCase().includes(q) || t.campaign.toLowerCase().includes(q) || t.id.toLowerCase().includes(q)
    return matchStatus && matchSearch
  })

  const total = filtered.length
  const pages = Math.max(1, Math.ceil(total / PER_PAGE))
  const start = (page - 1) * PER_PAGE
  const rows  = filtered.slice(start, start + PER_PAGE)

  function handleTabChange(i) { setStatusFilter(i); setPage(1) }
  function handleSearch(v)    { setSearch(v);        setPage(1) }

  function handleApprove(id) {
    setTxList((prev) => prev.map((t) => t.id === id ? { ...t, status: 'sukses' } : t))
    setSelectedTx(null)
  }
  function handleReject(id) {
    setTxList((prev) => prev.map((t) => t.id === id ? { ...t, status: 'ditolak' } : t))
    setSelectedTx(null)
  }

  return (
    <>
      <section aria-labelledby="transaksi-heading" className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
          <div>
            <h1 id="transaksi-heading" className="text-xl font-extrabold text-[#1a2535]">
              Manajemen Transaksi
            </h1>
            <p className="text-sm text-[#8ba0b8] mt-0.5">Kelola dan verifikasi pengajuan pencairan dana</p>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full"
            style={{ background: '#fff3cd', color: '#b86a00', border: '1px solid #f6cc6a40' }}>
            {txList.filter(t => t.status === 'pending').length} Menunggu Proses
          </span>
        </div>

        {/* ── Toolbar ── */}
        <div className="flex flex-wrap items-center gap-3 mb-4">
          {/* Tabs */}
          <div className="flex items-center gap-1 p-1 rounded-xl w-fit" style={{ background: '#eef1f5' }} role="tablist">
            {STATUSES.map((s, i) => (
              <button key={s} role="tab" aria-selected={statusFilter === i}
                className="px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150"
                style={statusFilter === i
                  ? { background: 'linear-gradient(135deg, #3a9bd5, #2bbda4)', color: '#fff', boxShadow: '0 2px 8px #3a9bd430' }
                  : { color: '#6b7a8d' }}
                onClick={() => handleTabChange(i)}>
                {s}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl flex-1 min-w-[200px]"
            style={{ background: '#fff', border: '1px solid #e5e9ef', maxWidth: 320 }}>
            <span style={{ color: '#8ba0b8' }}><IconSearch /></span>
            <input type="text" placeholder="Cari ID, mitra, atau campaign…"
              className="flex-1 text-sm outline-none text-[#1a2535] placeholder:text-[#8ba0b8]"
              style={{ background: 'transparent' }}
              value={search} onChange={(e) => handleSearch(e.target.value)} />
          </div>

          {/* Filter chip */}
          <button className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors"
            style={{ background: '#fff', border: '1px solid #e5e9ef', color: '#6b7a8d' }}>
            <IconFilter /> Filter
          </button>
        </div>

        {/* ── Table ── */}
        <div className="rounded-2xl overflow-hidden bg-white mb-4"
          style={{ border: '1px solid #e5e9ef', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
          {rows.length === 0 ? (
            <div className="py-16 text-center text-[#8ba0b8] text-sm">Tidak ada transaksi.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm" aria-label="Daftar transaksi">
                <thead>
                  <tr style={{ borderBottom: '1px solid #e5e9ef', background: '#f8fafc' }}>
                    <th className="py-3 px-4 text-left text-xs font-semibold text-[#8ba0b8]">ID</th>
                    <th className="py-3 px-4 text-left text-xs font-semibold text-[#8ba0b8]">Mitra</th>
                    <th className="py-3 px-4 text-left text-xs font-semibold text-[#8ba0b8] hidden md:table-cell">Campaign</th>
                    <th className="py-3 px-4 text-right text-xs font-semibold text-[#8ba0b8]">Nominal</th>
                    <th className="py-3 px-4 text-center text-xs font-semibold text-[#8ba0b8] hidden sm:table-cell">Tanggal</th>
                    <th className="py-3 px-4 text-center text-xs font-semibold text-[#8ba0b8]">Status</th>
                    <th className="py-3 px-4 text-center text-xs font-semibold text-[#8ba0b8]">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((tx, idx) => (
                    <tr key={tx.id}
                      style={{ borderBottom: idx < rows.length - 1 ? '1px solid #f0f2f5' : 'none' }}
                      className="hover:bg-[#f8fafc] transition-colors duration-100">
                      <td className="py-3 px-4 font-mono text-xs text-[#8ba0b8]">{tx.id}</td>
                      <td className="py-3 px-4 font-medium text-[#1a2535] text-xs">{tx.mitra}</td>
                      <td className="py-3 px-4 text-[#4a637c] text-xs hidden md:table-cell">{truncate(tx.campaign)}</td>
                      <td className="py-3 px-4 text-right font-bold text-xs text-[#1a2535] whitespace-nowrap">
                        {formatRupiah(tx.nominal)}
                      </td>
                      <td className="py-3 px-4 text-center text-xs text-[#8ba0b8] hidden sm:table-cell whitespace-nowrap">{tx.tgl}</td>
                      <td className="py-3 px-4 text-center"><StatusBadge status={tx.status} /></td>
                      <td className="py-3 px-4 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <button onClick={() => setSelectedTx(tx)}
                            className="p-1.5 rounded-lg transition-colors hover:bg-[#e8f2fb]"
                            style={{ color: '#3a9bd5' }} aria-label={`Detail ${tx.id}`}>
                            <IconEye />
                          </button>
                          {tx.status === 'pending' && (
                            <>
                              <button onClick={() => handleApprove(tx.id)}
                                className="p-1.5 rounded-lg transition-colors hover:bg-[#e8f8f0]"
                                style={{ color: '#27a060' }} aria-label={`Setujui ${tx.id}`}>
                                <IconCheck />
                              </button>
                              <button onClick={() => handleReject(tx.id)}
                                className="p-1.5 rounded-lg transition-colors hover:bg-[#fee2e2]"
                                style={{ color: '#ef4444' }} aria-label={`Tolak ${tx.id}`}>
                                <IconX />
                              </button>
                            </>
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
            {total > 0 ? `${start + 1}–${Math.min(start + PER_PAGE, total)} dari ${total} transaksi` : '0 transaksi'}
          </span>
          {pages > 1 && (
            <div className="flex items-center gap-2">
              <button className="p-2 rounded-lg border text-[#6b7a8d] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                style={{ borderColor: '#e5e9ef', background: '#fff' }}
                disabled={page === 1} onClick={() => setPage((p) => p - 1)} aria-label="Sebelumnya">
                <IconChevronLeft />
              </button>
              <span className="text-xs text-[#8ba0b8] px-2">{page} / {pages}</span>
              <button className="p-2 rounded-lg border text-[#6b7a8d] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                style={{ borderColor: '#e5e9ef', background: '#fff' }}
                disabled={page === pages} onClick={() => setPage((p) => p + 1)} aria-label="Berikutnya">
                <IconChevronRight />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── Modal ── */}
      <TxModal tx={selectedTx} onClose={() => setSelectedTx(null)} onApprove={handleApprove} onReject={handleReject} />
    </>
  )
}
