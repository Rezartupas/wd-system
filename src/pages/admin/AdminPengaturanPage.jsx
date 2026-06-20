import { useState } from 'react'

/* ── Admin Settings Page ─────────────────────────────────────── */

function SettingRow({ label, desc, children }) {
  return (
    <div className="flex items-start justify-between gap-4 py-4" style={{ borderBottom: '1px solid #f0f2f5' }}>
      <div className="flex-1">
        <p className="text-sm font-semibold text-[#1a2535]">{label}</p>
        {desc && <p className="text-xs text-[#8ba0b8] mt-0.5">{desc}</p>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  )
}

function Toggle({ checked, onChange }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="relative w-11 h-6 rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2"
      style={{ background: checked ? 'linear-gradient(135deg,#3a9bd5,#2bbda4)' : '#d1d9e0' }}
    >
      <span className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200"
        style={{ transform: checked ? 'translateX(20px)' : 'translateX(2px)' }} />
    </button>
  )
}

export default function AdminPengaturanPage() {
  const [settings, setSettings] = useState({
    emailNotif:      true,
    autoApprove:     false,
    twoFactor:       true,
    sessionTimeout:  true,
    maintenanceMode: false,
    devLogs:         false,
  })

  const [saved, setSaved] = useState(false)

  const toggle = (key) => setSettings((s) => ({ ...s, [key]: !s[key] }))

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <section aria-labelledby="settings-heading" className="max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 id="settings-heading" className="text-xl font-extrabold text-[#1a2535]">Pengaturan</h1>
        <p className="text-sm text-[#8ba0b8] mt-0.5">Konfigurasi sistem dan preferensi admin</p>
      </div>

      {/* ── Notifikasi ── */}
      <div className="rounded-2xl p-5 bg-white mb-4" style={{ border: '1px solid #e5e9ef', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
        <h2 className="text-sm font-bold text-[#1a2535] mb-1">Notifikasi</h2>
        <SettingRow label="Email Notifikasi" desc="Terima email untuk setiap pengajuan pencairan baru">
          <Toggle checked={settings.emailNotif} onChange={() => toggle('emailNotif')} />
        </SettingRow>
        <SettingRow label="Auto-Approve Pencairan" desc="Setujui otomatis pengajuan di bawah Rp 1.000.000">
          <Toggle checked={settings.autoApprove} onChange={() => toggle('autoApprove')} />
        </SettingRow>
      </div>

      {/* ── Keamanan ── */}
      <div className="rounded-2xl p-5 bg-white mb-4" style={{ border: '1px solid #e5e9ef', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
        <h2 className="text-sm font-bold text-[#1a2535] mb-1">Keamanan</h2>
        <SettingRow label="Autentikasi Dua Faktor" desc="Wajibkan 2FA untuk seluruh akun admin">
          <Toggle checked={settings.twoFactor} onChange={() => toggle('twoFactor')} />
        </SettingRow>
        <SettingRow label="Batas Waktu Sesi" desc="Logout otomatis setelah 30 menit tidak aktif">
          <Toggle checked={settings.sessionTimeout} onChange={() => toggle('sessionTimeout')} />
        </SettingRow>
      </div>

      {/* ── Sistem ── */}
      <div className="rounded-2xl p-5 bg-white mb-6" style={{ border: '1px solid #e5e9ef', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
        <h2 className="text-sm font-bold text-[#1a2535] mb-1">Sistem</h2>
        <SettingRow label="Mode Pemeliharaan" desc="Nonaktifkan akses mitra sementara (maintenance)">
          <Toggle checked={settings.maintenanceMode} onChange={() => toggle('maintenanceMode')} />
        </SettingRow>
        <SettingRow label="Log Pengembang" desc="Tampilkan log debug di konsol browser">
          <Toggle checked={settings.devLogs} onChange={() => toggle('devLogs')} />
        </SettingRow>
      </div>

      {/* ── Operasional ── */}
      <div className="rounded-2xl p-5 bg-white mb-6" style={{ border: '1px solid #e5e9ef', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
        <h2 className="text-sm font-bold text-[#1a2535] mb-3">Jam Operasional Pencairan</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { label: 'Hari Kerja',   value: 'Senin – Jumat' },
            { label: 'Jam Mulai',    value: '08:00 WIB' },
            { label: 'Jam Selesai',  value: '17:00 WIB' },
            { label: 'SLA Proses',   value: '2 × 24 jam' },
          ].map((item) => (
            <div key={item.label} className="p-3 rounded-xl" style={{ background: '#f8fafc', border: '1px solid #e5e9ef' }}>
              <p className="text-xs text-[#8ba0b8] mb-1">{item.label}</p>
              <p className="text-sm font-bold text-[#1a2535]">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Save ── */}
      <div className="flex items-center gap-3">
        <button onClick={handleSave}
          className="flex-1 py-3 rounded-xl text-sm font-bold text-white transition-all hover:-translate-y-0.5"
          style={{ background: 'linear-gradient(135deg,#3a9bd5,#2bbda4)', boxShadow: '0 2px 12px #3a9bd440', maxWidth: 200 }}>
          Simpan Pengaturan
        </button>
        {saved && (
          <span className="text-sm font-semibold text-[#27a060] flex items-center gap-1.5">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
            Pengaturan tersimpan!
          </span>
        )}
      </div>
    </section>
  )
}
