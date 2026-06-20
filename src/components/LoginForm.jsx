import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AlertBanner from './AlertBanner.jsx'
import SecurityBadge from './SecurityBadge.jsx'
import { useAuth } from '../context/AuthContext.jsx'

/* ── Helpers ─────────────────────────────────────────────── */
const isValidEmail = (value) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())

/* ── Icon components (inline SVG for zero deps) ─────────── */
function IconMail({ className }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  )
}

function IconLock({ className }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  )
}

function IconEye({ className }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

function IconEyeOff({ className }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  )
}

function IconLogin({ className }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
      <polyline points="10 17 15 12 10 7" />
      <line x1="15" y1="12" x2="3" y2="12" />
    </svg>
  )
}

/* ── Field component ─────────────────────────────────────── */
function FormField({ id, label, Icon, error, delay, children }) {
  return (
    <div
      className="flex flex-col gap-1.5"
      style={{ animation: `fadeUp 0.5s ease ${delay} both` }}
    >
      <label
        htmlFor={id}
        className="flex items-center gap-1.5 text-[0.78rem] font-semibold text-text-secondary tracking-wide cursor-pointer"
      >
        <Icon className="w-3.5 h-3.5 shrink-0 opacity-70" />
        {label}
      </label>

      {children}

      {error && (
        <span
          className="text-[0.75rem] text-error"
          role="alert"
          aria-live="polite"
        >
          {error}
        </span>
      )}
    </div>
  )
}

/* ── Main component ──────────────────────────────────────── */
/**
 * LoginForm
 * Complete login form with field validation, password toggle,
 * loading state, and error alert. All auth logic lives here.
 */
