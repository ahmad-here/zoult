import Link from 'next/link'
import Hero3D from '@/components/Hero3D'
import { Reveal, ScrollLine, SplitHeadline, Spotlight, Stagger, StaggerItem } from '@/components/Motion'
import BlogCard from '@/components/BlogCard'
import JsonLd from '@/components/JsonLd'
import { ArrowRight, ArrowUpRight, Check, Plus, ServiceIcon } from '@/components/Icons'
import { Container, CtaBand, SectionHead } from '@/components/Section'
import { blogs } from '@/data/blogs'
import { commitments, engagements, faqs, services, stack, steps } from '@/data/company'
import { CONTACT_EMAIL } from '@/lib/site'

// Homepage shows the newest article from each technical topic, so it speaks to software buyers.
const TECH_TOPICS = ['Web Development', 'AI', 'Security', 'SEO']
const featuredInsights = TECH_TOPICS.map((t) => blogs.find((b) => b.category === t))
  .filter((b): b is (typeof blogs)[number] => Boolean(b))
  .slice(0, 3)

// Every tool from the stack, for the scrolling strip under the hero.
const tools = stack.flatMap((g) => g.items).filter((t) => !t.includes(' and ') && !t.startsWith('LLM') && t !== 'Workflow automation')

// Three promises shown right under the hero buttons, taken from the commitments list.
const heroPromises = ['You own all code and designs', 'Working demo every two weeks', 'Written, fixed estimates']

// Bento layout: the first and last cards are wide on large screens.
const span = (i: number) => (i === 0 ? 'md:col-span-2 lg:col-span-2' : i === services.length - 1 ? 'lg:col-span-2' : '')

