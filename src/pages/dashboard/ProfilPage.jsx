import { useState } from 'react'

/* ── Icons ─────────────────────────────────────────────────── */
function IconEdit() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
    </svg>
  )
}

function IconLock() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  )
}

/* ── Main Page ─────────────────────────────────────────────────── */
/**
 * ProfilPage
 * Menampilkan informasi profil akun mitra yayasan.
 */
export default function ProfilPage() {
  // In a real app, this would come from a user context/API
  const profilData = {
    namaYayasan: 'Sahabat Qurthuba',
    role: 'User',
    email: 'islamicqurthuba@gmail.com',
    noHp: '08567880335',
    pic: 'Mohammad Reza Saputra',
    rekening: 'Mandiri 1310022256111',
    atasNama: 'Yayasan Islamic Qurthuba'
  }

  const [isEditing, setIsEditing] = useState(false)

  return (
    <section aria-labelledby="profil-heading" className="max-w-4xl mx-auto">
      <h1 id="profil-heading" className="text-xl font-bold text-[#1a2535] mb-6">
        Profil
      </h1>

      {/* ── Profil Card ── */}
      <div
        className="rounded-2xl overflow-hidden relative"
        style={{
          background: '#ffffff',
          border: '1px solid #e5e9ef',
          boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
        }}
      >
        <div className="p-6">
          {/* Header Profil */}
          <div className="flex items-start justify-between mb-8 pb-6" style={{ borderBottom: '1px dashed #e5e9ef' }}>
            <div className="flex items-center gap-4">
              {/* Avatar placeholder / Logo */}
              <div
                className="w-16 h-16 rounded-xl flex items-center justify-center shrink-0 border border-[#e5e9ef] bg-white shadow-sm"
              >
                <img
                  src="/assets/logo.png"
                  alt="Logo"
                  className="w-10 h-10 object-contain opacity-80"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement.innerHTML = '<span class="text-xl font-bold text-[#2bbda4]">SQ</span>';
                  }}
                />
              </div>

              <div>
                <h2 className="text-lg font-bold text-[#1a2535]">
                  {profilData.namaYayasan}
                </h2>
                <p className="text-xs font-semibold text-[#8ba0b8] uppercase tracking-wider">
                  {profilData.role}
                </p>
              </div>
            </div>

            {/* Aksi */}
            <div className="flex items-center gap-2">
              <button
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-150"
                style={{ color: '#2bbda4', background: '#e8f8f0' }}
                onClick={() => setIsEditing(!isEditing)}
              >
                <IconEdit />
                {isEditing ? 'Batal' : 'Edit'}
              </button>
              <button
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-150"
                style={{ color: '#3a9bd5', background: '#e8f2fb' }}
              >
                <IconLock />
                Password
              </button>
            </div>
          </div>

          {/* Detail Informasi */}
          <div className="grid grid-cols-1 md:grid-cols-[150px_1fr] gap-x-4 gap-y-6 text-sm">
            <div className="text-[#8ba0b8] font-medium">E-Mail</div>
            <div className="text-[#1a2535] font-semibold">{profilData.email}</div>

            <div className="text-[#8ba0b8] font-medium">Nomor HP</div>
            <div className="text-[#1a2535] font-semibold">{profilData.noHp}</div>

            <div className="text-[#8ba0b8] font-medium">PIC</div>
            <div className="text-[#1a2535] font-semibold">{profilData.pic}</div>

            <div className="text-[#8ba0b8] font-medium">Rekening</div>
            <div className="text-[#1a2535] font-semibold">{profilData.rekening}</div>

            <div className="text-[#8ba0b8] font-medium">Atas Nama</div>
            <div className="text-[#1a2535] font-semibold">{profilData.atasNama}</div>
          </div>
        </div>
      </div>
    </section>
  )
}
