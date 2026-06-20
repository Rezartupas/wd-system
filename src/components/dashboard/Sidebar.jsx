import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'

/* ── Icons ─────────────────────────────────────────────────── */
function IconDashboard() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
    </svg>
  )
}

function IconPencairan() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <line x1="2" y1="10" x2="22" y2="10" />
    </svg>
  )
}

function IconRiwayat() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="12 8 12 12 14 14" />
      <path d="M3.05 11a9 9 0 1 0 .5-4" />
      <polyline points="3 3 3 7 7 7" />
    </svg>
  )
}

function IconPanduan() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </svg>
  )
}

function IconProfil() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
}

function IconLogout() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
      <polyline points="16 17 21 12 16 7"/>
      <line x1="21" y1="12" x2="9" y2="12"/>
    </svg>
  )
}

function IconShield() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
  )
}

function IconClose() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}

/* ── Nav items ──────────────────────────────────────────────── */
const NAV_ITEMS = [
  { to: '/dashboard',          label: 'Dashboard',  Icon: IconDashboard,  end: true },
  { to: '/dashboard/pencairan', label: 'Pencairan',  Icon: IconPencairan },
  { to: '/dashboard/riwayat',  label: 'Riwayat',   Icon: IconRiwayat },
  { to: '/dashboard/panduan',  label: 'Panduan',   Icon: IconPanduan },
  { to: '/dashboard/profil',   label: 'Profil',    Icon: IconProfil },
]

/**
 * Sidebar
 * Left navigation for the dashboard.
 * Props:
 *  - isOpen  {boolean} — controls mobile visibility
 *  - onClose {function} — called when close button is clicked
 */
export default function Sidebar({ isOpen, onClose }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }
  return (
    <aside
      id="sidebar"
      aria-label="Navigasi utama"
      className={[
        'fixed inset-y-0 left-0 z-30 flex flex-col',
        'transition-transform duration-300 ease-in-out',
        'lg:static lg:translate-x-0',
        isOpen ? 'translate-x-0' : '-translate-x-full',
      ].join(' ')}
      style={{
        width: 240,
        background: '#0d1524',
        borderRight: '1px solid #1e2d3d',
        flexShrink: 0,
      }}
    >
      {/* ── Logo ── */}
      <div
        className="flex items-center justify-between px-5 py-5"
        style={{ borderBottom: '1px solid #1e2d3d' }}
      >
        <div className="flex items-center gap-2.5">
          <img
            src="/assets/logo.png"
            alt="Logo niatbaik.id"
            width={32}
            height={32}
            className="object-contain"
            style={{ filter: 'drop-shadow(0 2px 8px #2bbda440)' }}
          />
          <div>
            <span
              className="block text-base font-extrabold tracking-tight"
              style={{
                background: 'linear-gradient(135deg, #52c277 0%, #2bbda4 50%, #3a9bd5 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              niatbaik.id
            </span>
            <span className="flex items-center gap-1 text-[0.6rem] font-bold uppercase tracking-widest" style={{ color: '#4a637c' }}>
              <IconShield /> Mitra Yayasan
            </span>
          </div>
        </div>

        {/* Mobile close button */}
        <button
          className="lg:hidden p-1.5 rounded-lg text-[#8ba0b8] hover:text-white hover:bg-white/5 transition-colors"
          onClick={onClose}
          aria-label="Tutup sidebar"
        >
          <IconClose />
        </button>
      </div>

      {/* ── Nav ── */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto" aria-label="Menu navigasi">
        <ul className="flex flex-col gap-1" role="list">
          {NAV_ITEMS.map(({ to, label, Icon, end }) => (
            <li key={to} role="listitem">
              <NavLink
                to={to}
                end={end}
                onClick={onClose}
                className={({ isActive }) => [
                  'flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium',
                  'transition-all duration-150',
                  isActive
                    ? 'text-white shadow-[0_2px_12px_#2bbda430]'
                    : 'text-[#8ba0b8] hover:text-white hover:bg-white/5',
                ].join(' ')}
                style={({ isActive }) =>
                  isActive
                    ? { background: 'linear-gradient(135deg, #52c277 0%, #2bbda4 50%, #3a9bd5 100%)' }
                    : {}
                }
                aria-current={({ isActive }) => (isActive ? 'page' : undefined)}
              >
                {({ isActive }) => (
                  <>
                    <span className={isActive ? 'text-white' : ''}>
                      <Icon />
                    </span>
                    {label}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* ── Footer ── */}
      <div
        className="px-4 py-4"
        style={{ borderTop: '1px solid #1e2d3d' }}
      >
        {/* User info */}
        <div className="flex items-center gap-2.5 mb-3 p-2.5 rounded-xl" style={{ background: '#0f1f38' }}>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold shrink-0"
            style={{ background: 'linear-gradient(135deg, #52c277 0%, #2bbda4 100%)' }}>
            {user?.name?.charAt(0) ?? 'M'}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-white truncate">{user?.name ?? 'Mitra'}</p>
            <p className="text-[0.62rem] truncate" style={{ color: '#4a637c' }}>{user?.org ?? ''}</p>
          </div>
        </div>
        <button
          className="flex items-center gap-2 w-full px-3 py-2 rounded-xl text-sm font-medium transition-all duration-150 hover:bg-red-900/20"
          style={{ color: '#f87171' }}
          onClick={handleLogout}
        >
          <IconLogout />
          Keluar
        </button>
      </div>
    </aside>
  )
}
