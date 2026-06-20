import { createContext, useContext, useState, useCallback } from 'react'

/**
 * AuthContext
 * Provides authentication state and helpers for the entire app.
 *
 * Roles:
 *   'partner' — Mitra Yayasan (default partner view)
 *   'admin'   — Finance Admin Niatbaik
 *
 * NOTE: In a real app, replace mock logic with actual API calls and
 * persist the session token in httpOnly cookies or localStorage.
 */

/* ── Mock credentials ─────────────────────────────────────── */
const MOCK_USERS = [
  {
    id: 1,
    email: 'partner@yayasan.org',
    password: 'partner123',
    role: 'partner',
    name: 'Mitra Yayasan',
    org: 'Sahabat Qurthuba',
  },
  {
    id: 2,
    email: 'admin@niatbaik.id',
    password: 'admin2025',
    role: 'admin',
    name: 'Admin Keuangan',
    org: 'Niatbaik.id',
  },
]

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = sessionStorage.getItem('nb_user')
      return saved ? JSON.parse(saved) : null
    } catch {
      return null
    }
  })

  /**
   * login({ email, password })
   * Returns { success: true, role } or { success: false, message }
   */
  const login = useCallback(async ({ email, password }) => {
    // Simulate network latency
    await new Promise((r) => setTimeout(r, 1400))

    const found = MOCK_USERS.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    )

    if (!found) {
      return { success: false, message: 'Email atau kata sandi tidak sesuai. Periksa kembali dan coba lagi.' }
    }

    const session = {
      id: found.id,
      email: found.email,
      role: found.role,
      name: found.name,
      org: found.org,
    }

    sessionStorage.setItem('nb_user', JSON.stringify(session))
    setUser(session)
    return { success: true, role: found.role }
  }, [])

  const logout = useCallback(() => {
    sessionStorage.removeItem('nb_user')
    setUser(null)
  }, [])

  const isAdmin   = user?.role === 'admin'
  const isPartner = user?.role === 'partner'

  return (
    <AuthContext.Provider value={{ user, login, logout, isAdmin, isPartner }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
