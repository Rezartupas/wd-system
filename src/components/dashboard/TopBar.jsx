import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'

/* ── Icons ─────────────────────────────────────────────────── */
function IconMenu() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" aria-hidden="true">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  )
}

function IconBell() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  )
}

function IconLogout() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
      <polyline points="16 17 21 12 16 7"/>
      <line x1="21" y1="12" x2="9" y2="12"/>
    </svg>
  )
}

/**
 * TopBar
 * Sticky top header for the dashboard.
 * Props:
 *  - onMenuClick {function} — opens mobile sidebar
 */
export default function TopBar({ onMenuClick }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <header
      id="topbar"
      className="flex items-center justify-between px-6 py-4 shrink-0"
      style={{
        background: '#ffffff',
        borderBottom: '1px solid #e5e9ef',
        height: 64,
      }}
    >
      {/* Left: hamburger (mobile) */}
      <button
        className="lg:hidden p-2 rounded-lg text-[#6b7a8d] hover:bg-gray-100 transition-colors"
        onClick={onMenuClick}
        aria-label="Buka menu navigasi"
        aria-controls="sidebar"
        aria-expanded="false"
      >
        <IconMenu />
      </button>

      {/* Spacer on desktop */}
      <div className="flex-1 hidden lg:block" />

      {/* Right: user info + bell */}
      <div className="flex items-center gap-3">
        {/* Notification bell */}
        <button
          className="relative p-2 rounded-lg text-[#6b7a8d] hover:bg-gray-100 transition-colors"
          aria-label="Notifikasi"
        >
          <IconBell />
        </button>

        {/* User section */}
        <div className="flex items-center gap-2.5">
          {/* Avatar */}
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
            style={{
              background: 'linear-gradient(135deg, #52c277 0%, #2bbda4 50%, #3a9bd5 100%)',
            }}
            aria-hidden="true"
          >
            {(user?.name ?? 'M').charAt(0).toUpperCase()}
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-[#1a2535] leading-tight">{user?.name ?? 'Mitra'}</p>
            <p className="text-[0.65rem] text-[#8ba0b8]">{user?.org ?? ''}</p>
          </div>
        </div>

        {/* Logout */}
        <button
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-150 hover:bg-red-50"
          style={{ color: '#ef4444', border: '1px solid #fca5a5' }}
          onClick={() => { logout(); navigate('/') }}
        >
          <IconLogout />
          Keluar
        </button>
      </div>
    </header>
  )
}
