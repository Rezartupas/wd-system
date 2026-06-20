import { Link, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { useAuth } from '../context/AuthContext.jsx'

/**
 * NotFoundPage
 * Shown for any route that doesn't match a defined route.
 * Redirects authenticated users to their correct home after 5 seconds.
 */
export default function NotFoundPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const home = user?.role === 'admin' ? '/admin' : user ? '/dashboard' : '/'

  useEffect(() => {
    const t = setTimeout(() => navigate(home), 5000)
    return () => clearTimeout(t)
  }, [home, navigate])

  return (
    <main
      role="main"
      className="flex min-h-screen w-full flex-col items-center justify-center gap-6 bg-bg-page px-4 text-center"
    >
      {/* 404 number */}
      <p
        className="text-8xl font-extrabold tracking-tight gradient-text select-none"
        aria-hidden="true"
      >
        404
      </p>

      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold text-text-primary">
          Halaman Tidak Ditemukan
        </h1>
        <p className="text-sm text-text-muted max-w-sm">
          Halaman yang Anda cari tidak ada atau sudah dipindahkan.
          {user && ' Anda akan diarahkan otomatis dalam 5 detik.'}
        </p>
      </div>

      <Link
        to={home}
        className="gradient-brand px-6 py-3 rounded-[14px] text-sm font-bold text-white transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_6px_24px_#2bbda445]"
      >
        {user ? 'Kembali ke Dashboard' : 'Kembali ke Halaman Login'}
      </Link>
    </main>
  )
}
