import { NEON, Z_BARS } from '../Logo'

/**
 * The Zoult Z drawn as the three layers of the software we build.
 * Each bar slides in once on load (skipped under reduced motion), then its label appears.
 * Label positions are percentages of the container: the Z fills the left 60%, and its
 * aspect ratio is 5:3, so the Z is square and labels sit on the right 40%.
 */
const layers = [
  { d: Z_BARS.top, name: 'Interface', text: 'Web and mobile apps, UI/UX design', y: 15, from: 48 },
  { d: Z_BARS.middle, name: 'Application', text: 'APIs, business logic, AI features', y: 49, from: 39 },
  { d: Z_BARS.bottom, name: 'Infrastructure', text: 'Cloud hosting, DevOps, monitoring', y: 82.5, from: 50.5 },
]

const LABEL_X = 64

export default function HeroStack() {
  return (
    <figure className="relative w-full aspect-[5/3]" aria-label="The three layers we build: interface, application and infrastructure">
      <svg viewBox="0 0 132 132" className="absolute left-0 top-0 h-full w-[60%] overflow-visible" aria-hidden="true">
        {layers.map((l, i) => (
          <g key={l.name} className="layer" style={{ animationDelay: `${120 + i * 150}ms` }}>
            <path d={l.d} transform="translate(3.5 3.5)" fill="none" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
            <path d={l.d} fill={NEON} />
          </g>
        ))}
      </svg>

      <ol className="absolute inset-0 list-none m-0 p-0">
        {layers.map((l, i) => (
          <li key={l.name} className="layer-label" style={{ animationDelay: `${650 + i * 150}ms` }}>
            <span
              className="absolute h-px bg-paper/35"
              style={{ top: `${l.y}%`, left: `${l.from + 3}%`, width: `${LABEL_X - l.from - 5}%` }}
              aria-hidden="true"
            />
            <span className="absolute right-0 -translate-y-1/2" style={{ top: `${l.y}%`, left: `${LABEL_X}%` }}>
              <span className="block subheading text-[0.95rem] sm:text-lg text-paper">{l.name}</span>
              <span className="block text-[0.75rem] sm:text-[0.875rem] leading-snug text-fog mt-0.5">{l.text}</span>
            </span>
          </li>
        ))}
      </ol>
    </figure>
  )
}
