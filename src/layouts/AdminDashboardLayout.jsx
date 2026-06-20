import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

/* ── Palette ─────────────────────────────────────────────────── */
const C = {
  bg:        '#0a1628',
  bgLight:   '#0f1f38',
  border:    '#1a2d47',
  accent1:   '#3a9bd5',
  accent2:   '#2bbda4',
  textMuted: '#7a94b0',
  textSub:   '#4a6480',
}

/* ── Icons ─────────────────────────────────────────────────── */
function Icon({ d, size = 18, viewBox = '0 0 24 24', ...props }) {
  return (
    <svg width={size} height={size} viewBox={viewBox} fill="none" stroke="currentColor"
      strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      {Array.isArray(d)
        ? d.map((p, i) => <path key={i} d={p} />)
        : <path d={d} />}
    </svg>
  )
}

function IconGrid() {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
      <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
    </svg>
  )
}
function IconLayers() {
  return <Icon d={['M12 2L2 7l10 5 10-5-10-5z','M2 17l10 5 10-5','M2 12l10 5 10-5']} />
}
function IconBarChart() {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/>
      <line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/>
    </svg>
  )
}
function IconUsers() {
  return <Icon d={['M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2','M23 21v-2a4 4 0 0 0-3-3.87','M16 3.13a4 4 0 0 1 0 7.75']}>
    <circle cx="9" cy="7" r="4"/>
  </Icon>
}
function IconSettings() {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="3"/>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
    </svg>
  )
}
function IconLogout() {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
      <polyline points="16 17 21 12 16 7"/>
      <line x1="21" y1="12" x2="9" y2="12"/>
    </svg>
  )
}
function IconMenu() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" aria-hidden="true">
      <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/>
      <line x1="3" y1="18" x2="21" y2="18"/>
    </svg>
  )
}
function IconClose() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
    </svg>
  )
}
function IconBell() {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
      <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
    </svg>
  )
}
function IconShield() {
  return (
    <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
  )
}

/* ── Nav items ──────────────────────────────────────────────── */
const NAV_ITEMS = [
  { to: '/admin',               label: 'Ringkasan',     Icon: IconGrid,     end: true },
  { to: '/admin/transaksi',     label: 'Transaksi',     Icon: IconLayers },
  { to: '/admin/laporan',       label: 'Laporan',       Icon: IconBarChart },
  { to: '/admin/mitra',         label: 'Data Mitra',    Icon: IconUsers },
  { to: '/admin/pengaturan',    label: 'Pengaturan',    Icon: IconSettings },
]

/* ── AdminSidebar ─────────────────────────────────────────── */
function AdminSidebar({ isOpen, onClose }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <aside
      id="admin-sidebar"
      aria-label="Navigasi Admin"
      className={[
        'fixed inset-y-0 left-0 z-30 flex flex-col',
        'transition-transform duration-300 ease-in-out',
        'lg:static lg:translate-x-0',
        isOpen ? 'translate-x-0' : '-translate-x-full',
      ].join(' ')}
      style={{ width: 252, background: C.bg, borderRight: `1px solid ${C.border}`, flexShrink: 0 }}
    >
      {/* ── Logo ── */}
      <div className="flex items-center justify-between px-5 py-5" style={{ borderBottom: `1px solid ${C.border}` }}>
        <div className="flex items-center gap-2.5">
          <img src="/assets/logo.png" alt="Logo niatbaik.id" width={32} height={32} className="object-contain"
            style={{ filter: 'drop-shadow(0 2px 8px #3a9bd540)' }} />
          <div>
            <span className="block text-sm font-extrabold tracking-tight"
              style={{ background: 'linear-gradient(135deg, #3a9bd5 0%, #2bbda4 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              niatbaik.id
            </span>
            <span className="flex items-center gap-1 text-[0.62rem] font-bold uppercase tracking-widest"
              style={{ color: C.accent1 }}>
              <IconShield /> Finance Admin
            </span>
          </div>
        </div>
        <button className="lg:hidden p-1.5 rounded-lg transition-colors"
          style={{ color: C.textMuted }} onClick={onClose} aria-label="Tutup sidebar">
          <IconClose />
        </button>
      </div>

      {/* ── Nav ── */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto" aria-label="Menu admin">
        <p className="text-[0.62rem] font-bold uppercase tracking-widest mb-3 px-3" style={{ color: C.textSub }}>
          Menu Utama
        </p>
        <ul className="flex flex-col gap-1" role="list">
          {NAV_ITEMS.map(({ to, label, Icon: NavIcon, end }) => (
            <li key={to} role="listitem">
              <NavLink to={to} end={end} onClick={onClose}
                className={({ isActive }) => [
                  'flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150',
                  isActive ? 'text-white' : 'hover:bg-white/5',
                ].join(' ')}
                style={({ isActive }) => isActive
                  ? { background: 'linear-gradient(135deg, #3a9bd5 0%, #2bbda4 100%)', color: '#fff', boxShadow: '0 2px 12px #3a9bd430' }
                  : { color: C.textMuted }}
              >
                {({ isActive }) => (
                  <>
                    <span style={isActive ? { color: '#fff' } : {}}><NavIcon /></span>
                    {label}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* ── User + Logout ── */}
      <div className="px-4 py-4" style={{ borderTop: `1px solid ${C.border}` }}>
        <div className="flex items-center gap-3 mb-3 p-3 rounded-xl" style={{ background: C.bgLight }}>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold shrink-0"
            style={{ background: 'linear-gradient(135deg, #3a9bd5, #2bbda4)' }}>
            {user?.name?.charAt(0) ?? 'A'}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-white truncate">{user?.name}</p>
            <p className="text-[0.65rem] truncate" style={{ color: C.textMuted }}>{user?.email}</p>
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

/* ── AdminTopBar ─────────────────────────────────────────── */
function AdminTopBar({ onMenuClick }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <header className="flex items-center justify-between px-6 py-4 shrink-0"
      style={{ background: '#ffffff', borderBottom: '1px solid #e5e9ef', height: 64 }}>
      <div className="flex items-center gap-3">
        <button className="lg:hidden p-2 rounded-lg text-[#6b7a8d] hover:bg-gray-100 transition-colors"
          onClick={onMenuClick} aria-label="Buka menu navigasi">
          <IconMenu />
        </button>
        {/* Page breadcrumb area */}
        <div className="hidden lg:flex items-center gap-2">
          <span className="text-xs font-bold px-2.5 py-1 rounded-full"
            style={{ background: 'linear-gradient(135deg,#3a9bd520,#2bbda420)', color: '#2bbda4', border: '1px solid #2bbda430' }}>
            Finance Admin
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="relative p-2 rounded-lg text-[#6b7a8d] hover:bg-gray-100 transition-colors" aria-label="Notifikasi">
          <IconBell />
          {/* Notification dot */}
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
            style={{ background: 'linear-gradient(135deg, #3a9bd5 0%, #2bbda4 100%)' }} aria-hidden="true">
            {user?.name?.charAt(0) ?? 'A'}
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-[#1a2535] leading-tight">{user?.name}</p>
            <p className="text-[0.65rem] text-[#8ba0b8]">{user?.org}</p>
          </div>
        </div>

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

/* ── AdminDashboardLayout ─────────────────────────────────── */
export default function AdminDashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#f0f4f8' }}>
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {sidebarOpen && (
        <div className="fixed inset-0 z-20 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)} aria-hidden="true" />
      )}

      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <AdminTopBar onMenuClick={() => setSidebarOpen(true)} />
        <main id="admin-content" role="main" className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
