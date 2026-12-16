import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Markdown from '@/components/Markdown'
import SiteCard from '@/components/SiteCard'
import JsonLd from '@/components/JsonLd'
import Shuffle from '@/components/Shuffle'
import { TAG_LABELS, getSite, relatedSites, siteHost, siteImage, siteImagePath, sites } from '@/data/websites'
import { SITE_NAME, absoluteUrl } from '@/lib/site'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return sites.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const site = getSite((await params).slug)
  if (!site) return {}
  const url = `/websites/${site.slug}/`
  const title = `${site.name} – ${site.tagline}`
  return {
    title: title.length > 62 ? `${site.name} – What It Is & How to Use It` : title,
    description: site.description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      title: `${site.name} – ${site.tagline}`,
      description: site.description,
      url,
      images: [{ url: siteImage(site), width: 1200, height: 630, alt: `${site.name} website preview` }],
    },
    twitter: { card: 'summary_large_image' },
  }
}

export default async function SitePage({ params }: Props) {
  const site = getSite((await params).slug)
  if (!site) notFound()
  const url = absoluteUrl(`/websites/${site.slug}/`)

  return (
    <article className="max-w-[1200px] mx-auto px-5 md:px-8 py-10 md:py-14">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: `${site.name} – ${site.tagline}`,
          description: site.description,
          url,
          primaryImageOfPage: absoluteUrl(siteImagePath(site)),
          about: { '@type': 'WebSite', name: site.name, url: site.link },
          publisher: { '@type': 'Organization', name: SITE_NAME },
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
            { '@type': 'ListItem', position: 2, name: 'Useful Websites', item: absoluteUrl('/websites/') },
            { '@type': 'ListItem', position: 3, name: site.name, item: url },
          ],
        }}
      />

      <nav aria-label="Breadcrumb" className="text-sm text-mist mb-8">
        <ol className="flex flex-wrap gap-2">
          <li><Link href="/" className="hover:text-ink hover:underline underline-offset-4">Home</Link><span aria-hidden="true" className="ml-2">/</span></li>
          <li><Link href="/websites/" className="hover:text-ink hover:underline underline-offset-4">Useful websites</Link><span aria-hidden="true" className="ml-2">/</span></li>
          <li aria-current="page" className="text-ink">{site.name}</li>
        </ol>
      </nav>

      <div className="md:flex md:gap-10 md:items-center">
        <div className="md:w-[55%] overflow-hidden border border-line bg-ink">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={siteImage(site)} alt={`${site.name} website preview`} width={1200} height={630} fetchPriority="high" className="w-full aspect-[1200/630] object-cover" />
        </div>
        <header className="mt-6 md:mt-0 md:flex-1">
          <p className="text-sm font-semibold text-mist">{site.tags.map((t) => TAG_LABELS[t] || t).join(', ')}</p>
          <h1 className="heading text-[2.2rem] md:text-[2.8rem] mt-2">{site.name}</h1>
          <p className="text-lg text-mist mt-3">{site.tagline}</p>
          <a
            href={site.link}
            target="_blank"
            rel="noopener"
            className="btn btn-primary mt-8"
          >
            Go to {siteHost(site)}
            <span className="sr-only"> (opens in a new tab)</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5" />
            </svg>
          </a>
        </header>
      </div>

      <div className="max-w-3xl mt-14">
        <Markdown content={site.content} />
        <div className="mt-12 p-7 bg-paper-2 border border-line">
          <p className="subheading text-lg">Ready to try {site.name}?</p>
          <a href={site.link} target="_blank" rel="noopener" className="link mt-2 inline-block">
            Open {site.name} at {siteHost(site)}<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <p className="text-sm text-mist mt-3">{SITE_NAME} is not affiliated with {site.name}. Preview image © {site.name}.</p>
        </div>
      </div>

      <section className="mt-20 border-t border-ink/80 pt-6" aria-labelledby="more-sites">
        <h2 id="more-sites" className="heading text-[1.75rem] mb-8">More websites you might like</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Shuffle limit={3} itemClassName="flex *:flex-1 *:min-w-0">{relatedSites(site).map((s) => <SiteCard key={s.slug} site={s} />)}</Shuffle>
        </div>
      </section>
    </article>
  )
}