export default function Home() {
  return (
    <div className="on-dark bg-ink text-paper">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden" aria-labelledby="hero-heading">
        <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="pointer-events-none absolute -top-56 left-1/2 h-[30rem] w-[60rem] max-w-[140vw] -translate-x-1/2 rounded-full bg-neon/[0.07] blur-[120px]" aria-hidden="true" />
        <Container className="relative pt-14 pb-14 sm:pt-20 md:pt-24 md:pb-20 grid gap-10 lg:gap-6 lg:grid-cols-[1.12fr_1fr] lg:items-center">
          <div>
            <SplitHeadline
              id="hero-heading"
              text="We build the software your business runs on."
              className="display text-[2.6rem] min-[400px]:text-[2.9rem] sm:text-[4rem] lg:text-[4.5rem] xl:text-[5rem]"
            />
            <Reveal delay={0.5} y={16}>
              <p className="mt-7 text-lg sm:text-xl text-fog max-w-[32rem] leading-relaxed">
                Zoult Developers designs, builds and maintains web apps, mobile apps and custom business software, from the first sketch to the
                servers it runs on.
              </p>
              <div className="mt-10 flex flex-col min-[480px]:flex-row gap-3">
                <Link href="/contact/" className="btn btn-primary !min-h-[3.25rem] !px-7">
                  Start a project
                  <ArrowRight className="btn-arrow w-4 h-4" />
                </Link>
                <Link href="/services/" className="btn btn-secondary !min-h-[3.25rem] !px-7">
                  Explore services
                </Link>
              </div>
              <ul className="mt-10 flex flex-col sm:flex-row sm:flex-wrap gap-x-5 gap-y-3 text-[0.9rem] text-fog">
                {heroPromises.map((p) => (
                  <li key={p} className="flex items-center gap-2.5">
                    <span className="grid place-items-center w-5 h-5 rounded-full bg-neon/15 text-neon">
                      <Check className="w-3 h-3" />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <div className="lg:-mr-10">
            <Hero3D />
          </div>
        </Container>

        {/* Tools strip */}
        <div className="relative border-y border-white/[0.08] bg-white/[0.015]">
          <Container className="py-6 flex flex-col md:flex-row md:items-center gap-4 md:gap-10">
            <p className="shrink-0 text-sm text-fog">Built with tools your next hire already knows</p>
            <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
              <ul className="flex w-max animate-marquee gap-10 pr-10" aria-label="Technologies we use">
                {[...tools, ...tools].map((t, i) => (
                  <li key={i} aria-hidden={i >= tools.length ? true : undefined} className="text-[1.05rem] font-medium tracking-[-0.01em] text-paper/70 whitespace-nowrap">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </div>
      </section>

      {/* Services: bento grid */}
      <section aria-labelledby="services-heading">
        <Container className="py-20 sm:py-28 md:py-32">
          <Reveal className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <SectionHead id="services-heading" title="Everything your product needs, under one roof" />
            <div className="lg:justify-self-end lg:text-right">
              <p className="text-lg text-fog max-w-[30rem] leading-relaxed">One team for design, development, hosting and the support that comes after launch.</p>
              <Link href="/services/" className="link inline-flex items-center gap-1.5 mt-4">
                All services
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <Stagger as="ul" className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <StaggerItem as="li" key={s.id} className={span(i)}>
                <Spotlight className="surface group h-full transition-colors duration-300 hover:border-white/20">
                  <Link href={`/services/#${s.id}`} className="relative flex h-full flex-col p-6 sm:p-7 rounded-[inherit]">
                    <div className="flex items-start justify-between">
                      <span className="grid place-items-center w-11 h-11 rounded-xl border border-white/10 bg-white/[0.04] text-neon">
                        <ServiceIcon id={s.id} className="w-5 h-5" />
                      </span>
                      <ArrowUpRight className="w-5 h-5 text-fog opacity-0 -translate-x-1 translate-y-1 transition duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-neon" />
                    </div>
                    <h3 className="subheading text-[1.3rem] mt-8">{s.name}</h3>
                    <p className={`mt-3 text-fog leading-relaxed text-[0.975rem] ${i === 0 ? 'max-w-[34rem]' : ''}`}>{s.summary}</p>
                    <ul className="mt-auto pt-7 flex flex-wrap gap-1.5">
                      {s.tech.map((t) => (
                        <li key={t} className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs text-paper/70">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </Link>
                </Spotlight>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* Process: a real sequence, so it is numbered */}
      <section id="process" className="relative scroll-mt-16 border-t border-white/[0.08] overflow-x-clip" aria-labelledby="process-heading">
        <Container className="py-20 sm:py-28 md:py-32">
          <Reveal className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <SectionHead id="process-heading" title="How a project runs" />
            <p className="text-lg text-fog max-w-[30rem] leading-relaxed lg:justify-self-end">
              Five stages, the same for a two-week website or a year-long platform. You approve each one before the next begins.
            </p>
          </Reveal>

          <div className="relative mt-16">
            <ScrollLine className="absolute left-5 right-5 top-5 hidden lg:block" />
            <Stagger as="ol" className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
              {steps.map((s, i) => (
                <StaggerItem as="li" key={s.name} className="surface p-6 lg:p-0 lg:border-0 lg:bg-none lg:rounded-none">
                  <span
                    className="relative grid place-items-center w-10 h-10 rounded-full border border-neon/40 bg-ink text-sm font-semibold text-neon shadow-[0_0_24px_-4px_rgb(180_227_0/0.5)]"
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="subheading text-xl mt-6">
                    <span className="sr-only">Step {i + 1}: </span>
                    {s.name}
                  </h3>
                  <p className="mt-2.5 text-fog leading-relaxed text-[0.95rem]">{s.text}</p>
                  <p className="mt-5 inline-flex rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-[0.85rem] text-paper/85">{s.output}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Container>
      </section>

      {/* Engagement models + commitments */}
      <section className="border-t border-white/[0.08]" aria-labelledby="engage-heading">
        <Container className="py-20 sm:py-28 md:py-32">
          <Reveal>
            <SectionHead id="engage-heading" title="Ways to work with us" intro="Pick the arrangement that fits where your product is today. You can switch as it grows." />
          </Reveal>
          <Stagger className="mt-14 grid gap-4 md:grid-cols-3">
            {engagements.map((e) => (
              <StaggerItem key={e.name}>
                <Spotlight className="surface h-full p-7 sm:p-8 transition-colors duration-300 hover:border-white/20">
                  <div className="relative flex h-full flex-col">
                    <h3 className="subheading text-[1.35rem]">{e.name}</h3>
                    <p className="mt-3 text-fog leading-relaxed">{e.text}</p>
                    <div className="mt-auto pt-8">
                      <div className="h-px bg-gradient-to-r from-white/15 to-transparent" />
                      <p className="mt-5 text-sm text-fog">Best for</p>
                      <p className="mt-1 text-[0.975rem] text-paper/90">{e.bestFor}</p>
                    </div>
                  </div>
                </Spotlight>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="relative mt-6 overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.01] p-7 sm:p-12">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-neon/20 blur-[100px]" aria-hidden="true" />
            <h3 className="relative heading text-[1.75rem] sm:text-[2.2rem] max-w-[24rem]">What you can expect from us</h3>
            <dl className="relative mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
              {commitments.map((c) => (
                <div key={c.name} className="flex gap-4">
                  <span className="mt-0.5 grid place-items-center w-7 h-7 shrink-0 rounded-full bg-neon text-ink" aria-hidden="true">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <div>
                    <dt className="subheading text-lg">{c.name}</dt>
                    <dd className="mt-1.5 text-fog leading-relaxed">{c.text}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </Reveal>
        </Container>
      </section>

      {/* Technology */}
      <section className="border-t border-white/[0.08]" aria-labelledby="stack-heading">
        <Container className="py-20 sm:py-28 md:py-32 grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <SectionHead
              id="stack-heading"
              title="Technology we use"
              intro="Proven, widely used tools, so your software is easy to hire for and maintain long after we hand it over."
            />
          </Reveal>
          <Stagger as="dl" className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {stack.map((g) => (
              <StaggerItem key={g.group} className="grid gap-3 sm:grid-cols-[10rem_1fr] py-6">
                <dt className="font-medium text-paper">{g.group}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {g.items.map((t) => (
                      <li key={t} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-paper/80">
                        {t}
                      </li>
                    ))}
                  </ul>
                </dd>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* Insights */}
      <section className="border-t border-white/[0.08]" aria-labelledby="insights-heading">
        <Container className="py-20 sm:py-28 md:py-32">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead id="insights-heading" title="Insights" intro="Guides from our team on building, launching and growing online." />
            <Link href="/blogs/" className="btn btn-secondary">
              Read all articles
              <ArrowRight className="btn-arrow w-4 h-4" />
            </Link>
          </Reveal>
          <Stagger className="mt-14 grid gap-12 md:grid-cols-3 md:gap-6">
            {featuredInsights.map((b) => (
              <StaggerItem key={b.slug}>
                <BlogCard blog={b} tone="dark" />
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* FAQ */}
      <section className="border-t border-white/[0.08]" aria-labelledby="faq-heading">
        <Container className="py-20 sm:py-28 md:py-32 grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <SectionHead id="faq-heading" title="Questions clients ask first" />
            <p className="mt-5 text-fog">
              Something else on your mind?{' '}
              <Link href="/contact/" className="link">
                Ask us directly
              </Link>
            </p>
          </Reveal>
          <Reveal className="grid gap-3" delay={0.1}>
            {faqs.map((f) => (
              <details key={f.q} className="faq group rounded-2xl border border-white/[0.08] bg-white/[0.02] transition-colors open:border-white/15 open:bg-white/[0.04]">
                <summary className="flex items-center justify-between gap-6 px-5 py-5 sm:px-6">
                  <h3 className="subheading text-[1.05rem] sm:text-lg">{f.q}</h3>
                  <span className="faq-icon grid place-items-center w-8 h-8 shrink-0 rounded-full border border-white/10 text-fog group-open:border-neon/50 group-open:text-neon">
                    <Plus className="w-4 h-4" />
                  </span>
                </summary>
                <p className="px-5 sm:px-6 pb-6 -mt-1 text-fog leading-relaxed max-w-[40rem]">{f.a}</p>
              </details>
            ))}
          </Reveal>
        </Container>
      </section>

      <CtaBand
        text="Tell us what you want to build. We reply within two business days with questions or a proposed next step."
        email={CONTACT_EMAIL}
      />
    </div>
  )
}
