import type { Metadata } from 'next'
import ContactForm from './ContactForm'
import CopyButton from '@/components/CopyButton'
import { Container } from '@/components/Section'
import { Reveal, SplitHeadline, Stagger, StaggerItem } from '@/components/Motion'
import { Check, Clock, Globe, Mail } from '@/components/Icons'
import { budgets, services, timelines } from '@/data/company'
import { CONTACT_EMAIL, FORM_ENDPOINT } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact Us: Start a Project',
  description:
    'Tell Zoult Developers about your web, mobile or custom software project. We reply within two business days with questions or a proposed next step.',
  alternates: { canonical: '/contact/' },
}

// A real sequence, so it is numbered.
const next = [
  { name: 'We reply within two business days', text: 'With questions about your project, or a time for a short call.' },
  { name: 'A free discovery call', text: 'Thirty minutes on your goals, users, timeline and budget.' },
  { name: 'A written proposal', text: 'Scope, timeline and a fixed price or monthly rate, for you to review.' },
  { name: 'Work begins', text: 'Once you approve, we start with discovery and design. You see progress every two weeks.' },
]

const assurances = ['We sign an NDA on request', 'Estimates are free and in writing', 'You own all code and designs']

export default function ContactUs() {
  return (
    <div className="on-dark relative bg-ink text-paper overflow-hidden">
      <div className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-[44rem]" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-48 right-[-10%] h-[34rem] w-[46rem] max-w-[120vw] rounded-full bg-neon/[0.08] blur-[130px]" aria-hidden="true" />

      {/* Mobile order: intro, form, then details. Desktop: intro and details on the left, form on the right. */}
      <Container className="relative pt-14 pb-20 sm:pt-20 md:pt-24 md:pb-28 grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:grid-rows-[auto_1fr] lg:gap-x-16 xl:gap-x-20">
        <div className="lg:col-start-1 lg:row-start-1">
          <SplitHeadline text="Tell us what you want to build." className="display text-[2.5rem] min-[400px]:text-[2.8rem] sm:text-[3.6rem] xl:text-[4rem] max-w-[13ch]" />
          <Reveal delay={0.4} y={16}>
            <p className="mt-6 text-lg text-fog max-w-[30rem] leading-relaxed">
              Share a few details about your project. The more you tell us, the more useful our first reply will be.
            </p>
          </Reveal>

          <Reveal delay={0.55} y={16} className="surface mt-10 divide-y divide-white/[0.08]">
            <div className="flex flex-wrap items-center gap-4 p-4 sm:p-5">
              <span className="grid place-items-center w-11 h-11 shrink-0 rounded-xl bg-neon text-ink">
                <Mail />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-fog">Email us directly</p>
                <a href={`mailto:${CONTACT_EMAIL}`} className="block font-medium text-paper break-all hover:text-neon transition-colors">
                  {CONTACT_EMAIL}
                </a>
              </div>
              <CopyButton text={CONTACT_EMAIL} label="Copy" copiedLabel="Copied" className="border-white/15 text-paper hover:border-neon/60 hover:text-neon" />
            </div>
            <div className="flex items-center gap-4 p-4 sm:p-5">
              <span className="grid place-items-center w-11 h-11 shrink-0 rounded-xl border border-white/10 bg-white/[0.04] text-neon">
                <Clock />
              </span>
              <div>
                <p className="text-sm text-fog">Reply time</p>
                <p className="font-medium">Within two business days, Monday to Friday</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 sm:p-5">
              <span className="grid place-items-center w-11 h-11 shrink-0 rounded-xl border border-white/10 bg-white/[0.04] text-neon">
                <Globe />
              </span>
              <div>
                <p className="text-sm text-fog">Where we work</p>
                <p className="font-medium">Remotely, worldwide, with calls in your time zone</p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Form card */}
        <Reveal delay={0.15} className="lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-start">
          <div className="relative rounded-[1.75rem] border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.015] p-5 sm:p-9 shadow-[0_40px_120px_-40px_rgb(180_227_0/0.22)] backdrop-blur-sm">
            <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-neon/80 to-transparent" aria-hidden="true" />
            <h2 className="heading text-[1.6rem] sm:text-[1.9rem]">Start your project</h2>
            <p className="mt-2 mb-7 text-fog text-[0.95rem]">Takes about two minutes.</p>
            <ContactForm
              email={CONTACT_EMAIL}
              endpoint={FORM_ENDPOINT}
              services={services.map((s) => ({ id: s.id, name: s.name }))}
              budgets={budgets}
              timelines={timelines}
            />
          </div>
        </Reveal>

        {/* What happens next */}
        <aside className="lg:col-start-1 lg:row-start-2" aria-labelledby="next-heading">
          <Reveal>
            <h2 id="next-heading" className="heading text-[1.6rem] sm:text-[1.9rem]">
              What happens next
            </h2>
          </Reveal>
          <Stagger as="ol" className="mt-8">
            {next.map((n, i) => (
              <StaggerItem as="li" key={n.name} className="relative flex gap-5 pb-8 last:pb-0">
                {i < next.length - 1 && <span className="absolute left-[0.95rem] top-10 bottom-1 w-px bg-gradient-to-b from-neon/40 to-white/10" aria-hidden="true" />}
                <span
                  className="relative grid place-items-center w-8 h-8 shrink-0 rounded-full border border-neon/40 bg-ink text-xs font-semibold text-neon"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <div className="pt-0.5">
                  <p className="font-medium">
                    <span className="sr-only">Step {i + 1}: </span>
                    {n.name}
                  </p>
                  <p className="text-fog mt-1 leading-relaxed text-[0.975rem]">{n.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="mt-12 border-t border-white/[0.08] pt-8">
            <h2 className="text-sm text-fog">Good to know</h2>
            <ul className="mt-4 grid gap-3">
              {assurances.map((a) => (
                <li key={a} className="flex items-center gap-3">
                  <span className="grid place-items-center w-5 h-5 shrink-0 rounded-full bg-neon/15 text-neon" aria-hidden="true">
                    <Check className="w-3 h-3" />
                  </span>
                  {a}
                </li>
              ))}
            </ul>
          </Reveal>
        </aside>
      </Container>
    </div>
  )
}