export default function LoginForm() {
  const { login } = useAuth()
  const navigate   = useNavigate()

  const [email,       setEmail]       = useState('')
  const [password,    setPassword]    = useState('')
  const [showPass,    setShowPass]    = useState(false)
  const [rememberMe,  setRememberMe]  = useState(false)
  const [isLoading,   setIsLoading]   = useState(false)
  const [alertMsg,    setAlertMsg]    = useState('')
  const [alertVisible, setAlertVisible] = useState(false)
  const [errors,      setErrors]      = useState({ email: '', password: '' })

  /* ── Validation ── */
  const validate = () => {
    const next = { email: '', password: '' }
    let valid = true

    if (!email.trim()) {
      next.email = 'Email wajib diisi.'; valid = false
    } else if (!isValidEmail(email)) {
      next.email = 'Format email tidak valid.'; valid = false
    }

    if (!password) {
      next.password = 'Kata sandi wajib diisi.'; valid = false
    } else if (password.length < 8) {
      next.password = 'Kata sandi minimal 8 karakter.'; valid = false
    }

    setErrors(next)
    return valid
  }

  /* ── Submit ── */
  const handleSubmit = async (e) => {
    e.preventDefault()
    setAlertVisible(false)

    if (!validate()) return

    setIsLoading(true)

    try {
      const result = await login({ email, password })

      if (!result.success) {
        setIsLoading(false)
        setAlertMsg(result.message)
        setAlertVisible(true)
        return
      }

      // Role-based redirect
      if (result.role === 'admin') {
        navigate('/admin')
      } else {
        navigate('/dashboard')
      }
    } catch {
      setIsLoading(false)
      setAlertMsg('Terjadi kesalahan pada server. Silakan coba beberapa saat lagi.')
      setAlertVisible(true)
    }
  }

  /* ── Input shared styles ── */
  const inputBase = [
    'w-full py-3 pr-4 pl-[42px]',
    'font-[inherit] text-sm text-text-primary',
    'bg-bg-input border border-bg-card-border rounded-[14px]',
    'outline-none',
    'transition-all duration-150',
    'placeholder:text-text-muted',
    'focus:bg-bg-input-focus focus:border-brand-teal',
    'focus:shadow-[0_0_0_3px_#2bbda420,0_0_0_1px_#2bbda430]',
  ].join(' ')

  return (
    <form
      id="login-form"
      className="flex flex-col gap-4"
      method="post"
      noValidate
      autoComplete="on"
      aria-label="Formulir login mitra yayasan"
      onSubmit={handleSubmit}
    >
      {/* ── Global error alert ── */}
      <AlertBanner message={alertMsg} visible={alertVisible} />

      {/* ── Email field ── */}
      <FormField
        id="email-input"
        label="Alamat Email"
        Icon={IconMail}
        error={errors.email}
        delay="0.4s"
      >
        <div className="relative flex items-center">
          <span className="absolute left-3.5 flex items-center pointer-events-none text-text-muted focus-within:text-brand-teal transition-colors duration-150">
            <IconMail className="w-4 h-4" />
          </span>
          <input
            type="email"
            id="email-input"
            name="email"
            className={inputBase}
            placeholder="partner@yayasan.org"
            autoComplete="username email"
            inputMode="email"
            required
            aria-required="true"
            aria-describedby="email-hint"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setErrors(p => ({ ...p, email: '' })); setAlertVisible(false) }}
            onBlur={() => {
              if (email && !isValidEmail(email))
                setErrors(p => ({ ...p, email: 'Format email tidak valid.' }))
            }}
            // eslint-disable-next-line jsx-a11y/no-autofocus
            autoFocus
          />
        </div>
      </FormField>

      {/* ── Password field ── */}
      <FormField
        id="password-input"
        label="Kata Sandi"
        Icon={IconLock}
        error={errors.password}
        delay="0.48s"
      >
        <div className="relative flex items-center">
          <span className="absolute left-3.5 flex items-center pointer-events-none text-text-muted transition-colors duration-150">
            <IconLock className="w-4 h-4" />
          </span>
          <input
            type={showPass ? 'text' : 'password'}
            id="password-input"
            name="password"
            className={`${inputBase} pr-11`}
            placeholder="Masukkan kata sandi"
            autoComplete="current-password"
            required
            aria-required="true"
            aria-describedby="password-hint"
            minLength={8}
            value={password}
            onChange={(e) => { setPassword(e.target.value); setErrors(p => ({ ...p, password: '' })); setAlertVisible(false) }}
          />
          {/* Toggle visibility */}
          <button
            type="button"
            className="absolute right-3 flex items-center justify-center p-1.5 rounded-md text-text-muted hover:text-text-secondary hover:bg-white/5 transition-colors duration-150"
            aria-label={showPass ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
            aria-controls="password-input"
            aria-pressed={showPass}
            onClick={() => setShowPass((v) => !v)}
          >
            {showPass ? <IconEyeOff className="w-4 h-4" /> : <IconEye className="w-4 h-4" />}
          </button>
        </div>
      </FormField>

      {/* ── Remember me + Forgot password ── */}
      <div
        className="flex items-center justify-between flex-wrap gap-2"
        style={{ animation: 'fadeUp 0.5s ease 0.55s both' }}
      >
        <label className="flex items-center gap-2 cursor-pointer text-[0.8rem] text-text-secondary select-none">
          <input
            type="checkbox"
            id="remember-me-checkbox"
            name="remember"
            className="w-4 h-4 rounded border border-bg-card-border bg-bg-input cursor-pointer relative transition-all duration-150 checked:gradient-brand checked:border-transparent"
            autoComplete="off"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            style={rememberMe ? {
              background: 'linear-gradient(135deg, #52c277 0%, #2bbda4 50%, #3a9bd5 100%)',
              borderColor: 'transparent',
            } : {}}
          />
          Ingat saya
        </label>

        <button
          type="button"
          className="text-[0.8rem] font-semibold text-text-link underline decoration-transparent hover:text-brand-blue hover:decoration-current transition-all duration-150"
          onClick={() => alert('Silakan hubungi admin sistem untuk mereset kata sandi Anda:\nsupport@niatbaik.id')}
        >
          Lupa kata sandi?
        </button>
      </div>

      {/* ── Submit button ── */}
      <button
        type="submit"
        id="submit-btn"
        disabled={isLoading}
        className="relative w-full py-3.5 px-6 gradient-brand rounded-[14px] text-white text-sm font-bold tracking-wide overflow-hidden transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_6px_24px_#2bbda445] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-brand-teal focus-visible:outline-offset-2 disabled:opacity-80 disabled:cursor-not-allowed"
        aria-label="Masuk ke sistem pencairan dana niatbaik.id"
        aria-busy={isLoading}
        style={{ animation: 'fadeUp 0.5s ease 0.6s both' }}
      >
        {/* Shine overlay */}
        <span className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-150 rounded-[14px]" />

        {/* Content */}
        <span className={`flex items-center justify-center gap-2 ${isLoading ? 'opacity-0' : ''}`}>
          <IconLogin className="w-4 h-4" />
          Masuk ke Sistem WD
        </span>

        {/* Spinner */}
        {isLoading && (
          <span className="absolute inset-0 flex items-center justify-center">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="9" stroke="rgba(255,255,255,0.25)" strokeWidth="2.5" />
              <circle
                cx="12" cy="12" r="9"
                stroke="white" strokeWidth="2.5"
                strokeDasharray="56.5" strokeDashoffset="36"
                strokeLinecap="round"
                transform="rotate(-90 12 12)"
                className="spinner-circle"
              />
            </svg>
          </span>
        )}
      </button>

      {/* ── Security badge ── */}
      <SecurityBadge />
    </form>
  )
}
