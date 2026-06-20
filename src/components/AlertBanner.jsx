/**
 * AlertBanner
 * Global error banner shown when login fails.
 *
 * @param {string}  message  - Error message text to display
 * @param {boolean} visible  - Whether the banner is shown
 */
export default function AlertBanner({ message, visible }) {
  if (!visible) return null

  return (
    <div
      className="flex items-start gap-2.5 px-3.5 py-3 mb-1 rounded-lg text-xs text-error border"
      style={{
        background: '#7f1d1d2a',
        borderColor: '#f871712a',
        animation: 'shake 0.4s cubic-bezier(0.36, 0.07, 0.19, 0.97) both',
      }}
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
    >
      {/* Exclamation-circle icon */}
      <svg
        className="w-4 h-4 shrink-0 mt-px"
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
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8"  x2="12"   y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>

      <span>{message}</span>
    </div>
  )
}
