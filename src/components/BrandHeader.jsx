/**
 * BrandHeader
 * Logo, brand name (gradient text), and tagline at the top of the login card.
 */
export default function BrandHeader() {
  return (
    <header className="flex flex-col items-center gap-3.5 mb-2 text-center">
      {/* Logo with hover glow ring */}
      <div
        className="relative inline-flex items-center justify-center logo-glow"
        title="niatbaik.id"
        style={{ animation: 'logoBounce 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both' }}
      >
        <img
          src="/assets/logo.png"
          alt="Logo niatbaik.id"
          className="relative object-contain transition-transform duration-300 hover:scale-105 hover:-translate-y-0.5"
          style={{
            width: 72, height: 72,
            filter: 'drop-shadow(0 4px 16px #2bbda440)',
          }}
          width={72}
          height={72}
          loading="eager"
          draggable={false}
        />
      </div>

      {/* Brand name — gradient text */}
      <h1
        className="text-2xl font-extrabold tracking-tight gradient-text"
        style={{ animation: 'fadeUp 0.5s ease 0.2s both' }}
      >
        niatbaik.id
      </h1>

      {/* Tagline */}
      <p
        className="text-xs font-medium text-text-muted uppercase tracking-widest -mt-2"
        style={{ animation: 'fadeUp 0.5s ease 0.3s both' }}
      >
        Sistem Pencairan Dana Mitra Yayasan
      </p>
    </header>
  )
}
