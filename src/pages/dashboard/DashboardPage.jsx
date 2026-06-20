import { useAuth } from '../../context/AuthContext.jsx'

/* ── Icons ─────────────────────────────────────────────────── */
function IconWallet() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12V7H5a2 2 0 0 1 0-4h14v2" />
      <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
      <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
    </svg>
  )
}

function IconEnvelope() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  )
}

function IconCart() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  )
}

function IconClock() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
    </svg>
  )
}

function IconCheckCircle() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
    </svg>
  )
}

/* ── Helpers ─────────────────────────────────────────────── */
function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}
function formatNum(n) { return new Intl.NumberFormat('id-ID').format(n) }

/* ── Stat Card ───────────────────────────────────────────── */
function StatCard({ label, value, sub, Icon, iconBg, iconColor }) {
  return (
    <article
      className="flex flex-col gap-3 rounded-2xl p-5"
      style={{
        background: '#ffffff',
        border: '1px solid #e5e9ef',
        boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
        transition: 'box-shadow 0.15s ease, transform 0.15s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.10)'
        e.currentTarget.style.transform = 'translateY(-2px)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 1px 4px rgba(0,0,0,0.06)'
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold text-[#8ba0b8] uppercase tracking-wider mb-1">
            {label}
          </p>
          <p className="text-xl font-extrabold text-[#1a2535] leading-tight">
            {value}
          </p>
          {sub && <p className="text-xs text-[#8ba0b8] mt-0.5">{sub}</p>}
        </div>
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: iconBg, color: iconColor }}
        >
          <Icon />
        </div>
      </div>
    </article>
  )
}

/* ── Activity row ─────────────────────────────────────────── */
const RECENT_ACTIVITY = [
  { id: 'TX-2847', campaign: 'Bantu Arka, Anak Satpam Kecil Lawan Leukemia', nominal: 4_134_717, tgl: '03-02-2026', status: 'sukses' },
  { id: 'TX-2843', campaign: 'DI BALIK RATUSAN NYAWA YANG TERSAMBUNG (2)',   nominal: 8_263_411, tgl: '03-02-2026', status: 'sukses' },
  { id: 'TX-2839', campaign: 'Ibu Iim Melawan Kanker Rectum',                nominal: 2_580_000, tgl: '20-06-2026', status: 'pending' },
]

/* ── Main Page ───────────────────────────────────────────── */
/**
 * DashboardPage
 * Menampilkan ringkasan saldo, total terkumpul, total pencairan,
 * riwayat aktivitas, dan informasi operasional.
 */
export default function DashboardPage() {
  const { user } = useAuth()

  // In real app, fetch these from API
  const stats = {
    saldoTersedia:    31_196_295,
    totalTerkumpul: 1_199_950_824,
    totalPencairan: 1_168_754_529,
    campaignAktif:  10,
  }

  return (
    <section aria-labelledby="dashboard-heading" className="max-w-5xl mx-auto">
      {/* ── Greeting ── */}
      <div className="mb-6">
        <h1 id="dashboard-heading" className="text-xl font-bold text-[#1a2535]">
          Halo, {user?.name ?? 'Mitra'} 👋
        </h1>
        <p className="text-sm text-[#8ba0b8] mt-0.5">{user?.org ?? 'Dashboard Mitra Yayasan'}</p>
      </div>

      {/* ── Stat Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          label="Saldo Tersedia"
          value={formatRupiah(stats.saldoTersedia)}
          sub="Siap dicairkan"
          Icon={IconWallet}
          iconBg="#e8f8f0"
          iconColor="#2bbda4"
        />
        <StatCard
          label="Total Terkumpul"
          value={formatRupiah(stats.totalTerkumpul)}
          sub="Seluruh campaign"
          Icon={IconEnvelope}
          iconBg="#e8f2fb"
          iconColor="#3a9bd5"
        />
        <StatCard
          label="Total Pencairan"
          value={formatRupiah(stats.totalPencairan)}
          sub="Dana tersalurkan"
          Icon={IconCart}
          iconBg="#fff8e8"
          iconColor="#e8a020"
        />
        <StatCard
          label="Campaign Aktif"
          value={formatNum(stats.campaignAktif)}
          sub="Campaign berjalan"
          Icon={IconCheckCircle}
          iconBg="#f0eeff"
          iconColor="#7c5cbf"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* ── Recent Activity ── */}
        <div className="lg:col-span-2 rounded-2xl overflow-hidden"
          style={{ background: '#ffffff', border: '1px solid #e5e9ef', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
          <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: '1px solid #e5e9ef' }}>
            <h2 className="text-sm font-bold text-[#1a2535]">Aktivitas Terbaru</h2>
            <a href="/dashboard/riwayat" className="text-xs font-semibold hover:underline underline-offset-2 transition-colors" style={{ color: '#3a9bd5' }}>
              Lihat Semua →
            </a>
          </div>
          <ul className="divide-y divide-[#f0f2f5]">
            {RECENT_ACTIVITY.map((tx) => (
              <li key={tx.id} className="flex items-center gap-3 px-5 py-3.5">
                <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                  style={tx.status === 'sukses'
                    ? { background: '#e8f8f0', color: '#27a060' }
                    : { background: '#fff3cd', color: '#b86a00' }}>
                  {tx.status === 'sukses' ? <IconCheckCircle /> : <IconClock />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-[#1a2535] truncate">{tx.campaign}</p>
                  <p className="text-[0.65rem] text-[#8ba0b8]">{tx.tgl}</p>
                </div>
                <span className="text-xs font-bold text-[#1a2535] whitespace-nowrap">
                  {formatRupiah(tx.nominal)}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Informasi ── */}
        <div
          className="rounded-2xl p-5"
          style={{
            background: '#ffffff',
            border: '1px solid #e5e9ef',
            boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
          }}
        >
          <h2 className="text-sm font-bold text-[#1a2535] mb-4">
            Informasi Pencairan
          </h2>
          <ul className="flex flex-col gap-4 text-sm text-[#4a637c]">
            <li className="flex gap-2">
              <span
                className="mt-1 w-1.5 h-1.5 rounded-full shrink-0"
                style={{ background: 'linear-gradient(135deg, #52c277, #2bbda4)' }}
              />
              <span>
                Pencairan dilakukan di hari &amp; jam kerja:{' '}
                <strong className="text-[#1a2535] font-semibold italic">
                  Senin – Jumat, 08.00 – 17.00 WIB
                </strong>
              </span>
            </li>
            <li className="flex gap-2">
              <span
                className="mt-1 w-1.5 h-1.5 rounded-full shrink-0"
                style={{ background: 'linear-gradient(135deg, #52c277, #2bbda4)' }}
              />
              <span>
                Pencairan maksimal{' '}
                <strong className="text-[#1a2535] font-semibold">2 × 24 jam</strong>{' '}
                setelah pengajuan
              </span>
            </li>
            <li className="flex gap-2">
              <span
                className="mt-1 w-1.5 h-1.5 rounded-full shrink-0"
                style={{ background: 'linear-gradient(135deg, #52c277, #2bbda4)' }}
              />
              <span>
                Status dapat dipantau di menu{' '}
                <a href="/dashboard/riwayat" className="font-semibold hover:underline" style={{ color: '#2bbda4' }}>
                  Riwayat
                </a>
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
