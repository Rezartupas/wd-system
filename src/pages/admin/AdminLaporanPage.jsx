import { useState } from 'react'

/* ── Icons ─────────────────────────────────────────────────── */
function IconDownload() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
      <polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
    </svg>
  )
}
function IconCalendar() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
      <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
      <line x1="3" y1="10" x2="21" y2="10"/>
    </svg>
  )
}
function IconBarChart() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/>
      <line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/>
    </svg>
  )
}

/* ── Helpers ─────────────────────────────────────────────── */
function formatRupiah(n) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(n)
}
function formatNum(n) { return new Intl.NumberFormat('id-ID').format(n) }

/* ── Mock summary data ──────────────────────────────────── */
const MONTHLY = [
  { bulan: 'Jan', donasi: 612_000_000, pencairan: 580_000_000, txCount: 48 },
  { bulan: 'Feb', donasi: 703_000_000, pencairan: 670_000_000, txCount: 61 },
  { bulan: 'Mar', donasi: 855_000_000, pencairan: 790_000_000, txCount: 74 },
  { bulan: 'Apr', donasi: 780_000_000, pencairan: 740_000_000, txCount: 67 },
  { bulan: 'Mei', donasi: 920_000_000, pencairan: 880_000_000, txCount: 89 },
  { bulan: 'Jun', donasi: 1_040_000_000, pencairan: 990_000_000, txCount: 102 },
]

const TOP_MITRA = [
  { rank: 1, mitra: 'Rumah Zakat Nusantara',  total: 1_840_000_000, tx: 38 },
  { rank: 2, mitra: 'Dompet Dhuafa Jogja',    total: 1_420_000_000, tx: 29 },
  { rank: 3, mitra: 'Aksi Cepat Tanggap',     total: 1_210_000_000, tx: 24 },
  { rank: 4, mitra: 'Yayasan Peduli Kasih',   total: 980_000_000,  tx: 19 },
  { rank: 5, mitra: 'Laznas BMH',             total: 870_000_000,  tx: 17 },
]

const PERIOD_OPTS = ['Bulan Ini (Jun 2026)', '3 Bulan Terakhir', '6 Bulan Terakhir', 'Tahun Ini (2026)']

/* ── Bar chart (pure CSS) ───────────────────────────────── */
function BarChart({ data }) {
  const maxVal = Math.max(...data.map(d => d.donasi))
  return (
    <div className="flex items-end gap-2 h-40 px-2 pt-2">
      {data.map((d) => {
        const pct = (d.donasi / maxVal) * 100
        const pctP = (d.pencairan / maxVal) * 100
        return (
          <div key={d.bulan} className="flex-1 flex flex-col items-center gap-1">
            <div className="w-full flex items-end gap-0.5 h-32">
              <div className="flex-1 rounded-t-md transition-all duration-500"
                title={`Donasi: ${formatRupiah(d.donasi)}`}
                style={{ height: `${pct}%`, background: 'linear-gradient(180deg,#3a9bd5,#2bbda4)', minHeight: 4 }} />
              <div className="flex-1 rounded-t-md transition-all duration-500"
                title={`Pencairan: ${formatRupiah(d.pencairan)}`}
                style={{ height: `${pctP}%`, background: 'linear-gradient(180deg,#52c277,#2bbda4)', minHeight: 4 }} />
            </div>
            <span className="text-[0.65rem] text-[#8ba0b8] font-medium">{d.bulan}</span>
          </div>
        )
      })}
    </div>
  )
}

/* ── Summary stat ─────────────────────────────────────────── */
function SumStat({ label, value, sub, color }) {
  return (
    <div className="flex flex-col gap-1 p-4 rounded-xl bg-white" style={{ border: '1px solid #e5e9ef' }}>
      <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#8ba0b8' }}>{label}</p>
      <p className="text-lg font-extrabold" style={{ color: color ?? '#1a2535' }}>{value}</p>
      {sub && <p className="text-[0.7rem] text-[#8ba0b8]">{sub}</p>}
    </div>
  )
}

