import type { Metadata } from 'next'
import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import { Container, CtaBand } from '@/components/Section'
import { engagements, services } from '@/data/company'
import { CONTACT_EMAIL, SITE_NAME, absoluteUrl } from '@/lib/site'
import { Reveal, SplitHeadline } from '@/components/Motion'

export const metadata: Metadata = {
  title: 'Services: Web, Mobile, Custom Software, Cloud and AI',
  description:
    'Web application development, mobile apps, custom software and SaaS, UI/UX design, cloud and DevOps, AI integration, and ongoing maintenance from Zoult Developers.',
  alternates: { canonical: '/services/' },
}

export default function Services() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': services.map((s) => ({
            '@type': 'Service',
            name: s.name,
            description: s.summary,
            url: absoluteUrl(`/services/#${s.id}`),
            provider: { '@type': 'Organization', name: SITE_NAME, url: absoluteUrl('/') },
          })),
        }}
      />

      <header className="on-dark bg-ink text-paper">
        <Container className="pt-16 pb-14 md:pt-24 md:pb-20">
          <SplitHeadline className="display text-[2.75rem] sm:text-[4rem] lg:text-[4.8rem] max-w-[14ch]" text="Services" />
          <Reveal delay={0.25} y={20}>
          <p className="mt-7 text-lg sm:text-xl text-fog max-w-[38rem] leading-relaxed">
            Everything a software product needs, handled by one team that stays with it after launch. Choose one service or combine several.
          </p>
          <nav aria-label="Services on this page" className="mt-12">
            <ul className="flex flex-wrap gap-x-2 gap-y-3">
              {services.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="inline-block rounded-full px-4 py-2 border border-white/15 bg-white/[0.03] text-paper hover:border-neon/60 hover:text-neon transition-colors text-[0.925rem]">
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          </Reveal>
        </Container>
      </header>

      <Container>
        {services.map((s) => (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-heading`} className="scroll-mt-24 py-16 md:py-24 border-b border-line last:border-b-0 grid gap-10 lg:grid-cols-[1fr_1.35fr]">
            <Reveal>
              <h2 id={`${s.id}-heading`} className="heading text-[2rem] sm:text-[2.5rem]">
                {s.name}
              </h2>
              <p className="mt-5 text-lg text-ink/85 leading-relaxed max-w-[30rem]">{s.summary}</p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="text-mist leading-relaxed max-w-[40rem]">{s.detail}</p>
              <div className="mt-10 grid gap-10 sm:grid-cols-[1.4fr_1fr]">
                <div>
                  <h3 className="font-semibold">What this includes</h3>
                  <ul className="mt-4 space-y-3">
                    {s.includes.map((item) => (
                      <li key={item} className="flex gap-3 text-mist">
                        <span className="mt-[0.5em] h-2 w-2 shrink-0 rounded-full bg-neon ring-1 ring-ink/50" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold">Typical tools</h3>
                  <ul className="mt-4 space-y-2 text-mist">
                    {s.tech.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <Link href={`/contact/?service=${s.id}`} className="link inline-block mt-10">
                Ask about this service<span className="sr-only">: {s.name}</span>
              </Link>
            </Reveal>
          </section>
        ))}
      </Container>

      <section className="on-dark bg-ink text-paper" aria-labelledby="engage-heading">
        <Container className="py-16 sm:py-20 md:py-28">
          <h2 id="engage-heading" className="heading text-[2rem] sm:text-[2.6rem]">
            How you can hire us
          </h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {engagements.map((e) => (
              <div key={e.name} className="border-t border-line-dark pt-6 relative">
                <span className="absolute -top-px left-0 h-[3px] w-12 bg-neon" aria-hidden="true" />
                <h3 className="subheading text-xl">{e.name}</h3>
                <p className="mt-3 text-fog leading-relaxed">{e.text}</p>
                <p className="mt-4 text-[0.95rem]">
                  <span className="font-semibold">Best for: </span>
                  <span className="text-fog">{e.bestFor}</span>
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand
        title="Not sure which service you need?"
        text="Describe the problem you want to solve. We will recommend an approach and give you a written estimate, free of charge."
        email={CONTACT_EMAIL}
      />
    </>
  )
}
