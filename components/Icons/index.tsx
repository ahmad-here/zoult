/** Line icons, 24px grid, drawn with currentColor so they take the text colour around them. */
type P = { className?: string }

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

const SERVICE_PATHS: Record<string, React.ReactNode> = {
  'web-applications': (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
      <path d="M3 9h18M6.5 6.8h.01M9 6.8h.01" />
    </>
  ),
  'mobile-apps': (
    <>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.8" />
      <path d="M10.5 18.5h3" />
    </>
  ),
  'custom-software': <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM4 7.5l8 4.5 8-4.5M12 12v9" />,
  'ui-ux-design': (
    <>
      <path d="M4 20l3.6-.9L18.8 7.9a2 2 0 00-2.8-2.8L4.9 16.4 4 20z" />
      <path d="M14.5 6.5l3 3" />
    </>
  ),
  'cloud-devops': <path d="M7 18.5a4.5 4.5 0 01-.7-8.95 6 6 0 0111.6 1A3.75 3.75 0 0117.5 18.5H7z" />,
  'ai-automation': (
    <>
      <path d="M11 3.5l1.7 4.8 4.8 1.7-4.8 1.7L11 16.5l-1.7-4.8L4.5 10l4.8-1.7L11 3.5z" />
      <path d="M18 14.5l.8 2.2 2.2.8-2.2.8L18 20.5l-.8-2.2-2.2-.8 2.2-.8.8-2.2z" />
    </>
  ),
  maintenance: (
    <>
      <path d="M12 3l7 3v5.2c0 4.3-2.9 8.1-7 9.8-4.1-1.7-7-5.5-7-9.8V6l7-3z" />
      <path d="M9 12l2.2 2.2L15.5 10" />
    </>
  ),
}

export function ServiceIcon({ id, className = 'w-5 h-5' }: P & { id: string }) {
  return (
    <svg {...base} className={className}>
      {SERVICE_PATHS[id] ?? <path d="M12 5v14M5 12h14" />}
    </svg>
  )
}

export function ArrowRight({ className = 'w-4 h-4' }: P) {
  return (
    <svg {...base} strokeWidth={1.9} className={className}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function ArrowUpRight({ className = 'w-4 h-4' }: P) {
  return (
    <svg {...base} strokeWidth={1.9} className={className}>
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  )
}

export function Check({ className = 'w-4 h-4' }: P) {
  return (
    <svg {...base} strokeWidth={2.2} className={className}>
      <path d="M5 12.5l4.2 4.2L19 7" />
    </svg>
  )
}

export function Mail({ className = 'w-5 h-5' }: P) {
  return (
    <svg {...base} className={className}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M3.5 6.5l8.5 6.5 8.5-6.5" />
    </svg>
  )
}

export function Clock({ className = 'w-5 h-5' }: P) {
  return (
    <svg {...base} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  )
}

export function Globe({ className = 'w-5 h-5' }: P) {
  return (
    <svg {...base} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
    </svg>
  )
}

export function Lock({ className = 'w-4 h-4' }: P) {
  return (
    <svg {...base} className={className}>
      <rect x="5" y="10.5" width="14" height="10" rx="2.2" />
      <path d="M8 10.5V8a4 4 0 018 0v2.5" />
    </svg>
  )
}

export function Plus({ className = 'w-4 h-4' }: P) {
  return (
    <svg {...base} strokeWidth={1.9} className={className}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}

export function Alert({ className = 'w-4 h-4' }: P) {
  return (
    <svg {...base} strokeWidth={2} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5v5.5M12 16.5v.01" />
    </svg>
  )
}
