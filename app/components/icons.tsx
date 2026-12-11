// One stroke icon set, 24px grid, 2px stroke.
type P = { size?: number; strokeWidth?: number }

function Icon({ size = 22, strokeWidth = 2, children }: P & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {children}
    </svg>
  )
}

export const BackIcon = (p: P) => (
  <Icon {...p}>
    <path d="M15 5l-7 7 7 7" />
  </Icon>
)
export const FlagIcon = (p: P) => (
  <Icon size={20} {...p}>
    <path d="M5 21V4h11l-1.5 4L16 12H5" />
  </Icon>
)
export const SendIcon = (p: P) => (
  <Icon strokeWidth={2.4} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Icon>
)
export const MicIcon = (p: P) => (
  <Icon size={24} {...p}>
    <rect x="9" y="3" width="6" height="11" rx="3" />
    <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
  </Icon>
)
export const MicOffIcon = (p: P) => (
  <Icon size={24} {...p}>
    <path d="M9 9V6a3 3 0 0 1 6 0v5M15 14a3 3 0 0 1-6-1M5 11a7 7 0 0 0 11.5 5.4M19 11a7 7 0 0 1-.6 2.8M12 18v3M3 3l18 18" />
  </Icon>
)
export const CameraIcon = (p: P) => (
  <Icon size={24} {...p}>
    <rect x="2" y="6" width="14" height="12" rx="3" />
    <path d="M16 10l6-3v10l-6-3" />
  </Icon>
)
export const CameraOffIcon = (p: P) => (
  <Icon size={24} {...p}>
    <path d="M16 16v-1M10 6h3a3 3 0 0 1 3 3v1l6-3v10M5 6a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h8M3 3l18 18" />
  </Icon>
)
export const FlipIcon = (p: P) => (
  <Icon size={24} {...p}>
    <path d="M4 8V5h3M20 16v3h-3M4 5a9 9 0 0 1 15 4M20 19a9 9 0 0 1-15-4" />
  </Icon>
)
export const CloseIcon = (p: P) => (
  <Icon size={24} {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Icon>
)
