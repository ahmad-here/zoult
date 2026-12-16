import type { Metadata } from 'next'
import Link from 'next/link'
import { ZMark } from '@/components/Logo'
import { Container, CtaBand, SectionHead } from '@/components/Section'
import { blogs, categories } from '@/data/blogs'
import { commitments, services } from '@/data/company'
import { CONTACT_EMAIL, SITE_NAME } from '@/lib/site'
import { Reveal, SplitHeadline } from '@/components/Motion'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Zoult Developers is a software development company that designs, builds and maintains web apps, mobile apps and custom software. Learn how we work and who we are.',
  alternates: { canonical: '/about/' },
}

const principles = [
  {
    name: 'Maintainable over clever',
    text: 'We write code the next developer can read, test and change, whether that is us or someone you hire later.',
  },
  {
    name: 'Security from the start',
    text: 'Access control, encrypted data, dependency updates and backups are part of the build, not a later add-on.',
  },
  {
    name: 'Plain communication',
    text: 'Clear written updates, honest estimates and early warnings when something changes. No jargon where a plain word works.',
  },
  {
    name: 'Built for the long run',
    text: 'We plan for what happens after launch: monitoring, documentation and a handover that lets you keep moving.',
  },
]

export default function AboutUs() {
  return (
    <>
      <header className="on-dark bg-ink text-paper overflow-hidden">
        <Container className="pt-16 pb-16 md:pt-24 md:pb-24 grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <SplitHeadline className="display text-[2.3rem] min-[400px]:text-[2.6rem] sm:text-[4rem] lg:text-[4.6rem]" text="One team, from first sketch to live product." />
            <Reveal delay={0.5} y={20}>
            <p className="mt-7 text-lg sm:text-xl text-fog max-w-[36rem] leading-relaxed">
              {SITE_NAME} is a software development company. We design, build and maintain web applications, mobile apps and custom business
              software, working as one team across design, code and infrastructure so nothing gets lost between handovers.
            </p>
            </Reveal>
          </div>
          <div className="hidden lg:flex justify-end" aria-hidden="true">
            <ZMark className="w-64 h-64 text-neon drop-shadow-[0_0_60px_rgba(180,227,0,0.35)]" />
          </div>
        </Container>
      </header>

      <section aria-labelledby="what-heading">
        <Container className="py-16 sm:py-24 md:py-28 grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <SectionHead id="what-heading" title="What we do" />
          <div>
            <p className="text-lg leading-relaxed max-w-[40rem]">
              Businesses come to us when they need software that fits how they actually work: a customer portal, a mobile app, a system to
              replace spreadsheets, or an existing product that needs a reliable team behind it.
            </p>
            <ul className="mt-10 grid gap-x-8 sm:grid-cols-2 border-t border-line">
              {services.map((s) => (
                <li key={s.id} className="border-b border-line">
                  <Link href={`/services/#${s.id}`} className="flex items-center justify-between py-4 font-medium hover:text-mist transition-colors">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="bg-paper-2 border-y border-line" aria-labelledby="principles-heading">
        <Container className="py-16 sm:py-24 md:py-28">
          <SectionHead id="principles-heading" title="How we build" intro="The standards every project is held to, whatever its size." />
          <div className="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-2">
            {principles.map((p) => (
              <div key={p.name} className="border-t border-ink/80 pt-6">
                <h3 className="subheading text-[1.35rem]">{p.name}</h3>
                <p className="mt-3 text-mist leading-relaxed max-w-[32rem]">{p.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="clients-heading">
        <Container className="py-16 sm:py-24 md:py-28 grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <SectionHead id="clients-heading" title="Our promises to clients" />
          <dl className="border-t border-line">
            {commitments.map((c) => (
              <div key={c.name} className="grid gap-2 sm:grid-cols-[15rem_1fr] sm:gap-8 py-6 border-b border-line">
                <dt className="subheading text-lg">{c.name}</dt>
                <dd className="text-mist leading-relaxed">{c.text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="on-dark bg-ink text-paper" aria-labelledby="team-heading">
        <Container className="py-16 sm:py-24 md:py-28 grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <h2 id="team-heading" className="heading text-[2rem] sm:text-[2.6rem] lg:text-[3rem]">
            Leadership
          </h2>
          <div>
            <div className="flex items-center gap-6">
              <span className="grid place-items-center w-20 h-20 shrink-0 rounded-2xl bg-neon text-ink display text-2xl" aria-hidden="true">
                MA
              </span>
              <div>
                <p className="subheading text-2xl">Muhammad Ahmad</p>
                <p className="text-fog mt-1">Founder and Lead Developer</p>
              </div>
            </div>
            <p className="mt-8 text-fog leading-relaxed max-w-[38rem]">
              Muhammad leads architecture and development on client projects, with a focus on web applications, search performance and the
              infrastructure behind them. He started {SITE_NAME} to give businesses one accountable team for their software.
            </p>
            <p className="mt-8 text-fog leading-relaxed max-w-[38rem]">
              The team also publishes{' '}
              <Link href="/blogs/" className="text-paper underline decoration-neon decoration-2 underline-offset-4 hover:text-neon">
                {blogs.length} practical guides
              </Link>{' '}
              across {categories.length} topics, from web development and SEO to security and AI tools.
            </p>
          </div>
        </Container>
      </section>

      <CtaBand
        title="Let's talk about your project"
        text="Tell us where you are and what you need. You'll get a reply from someone who would actually work on it."
        email={CONTACT_EMAIL}
      />
    </>
  )
}
