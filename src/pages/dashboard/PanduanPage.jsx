import { Link } from 'react-router-dom'

/* ── Sub-components ──────────────────────────────────────────── */
function SectionTitle({ children }) {
  return (
    <h2
      className="text-base font-bold mb-3"
      style={{ color: '#2bbda4' }}
    >
      # {children}
    </h2>
  )
}

function Step({ number, children }) {
  return (
    <li className="flex gap-3 text-sm text-[#4a637c] leading-relaxed">
      <span
        className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
        style={{ background: 'linear-gradient(135deg, #52c277 0%, #2bbda4 100%)' }}
        aria-hidden="true"
      >
        {number}
      </span>
      <span className="pt-0.5">{children}</span>
    </li>
  )
}

function Bullet({ children }) {
  return (
    <li className="flex gap-2 text-sm text-[#4a637c] leading-relaxed">
      <span
        className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
        style={{ background: '#2bbda4' }}
        aria-hidden="true"
      />
      <span>{children}</span>
    </li>
  )
}

function StatusBadge({ label, color, bg }) {
  return (
    <span
      className="inline-block px-2 py-0.5 rounded-md text-xs font-bold mr-1"
      style={{ color, background: bg }}
    >
      {label}
    </span>
  )
}

function Highlight({ children, color = '#2bbda4' }) {
  return <strong style={{ color }} className="font-semibold">{children}</strong>
}

/* ── Main Page ─────────────────────────────────────────────────── */
/**
 * PanduanPage
 * Petunjuk penggunaan sistem pencairan dana untuk mitra yayasan.
 */