/* ── Main Page ───────────────────────────────────────────── */
export default function AdminLaporanPage() {
  const [period, setPeriod] = useState(0)

  const totDonasi    = MONTHLY.reduce((a, d) => a + d.donasi, 0)
  const totPencairan = MONTHLY.reduce((a, d) => a + d.pencairan, 0)
  const totTx        = MONTHLY.reduce((a, d) => a + d.txCount, 0)

  return (
    <section aria-labelledby="laporan-heading" className="max-w-6xl mx-auto">

      {/* ── Header ── */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 id="laporan-heading" className="text-xl font-extrabold text-[#1a2535]">
            Laporan Keuangan
          </h1>
          <p className="text-sm text-[#8ba0b8] mt-0.5">Ringkasan dan analitik finansial Niatbaik.id</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm"
            style={{ background: '#fff', border: '1px solid #e5e9ef' }}>
            <span style={{ color: '#8ba0b8' }}><IconCalendar /></span>
            <select className="text-sm text-[#1a2535] outline-none bg-transparent cursor-pointer"
              value={period} onChange={(e) => setPeriod(+e.target.value)}
              aria-label="Pilih periode">
              {PERIOD_OPTS.map((o, i) => <option key={i} value={i}>{o}</option>)}
            </select>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all hover:-translate-y-0.5"
            style={{ background: 'linear-gradient(135deg,#3a9bd5,#2bbda4)', boxShadow: '0 2px 12px #3a9bd440' }}>
            <IconDownload /> Ekspor Excel
          </button>
        </div>
      </div>

      {/* ── Summary Stats ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <SumStat label="Total Donasi" value={formatRupiah(totDonasi)} sub="Jan – Jun 2026" color="#3a9bd5" />
        <SumStat label="Total Pencairan" value={formatRupiah(totPencairan)} sub="Tersalurkan" color="#2bbda4" />
        <SumStat label="Total Transaksi" value={formatNum(totTx)} sub="Pengajuan diproses" />
        <SumStat label="Dana Tertahan" value={formatRupiah(totDonasi - totPencairan)} sub="Belum dicairkan" color="#b86a00" />
      </div>

      {/* ── Chart ── */}
      <div className="rounded-2xl p-6 bg-white mb-6" style={{ border: '1px solid #e5e9ef', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-[#1a2535]">Tren Donasi & Pencairan</h2>
          <div className="flex items-center gap-4 text-xs text-[#8ba0b8]">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-2 rounded-sm inline-block" style={{ background: 'linear-gradient(90deg,#3a9bd5,#2bbda4)' }} />
              Donasi
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-2 rounded-sm inline-block" style={{ background: 'linear-gradient(90deg,#52c277,#2bbda4)' }} />
              Pencairan
            </span>
          </div>
        </div>
        <BarChart data={MONTHLY} />
      </div>

      {/* ── Two-column section ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Top Mitra */}
        <div className="rounded-2xl p-6 bg-white" style={{ border: '1px solid #e5e9ef', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
          <h2 className="text-base font-bold text-[#1a2535] mb-4">Top 5 Mitra Pencairan</h2>
          <ul className="flex flex-col gap-3">
            {TOP_MITRA.map((m) => {
              const pct = (m.total / TOP_MITRA[0].total) * 100
              return (
                <li key={m.rank} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#1a2535] flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full flex items-center justify-center text-white text-[0.6rem] font-bold shrink-0"
                        style={{ background: m.rank === 1 ? '#f6c90e' : m.rank === 2 ? '#a8b0bc' : m.rank === 3 ? '#cd7f32' : '#e5e9ef', color: m.rank <= 3 ? '#fff' : '#8ba0b8' }}>
                        {m.rank}
                      </span>
                      {m.mitra}
                    </span>
                    <span className="font-bold text-[#1a2535]">{formatRupiah(m.total)}</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full" style={{ background: '#f0f2f5' }}>
                    <div className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${pct}%`, background: 'linear-gradient(90deg,#3a9bd5,#2bbda4)' }} />
                  </div>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Monthly breakdown table */}
        <div className="rounded-2xl overflow-hidden bg-white" style={{ border: '1px solid #e5e9ef', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
          <div className="flex items-center gap-2 px-5 py-4" style={{ borderBottom: '1px solid #e5e9ef' }}>
            <span style={{ color: '#3a9bd5' }}><IconBarChart /></span>
            <h2 className="text-base font-bold text-[#1a2535]">Rekap Bulanan</h2>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: '1px solid #e5e9ef', background: '#f8fafc' }}>
                <th className="py-2.5 px-4 text-left text-xs font-semibold text-[#8ba0b8]">Bulan</th>
                <th className="py-2.5 px-4 text-right text-xs font-semibold text-[#8ba0b8]">Donasi</th>
                <th className="py-2.5 px-4 text-right text-xs font-semibold text-[#8ba0b8]">Pencairan</th>
                <th className="py-2.5 px-4 text-center text-xs font-semibold text-[#8ba0b8]">Tx</th>
              </tr>
            </thead>
            <tbody>
              {MONTHLY.map((d, i) => (
                <tr key={d.bulan}
                  style={{ borderBottom: i < MONTHLY.length - 1 ? '1px solid #f0f2f5' : 'none' }}
                  className="hover:bg-[#f8fafc] transition-colors">
                  <td className="py-2.5 px-4 font-semibold text-[#1a2535] text-xs">{d.bulan}</td>
                  <td className="py-2.5 px-4 text-right text-xs font-medium text-[#3a9bd5]">{formatRupiah(d.donasi)}</td>
                  <td className="py-2.5 px-4 text-right text-xs font-medium text-[#2bbda4]">{formatRupiah(d.pencairan)}</td>
                  <td className="py-2.5 px-4 text-center text-xs text-[#8ba0b8] font-medium">{d.txCount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
