/* ── Admin Dashboard Overview Page ──────────────────────────── */

/* ── Icons ─────────────────────────────────────────────────── */
function IconTrendUp() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>
    </svg>
  )
}
function IconUsers() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  )
}
function IconWallet() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12V7H5a2 2 0 0 1 0-4h14v2"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/>
      <path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/>
    </svg>
  )
}
function IconArrowDown() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/>
    </svg>
  )
}
function IconClock() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
function IconAlertCircle() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/>
      <line x1="12" y1="16" x2="12.01" y2="16"/>
    </svg>
  )
}
function IconHourGlass() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 22h14"/><path d="M5 2h14"/>
      <path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/>
      <path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>
    </svg>
  )
}

/* ── Helpers ─────────────────────────────────────────────── */
function formatRupiah(n) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency', currency: 'IDR', minimumFractionDigits: 0, maximumFractionDigits: 0,
  }).format(n)
}
function formatNum(n) { return new Intl.NumberFormat('id-ID').format(n) }

/* ── Mock data ──────────────────────────────────────────────── */
const STATS = {
  totalDonasi:       8_457_230_000,
  totalPencairan:    7_903_410_000,
  pencairanPending:  34,
  mitraAktif:        127,
  campaignAktif:     312,
  rateApproval:      94.2,
}

const RECENT_TX = [
  { id: 'TX-2847', mitra: 'Yayasan Peduli Kasih',     campaign: 'Bantu Arka Lawan Leukemia', nominal: 4_134_717, status: 'sukses',  tgl: '20 Jun 2026' },
  { id: 'TX-2846', mitra: 'Rumah Zakat Nusantara',    campaign: 'DI Balik Ratusan Nyawa (2)', nominal: 8_263_411, status: 'sukses',  tgl: '20 Jun 2026' },
  { id: 'TX-2845', mitra: 'Sahabat Qurthuba',         campaign: 'Ibu Iim Melawan Kanker',    nominal: 2_580_000, status: 'pending', tgl: '19 Jun 2026' },
  { id: 'TX-2844', mitra: 'Yayasan Harapan Bangsa',   campaign: 'Mak Tati Usia Senja',       nominal: 1_893_200, status: 'pending', tgl: '19 Jun 2026' },
  { id: 'TX-2843', mitra: 'Al Ikhlas Foundation',     campaign: 'Bayi Dik Intan Penyakit Langka', nominal: 3_105_000, status: 'ditolak', tgl: '18 Jun 2026' },
  { id: 'TX-2842', mitra: 'Dompet Dhuafa Jogja',      campaign: 'Pak Selamet Bertahan Hidup',     nominal: 5_747_234, status: 'sukses',  tgl: '18 Jun 2026' },
]

/* ── KPI Card ─────────────────────────────────────────────── */
function KpiCard({ label, value, sub, Icon, iconBg, iconColor, badge, badgeColor, badgeBg }) {
  return (
    <article className="flex flex-col gap-3 rounded-2xl p-5 bg-white"
      style={{ border: '1px solid #e5e9ef', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', transition: 'box-shadow 0.15s, transform 0.15s' }}
      onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.10)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
      onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '0 1px 4px rgba(0,0,0,0.06)'; e.currentTarget.style.transform = 'translateY(0)' }}>
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: '#8ba0b8' }}>{label}</p>
          <p className="text-xl font-extrabold leading-tight" style={{ color: '#1a2535' }}>{value}</p>
          {sub && <p className="text-xs mt-0.5" style={{ color: '#8ba0b8' }}>{sub}</p>}
        </div>
        <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ml-2"
          style={{ background: iconBg, color: iconColor }}>
          <Icon />
        </div>
      </div>
      {badge && (
        <div className="flex items-center gap-1 text-xs font-semibold" style={{ color: badgeColor }}>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full"
            style={{ background: badgeBg, color: badgeColor }}>
            <IconTrendUp />{badge}
          </span>
          <span className="text-[#8ba0b8] font-normal">vs bulan lalu</span>
        </div>
      )}
    </article>
  )
}