export default function PanduanPage() {
  return (
    <section aria-labelledby="panduan-heading" className="max-w-3xl mx-auto">
      <h1 id="panduan-heading" className="text-xl font-bold text-[#1a2535] mb-6">
        Panduan
      </h1>

      {/* ── Block 1: Menu Pencairan ── */}
      <div
        className="rounded-2xl p-6 mb-5"
        style={{
          background: '#ffffff',
          border: '1px solid #e5e9ef',
          boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
        }}
      >
        <SectionTitle>Menu Pencairan</SectionTitle>

        <p className="text-sm text-[#4a637c] leading-relaxed mb-4">
          Mitra dapat mengajukan pencairan donasi dari suatu campaign. Fitur ini ada di menu{' '}
          <Link
            to="/dashboard/pencairan"
            className="font-semibold inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs"
            style={{ color: '#fff', background: 'linear-gradient(135deg, #52c277, #2bbda4)' }}
          >
            Pencairan
          </Link>{' '}
          Pada halaman awal, ada daftar campaign, saldo tersedia, dan link campaign tersebut.
          Campaign dibagi menjadi tiga kategori, yaitu :
        </p>

        {/* Status list */}
        <ul className="flex flex-col gap-3">
          <li className="flex items-start gap-3 text-sm text-[#4a637c]">
            <StatusBadge label="Aktif" color="#27a060" bg="#e8f8f0" />
            <span>Masih aktif dilakukan. Saldo dapat bertambah dan biaya ada masih berjalan.</span>
          </li>
          <li className="flex items-start gap-3 text-sm text-[#4a637c]">
            <StatusBadge label="Draft" color="#3a9bd5" bg="#e8f2fb" />
            <span>Tidak diiklankan lagi tetapi masih ada saldo yang dapat dicairkan.</span>
          </li>
          <li className="flex items-start gap-3 text-sm text-[#4a637c]">
            <StatusBadge label="Hold" color="#b86a00" bg="#fff3cd" />
            <span>Dana tidak bisa dicairkan.</span>
          </li>
          <li className="flex items-start gap-3 text-sm text-[#4a637c]">
            <StatusBadge label="Off" color="#6b7a8d" bg="#f0f2f5" />
            <span>Tidak diiklankan lagi dan tidak ada saldo.</span>
          </li>
        </ul>
      </div>

      {/* ── Block 2: Membuat Pencairan ── */}
      <div
        className="rounded-2xl p-6 mb-5"
        style={{
          background: '#ffffff',
          border: '1px solid #e5e9ef',
          boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
        }}
      >
        <SectionTitle>Membuat Pencairan</SectionTitle>

        <ol className="flex flex-col gap-3">
          <Step number={1}>
            Klik Menu{' '}
            <Link
              to="/dashboard/pencairan"
              className="font-semibold inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs"
              style={{ color: '#fff', background: 'linear-gradient(135deg, #52c277, #2bbda4)' }}
            >
              Pencairan
            </Link>
          </Step>
          <Step number={2}>Pilih campaign</Step>
          <li className="flex gap-3 text-sm text-[#4a637c] leading-relaxed pl-9">
            <ul className="flex flex-col gap-1.5 list-none">
              <Bullet>
                <span className="italic text-[#8ba0b8]">Tampilan akan dipindahkan ke halaman detail campaign</span>
              </Bullet>
            </ul>
          </li>
          <Step number={3}>
            Klik tombol <Highlight color="#3a9bd5">Pencairan</Highlight> (di kanan atas)
          </Step>
          <Step number={4}>Input nominal dan tujuan pencairan</Step>
          <Step number={5}>
            Klik tombol <Highlight color="#52c277">Simpan</Highlight>
          </Step>
          <li className="flex gap-3 text-sm text-[#4a637c] leading-relaxed pl-9">
            <ul className="flex flex-col gap-1.5">
              <Bullet>
                <span className="italic text-[#8ba0b8]">Tampilan akan dipindahkan ke halaman detail pencairan</span>
              </Bullet>
            </ul>
          </li>
          <Step number={6}>Pastikan nominal yang diajukan sesuai dengan potongan yang ada</Step>
          <Step number={7}>
            Jika nominal tidak dapat dicairkan, harap kembali dan input nominal yang sesuai
          </Step>
          <Step number={8}>
            Jika nominal dapat dicairkan, klik tombol <Highlight color="#2bbda4">Ajukan</Highlight>
          </Step>
          <Step number={9}>Selesai</Step>
        </ol>

        <div
          className="mt-5 pt-4"
          style={{ borderTop: '1px dashed #e5e9ef' }}
        >
          <p className="text-xs font-bold text-[#8ba0b8] uppercase tracking-wider mb-3">Catatan</p>
          <ul className="flex flex-col gap-2">
            <Bullet>Setelah selesai, tampilan akan dipindahkan ke halaman detail campaign</Bullet>
            <Bullet>Di bagian bawah, ada riwayat pencairan</Bullet>
            <Bullet>
              Setelah diajukan, status pencairan adalah{' '}
              <StatusBadge label="Pending" color="#b86a00" bg="#fff3cd" />
              menunggu konfirmasi dan pencairan oleh admin
            </Bullet>
            <Bullet>
              Jika status{' '}
              <StatusBadge label="Ditolak" color="#b91c1c" bg="#fee2e2" />
              klik pengajuan tersebut, akan ada keterangan kenapa ditolak.
              Pengajuan ini berakhir, lakukan pengajuan kembali
            </Bullet>
            <Bullet>
              Jika pengajuan disetujui admin, status akan berubah menjadi{' '}
              <StatusBadge label="Success" color="#27a060" bg="#e8f8f0" />
              , tunggu admin melakukan pencairan
            </Bullet>
            <Bullet>
              Jika sudah dicairkan, akan ada screenshot transaksi pencairan
            </Bullet>
            <Bullet>Selesai</Bullet>
          </ul>
        </div>
      </div>

      {/* ── Block 3: Bantuan ── */}
      <div
        className="rounded-2xl p-5 flex items-center gap-4"
        style={{
          background: 'linear-gradient(135deg, #52c27712 0%, #2bbda412 50%, #3a9bd512 100%)',
          border: '1px solid #2bbda430',
        }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2bbda4" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4" />
          <path d="M12 8h.01" />
        </svg>
        <p className="text-sm text-[#4a637c]">
          Butuh bantuan lebih lanjut? Hubungi tim support kami di{' '}
          <a
            href="mailto:support@niatbaik.id"
            className="font-semibold hover:underline underline-offset-2 transition-colors"
            style={{ color: '#2bbda4' }}
          >
            support@niatbaik.id
          </a>
        </p>
      </div>
    </section>
  )
}
