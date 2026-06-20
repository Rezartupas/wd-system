/**
 * BackgroundCanvas
 * Decorative animated background — fixed position, behind all content.
 * aria-hidden so screen readers skip it entirely.
 */
export default function BackgroundCanvas() {
  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-mesh"
      aria-hidden="true"
    >
      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff04 1px, transparent 1px), linear-gradient(to bottom, #ffffff04 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Floating glow orbs */}
      <div
        className="absolute rounded-full opacity-25"
        style={{
          width: 420, height: 420,
          top: -120, left: -100,
          filter: 'blur(60px)',
          background: 'radial-gradient(circle, #52c277, transparent 70%)',
          animation: 'floatOrb 8s ease-in-out infinite alternate',
        }}
      />
      <div
        className="absolute rounded-full opacity-25"
        style={{
          width: 350, height: 350,
          bottom: -80, right: -80,
          filter: 'blur(60px)',
          background: 'radial-gradient(circle, #3a9bd5, transparent 70%)',
          animation: 'floatOrb 10s ease-in-out infinite alternate',
          animationDelay: '-3s',
        }}
      />
      <div
        className="absolute rounded-full opacity-15"
        style={{
          width: 240, height: 240,
          top: '40%', left: '60%',
          filter: 'blur(60px)',
          background: 'radial-gradient(circle, #2bbda4, transparent 70%)',
          animation: 'floatOrb 13s ease-in-out infinite alternate',
          animationDelay: '-5s',
        }}
      />
    </div>
  )
}
