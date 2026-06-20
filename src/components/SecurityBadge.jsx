/**
 * SecurityBadge
 * Small SSL/TLS assurance text shown below the submit button.
 */
export default function SecurityBadge() {
  return (
    <p
      className="flex items-center justify-center gap-1.5 mt-5 text-[0.72rem] text-text-muted"
      aria-label="Koneksi aman dan terenkripsi SSL/TLS"
      style={{ animation: 'fadeUp 0.5s ease 0.7s both' }}
    >
      <svg
        className="w-3.5 h-3.5 shrink-0 text-brand-teal opacity-80"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
      Koneksi aman &amp; terenkripsi (SSL/TLS)
    </p>
  )
}