/* ── Status badge ─────────────────────────────────────────── */
function StatusBadge({ status }) {
  const map = {
    sukses:  { label: 'Sukses',  color: '#27a060', bg: '#e8f8f0', Icon: IconCheckCircle },
    pending: { label: 'Pending', color: '#b86a00', bg: '#fff3cd', Icon: IconHourGlass },
    ditolak: { label: 'Ditolak', color: '#b91c1c', bg: '#fee2e2', Icon: IconAlertCircle },
  }
  const { label, color, bg, Icon: Ic } = map[status] ?? map.pending
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold"
      style={{ color, background: bg }}>
      <Ic />{label}
    </span>
  )
}

/* ── Main Page ───────────────────────────────────────────── */
export default function AdminOverviewPage() {
  return (
    <section aria-labelledby="admin-overview-heading" className="max-w-6xl mx-auto">

      {/* ── Header ── */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 id="admin-overview-heading" className="text-xl font-extrabold text-[#1a2535]">
            Dashboard Keuangan
          </h1>
          <p className="text-sm text-[#8ba0b8] mt-0.5">Ringkasan aktivitas finansial Niatbaik.id</p>
        </div>
        <span className="text-xs font-semibold px-3 py-1.5 rounded-full"
          style={{ background: '#e8f2fb', color: '#3a9bd5', border: '1px solid #3a9bd530' }}>
          Diperbarui: Sabtu, 20 Jun 2026
        </span>
      </div>

      {/* ── KPI Grid ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 mb-8">
        <KpiCard
          label="Total Dana Terkumpul"
          value={formatRupiah(STATS.totalDonasi)}
          sub="Seluruh campaign aktif"
          Icon={IconWallet}
          iconBg="#e8f2fb" iconColor="#3a9bd5"
          badge="+12.4%" badgeColor="#27a060" badgeBg="#e8f8f0"
        />
        <KpiCard
          label="Total Pencairan Berhasil"
          value={formatRupiah(STATS.totalPencairan)}
          sub="Dana tersalurkan ke mitra"
          Icon={IconArrowDown}
          iconBg="#e8f8f0" iconColor="#2bbda4"
          badge="+9.7%" badgeColor="#27a060" badgeBg="#e8f8f0"
        />
        <KpiCard
          label="Pencairan Menunggu Proses"
          value={formatNum(STATS.pencairanPending)}
          sub="Perlu tindakan segera"
          Icon={IconClock}
          iconBg="#fff3cd" iconColor="#b86a00"
        />
        <KpiCard
          label="Mitra Aktif"
          value={formatNum(STATS.mitraAktif)}
          sub="Yayasan & lembaga terverifikasi"
          Icon={IconUsers}
          iconBg="#f0eeff" iconColor="#7c5cbf"
          badge="+3" badgeColor="#7c5cbf" badgeBg="#f0eeff"
        />
        <KpiCard
          label="Campaign Aktif"
          value={formatNum(STATS.campaignAktif)}
          sub="Campaign berjalan saat ini"
          Icon={IconWallet}
          iconBg="#fff8e8" iconColor="#e8a020"
        />
        <KpiCard
          label="Tingkat Persetujuan"
          value={`${STATS.rateApproval}%`}
          sub="Dari total pengajuan bulan ini"
          Icon={IconCheckCircle}
          iconBg="#e8f8f0" iconColor="#27a060"
          badge="+2.1%" badgeColor="#27a060" badgeBg="#e8f8f0"
        />
      </div>

      {/* ── Recent Transactions ── */}
      <div className="rounded-2xl overflow-hidden bg-white mb-6"
        style={{ border: '1px solid #e5e9ef', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
        <div className="flex items-center justify-between px-6 py-4"
          style={{ borderBottom: '1px solid #e5e9ef' }}>
          <h2 className="text-base font-bold text-[#1a2535]">Transaksi Terbaru</h2>
          <a href="/admin/transaksi"
            className="text-xs font-semibold hover:underline underline-offset-2 transition-colors"
            style={{ color: '#3a9bd5' }}>
            Lihat Semua →
          </a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm" aria-label="Transaksi terbaru">
            <thead>
              <tr style={{ borderBottom: '1px solid #e5e9ef', background: '#f8fafc' }}>
                <th className="py-3 px-4 text-left text-xs font-semibold text-[#8ba0b8]">ID</th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-[#8ba0b8]">Mitra</th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-[#8ba0b8] hidden md:table-cell">Campaign</th>
                <th className="py-3 px-4 text-right text-xs font-semibold text-[#8ba0b8]">Nominal</th>
                <th className="py-3 px-4 text-center text-xs font-semibold text-[#8ba0b8] hidden sm:table-cell">Tanggal</th>
                <th className="py-3 px-4 text-center text-xs font-semibold text-[#8ba0b8]">Status</th>
              </tr>
            </thead>
            <tbody>
              {RECENT_TX.map((tx, i) => (
                <tr key={tx.id}
                  style={{ borderBottom: i < RECENT_TX.length - 1 ? '1px solid #f0f2f5' : 'none' }}
                  className="hover:bg-[#f8fafc] transition-colors duration-100">
                  <td className="py-3 px-4 font-mono text-xs text-[#8ba0b8]">{tx.id}</td>
                  <td className="py-3 px-4 font-medium text-[#1a2535] text-xs">{tx.mitra}</td>
                  <td className="py-3 px-4 text-[#4a637c] text-xs hidden md:table-cell max-w-[200px] truncate">{tx.campaign}</td>
                  <td className="py-3 px-4 text-right font-bold text-xs text-[#1a2535] whitespace-nowrap">
                    {formatRupiah(tx.nominal)}
                  </td>
                  <td className="py-3 px-4 text-center text-xs text-[#8ba0b8] hidden sm:table-cell whitespace-nowrap">{tx.tgl}</td>
                  <td className="py-3 px-4 text-center"><StatusBadge status={tx.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Bottom info cards ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Pending actions */}
        <div className="rounded-2xl p-5 bg-white" style={{ border: '1px solid #e5e9ef', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
          <h3 className="text-sm font-bold text-[#1a2535] mb-3">Tindakan Diperlukan</h3>
          <ul className="flex flex-col gap-2.5">
            {[
              { label: '34 pengajuan pencairan menunggu verifikasi', color: '#b86a00', bg: '#fff3cd' },
              { label: '5 mitra baru menunggu persetujuan akun',     color: '#3a9bd5', bg: '#e8f2fb' },
              { label: '12 campaign melewati target dana',            color: '#27a060', bg: '#e8f8f0' },
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2.5 text-xs text-[#4a637c]">
                <span className="mt-0.5 w-2 h-2 rounded-full shrink-0" style={{ background: item.color }} />
                {item.label}
              </li>
            ))}
          </ul>
        </div>

        {/* Jam operasional */}
        <div className="rounded-2xl p-5"
          style={{ background: 'linear-gradient(135deg, #3a9bd512 0%, #2bbda412 100%)', border: '1px solid #2bbda430' }}>
          <h3 className="text-sm font-bold mb-3" style={{ color: '#1a2535' }}>Jam Operasional Pencairan</h3>
          <ul className="flex flex-col gap-2 text-xs" style={{ color: '#4a637c' }}>
            <li className="flex items-start gap-2">
              <span className="mt-1 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: '#2bbda4' }} />
              Senin – Jumat: <strong className="text-[#1a2535] ml-1">08.00 – 17.00 WIB</strong>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: '#2bbda4' }} />
              Proses pencairan maksimal <strong className="text-[#1a2535] ml-1">2 × 24 jam</strong> setelah pengajuan
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: '#2bbda4' }} />
              Hari libur nasional: <strong className="text-[#1a2535] ml-1">Tidak ada proses</strong>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
