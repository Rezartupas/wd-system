import { Navigate } from 'react-router-dom'
import BackgroundCanvas from '../components/BackgroundCanvas.jsx'
import LoginCard from '../components/LoginCard.jsx'
import VideoPanel from '../components/VideoPanel.jsx'
import { useAuth } from '../context/AuthContext.jsx'

/**
 * LoginPage
 * Full-page login view with a dual-container layout:
 * - Left: login form card (visible on all screen sizes)
 * - Right: ambient video panel (hidden on mobile, visible on lg+)
 */
export default function LoginPage() {
  const { user } = useAuth()

  // Redirect already-authenticated users to their home
  if (user) {
    return <Navigate to={user.role === 'admin' ? '/admin' : '/dashboard'} replace />
  }
  return (
    <>
      {/* Decorative animated background */}
      <BackgroundCanvas />

      {/*
        Outer wrapper — full viewport, flex row.
        On mobile/tablet (<lg) the video panel is hidden so the login
        form takes the full width, centred as before.
        On lg+ both panels share the screen side-by-side.
      */}
      <main
        id="main-content"
        role="main"
        className="relative z-10 flex min-h-screen w-full"
      >
        {/* ── LEFT: Login panel ── */}
        <div className="login-panel">
          <div className="login-panel__inner">

            {/* Login card */}
            <LoginCard />

            {/* Support link */}
            <p
              className="text-[0.78rem] text-text-muted text-center"
              style={{ animation: 'fadeUp 0.5s ease 0.8s both' }}
            >
              Butuh bantuan?{' '}
              <a
                href="mailto:support@niatbaik.id"
                id="support-link"
                className="font-medium text-text-link hover:text-brand-blue transition-colors duration-150 underline-offset-2 hover:underline"
              >
                Hubungi Tim Support niatbaik.id
              </a>
            </p>

          </div>
        </div>

        {/* ── RIGHT: Video panel (hidden on small screens) ── */}
        <VideoPanel />

      </main>
    </>
  )
}
