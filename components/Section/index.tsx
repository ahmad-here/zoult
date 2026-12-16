import type { ReactNode } from 'react'
import Link from 'next/link'
import { Reveal } from '../Motion'
import { ArrowRight } from '../Icons'

/** Page container: one max width and gutter for every section. */
export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`max-w-[1200px] mx-auto px-5 md:px-8 ${className}`}>{children}</div>
}

/** Heading block for a section: title plus an optional short intro. Text colours follow the surface (light or `on-dark`). */
export function SectionHead({ id, title, intro, className = '' }: { id?: string; title: ReactNode; intro?: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h2 id={id} className="heading text-[2rem] sm:text-[2.6rem] lg:text-[3.1rem]">
        {title}
      </h2>
      {intro && <p className="mt-5 text-lg text-mist in-[.on-dark]:text-fog max-w-[34rem] leading-relaxed">{intro}</p>}
    </div>
  )
}

/** Call-to-action panel used at the bottom of most pages: a dark section with a soft neon light. */
export function CtaBand({ title = 'Have a project in mind?', text, email }: { title?: string; text: string; email: string }) {
  return (
    <section className="on-dark bg-ink text-paper" aria-labelledby="cta-heading">
      <Container className="py-16 sm:py-24">
        <Reveal className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-ink-2/40 px-6 py-16 sm:px-12 sm:py-20 text-center">
          <div
            className="pointer-events-none absolute inset-x-0 -top-40 mx-auto h-80 w-[44rem] max-w-full rounded-full bg-neon/25 blur-[110px]"
            aria-hidden="true"
          />
          <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-neon/70 to-transparent" aria-hidden="true" />
          <div className="relative">
            <h2 id="cta-heading" className="display text-[2.2rem] sm:text-[3.2rem] lg:text-[3.8rem] max-w-[18ch] mx-auto">
              {title}
            </h2>
            <p className="mt-5 text-lg text-fog max-w-[36rem] mx-auto leading-relaxed">{text}</p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link href="/contact/" className="btn btn-primary !min-h-[3.25rem] !px-7 w-full sm:w-auto">
                Start a project
                <ArrowRight className="btn-arrow w-4 h-4" />
              </Link>
              <a href={`mailto:${email}`} className="btn btn-secondary !min-h-[3.25rem] !px-7 w-full sm:w-auto">
                {email}
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
