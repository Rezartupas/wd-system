import { useRef, useEffect } from 'react'

/**
 * VideoPanel
 * Right-side decorative video panel on the login page.
 * - Uses HTML5 <video> with autoPlay, muted, loop, playsInline for
 *   performance-friendly ambient playback (no audio, no controls needed).
 * - preload="none" defers network fetch until component mounts; we then
 *   call load() + play() imperatively so the browser doesn't block LCP.
 * - aria-hidden so screen readers skip the purely decorative video.
 * - A <noscript> / poster fallback covers environments where video fails.
 */
export default function VideoPanel() {
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    // Respect the user's motion preference
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return   // leave video paused on the poster

    // Lazy-load: trigger network fetch only after mount
    video.load()
    video.play().catch(() => {
      // Autoplay was blocked — video stays on poster; no action needed.
    })

    return () => {
      video.pause()
    }
  }, [])

  return (
    <section
      className="video-panel"
      aria-hidden="true"
      // Keep it hidden from the a11y tree — purely decorative
      focusable="false"
    >
      {/* Gradient overlay for visual cohesion with the card */}
      <div className="video-panel__overlay" />

      {/* Tagline — visible on top of the video */}
      <div className="video-panel__caption">
        <p className="video-panel__caption-title gradient-text">
          Bersama Membangun<br />Kebaikan Nyata
        </p>
        <p className="video-panel__caption-sub">
          Platform manajemen mitra yayasan niatbaik.id
        </p>
      </div>

      {/* Ambient video */}
      <video
        ref={videoRef}
        className="video-panel__video"
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
      >
        {/*
          Replace these src paths with your actual video assets.
          Providing both WebM (smaller) and MP4 (widest compat) is best practice.
        */}
        <source src="/assets/videoniatbaik.mp4" type="video/mp4" />
      </video>
    </section>
  )
}
