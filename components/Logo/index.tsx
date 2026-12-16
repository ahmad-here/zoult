/** The Zoult Z: three slanted bars. Shared by the logo and the hero graphic. */
export const Z_BARS = {
  top: 'M17 9H112L100 31H17Z',
  middle: 'M67 37H111L61 92H17Z',
  bottom: 'M28 98H111V120H16Z',
} as const

/** Brand neon green, with a literal fallback so the mark never renders black. */
export const NEON = 'var(--color-neon, #B4E300)'

export function ZMark({ className = '', title, color = NEON }: { className?: string; title?: string; color?: string }) {
  return (
    <svg viewBox="0 0 128 128" className={className} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <path d={Z_BARS.top} fill={color} />
      <path d={Z_BARS.middle} fill={color} />
      <path d={Z_BARS.bottom} fill={color} />
    </svg>
  )
}

/** Neon Z + wordmark. The site header and footer are black, so the default tone is dark. */
export default function Logo({ tone = 'dark' }: { tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark'
  return (
    <span className="inline-flex items-center gap-2.5">
      {dark ? (
        <ZMark className="w-8 h-8" />
      ) : (
        <span className="grid place-items-center w-9 h-9 rounded-lg bg-ink">
          <ZMark className="w-6 h-6" />
        </span>
      )}
      <span className="leading-none">
        <span className={`block text-[1.2rem] font-semibold tracking-[-0.04em] ${dark ? 'text-paper' : 'text-ink'}`}>
          Zoult
        </span>
        <span className={`block text-[0.7rem] font-medium tracking-[0.01em] mt-[3px] ${dark ? 'text-fog' : 'text-mist'}`}>Developers</span>
      </span>
    </span>
  )
}
