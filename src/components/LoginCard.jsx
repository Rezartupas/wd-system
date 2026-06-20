import BrandHeader from './BrandHeader.jsx'
import LoginForm from './LoginForm.jsx'

/**
 * LoginCard
 * The glassmorphic card that wraps the entire login UI.
 * Composes BrandHeader, section divider, and LoginForm.
 */
export default function LoginCard() {
  return (
    <article
      className="relative w-full overflow-hidden rounded-[28px] border border-bg-card-border bg-bg-card card-stripe card-corner-glow"
      style={{
        padding: '44px 40px 40px',
        boxShadow: '0 2px 8px #0003, 0 12px 40px #0005, 0 0 0 1px #1e2d3d',
        animation: 'cardIn 0.6s cubic-bezier(0.22, 1, 0.36, 1) both',
      }}
      aria-labelledby="login-heading"
    >
      {/* ── Branding ── */}
      <BrandHeader />

      {/* ── Section divider ── */}
      <div
        className="flex items-center gap-3.5 my-6"
        aria-hidden="true"
        style={{ animation: 'fadeUp 0.5s ease 0.35s both' }}
      >
        <span className="flex-1 h-px" style={{ background: 'linear-gradient(to right, transparent, #1e2d3d, transparent)' }} />
        <p className="text-[0.72rem] font-semibold text-text-muted uppercase tracking-wider whitespace-nowrap">
          Masuk ke Akun Anda
        </p>
        <span className="flex-1 h-px" style={{ background: 'linear-gradient(to right, transparent, #1e2d3d, transparent)' }} />
      </div>

      {/* ── Login form ── */}
      <LoginForm />

      {/* ── Card footer ── */}
      <footer className="mt-6 pt-5 border-t border-bg-card-border flex flex-col items-center gap-2 text-center"
        style={{ animation: 'fadeUp 0.5s ease 0.75s both' }}
      >
        {/* Demo hint */}
        <div className="w-full rounded-xl p-3 text-left" style={{ background: '#0d1b2a', border: '1px solid #1e2d3d' }}>
          <p className="text-[0.68rem] font-bold uppercase tracking-widest mb-1.5" style={{ color: '#4a637c' }}>Demo Credentials</p>
          <div className="flex flex-col gap-1 text-[0.7rem]" style={{ color: '#8ba0b8' }}>
            <div className="flex items-center justify-between">
              <span>Mitra:</span>
              <code className="font-mono" style={{ color: '#52c277' }}>partner@yayasan.org / partner123</code>
            </div>
            <div className="flex items-center justify-between">
              <span>Admin:</span>
              <code className="font-mono" style={{ color: '#3a9bd5' }}>admin@niatbaik.id / admin2025</code>
            </div>
          </div>
        </div>
        <p className="text-[0.72rem] text-text-muted">
          Akses terbatas untuk{' '}
          <strong className="text-text-secondary font-semibold">Mitra Yayasan Terdaftar</strong>
        </p>
        <p className="text-[0.72rem] text-text-muted">
          <small>&copy; {new Date().getFullYear()} niatbaik.id &mdash; Seluruh hak dilindungi</small>
        </p>
      </footer>
    </article>
  )
}
