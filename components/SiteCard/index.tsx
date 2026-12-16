import Link from 'next/link'
import { type Site, TAG_LABELS, siteHost, siteImage } from '@/data/websites'

const ExternalIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5" />
  </svg>
)

export default function SiteCard({ site, featured = false }: { site: Site; featured?: boolean }) {
  const detail = `/websites/${site.slug}/`
  return (
    <article className={`group flex flex-col overflow-hidden rounded-2xl bg-paper border ${featured ? 'border-ink md:flex-row' : 'border-line hover:border-ink/40 hover:shadow-[0_12px_40px_-16px_rgba(0,0,0,0.25)] transition-[border-color,box-shadow] duration-300'}`}>
      <Link href={detail} tabIndex={-1} aria-hidden="true" className={`relative block overflow-hidden bg-ink aspect-[1200/630] ${featured ? 'md:w-1/2 md:flex-shrink-0' : ''}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={siteImage(site)}
          alt=""
          width={1200}
          height={630}
          loading={featured ? 'eager' : 'lazy'}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {featured && <span className="absolute top-3 left-3 rounded-full bg-neon text-ink text-xs font-semibold px-3 py-1">Featured</span>}
      </Link>
      <div className={`p-6 flex flex-col flex-1 ${featured ? 'md:p-10 md:justify-center' : ''}`}>
        <p className="text-sm font-semibold text-mist">{site.tags.map((t) => TAG_LABELS[t] || t).join(', ')}</p>
        <h2 className={`subheading mt-2 ${featured ? 'text-3xl' : 'text-xl'}`}>
          <Link href={detail} className="hover:underline decoration-2 underline-offset-4">
            {site.name}
          </Link>
        </h2>
        <p className="text-sm text-mist mt-1">{siteHost(site)}</p>
        <p className={`text-mist mt-3 flex-1 ${featured ? 'text-base' : 'text-[0.95rem] line-clamp-3'}`}>{site.description}</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-6">
          <a href={site.link} target="_blank" rel="noopener" className="btn btn-primary !min-h-[2.5rem] !py-1.5 !px-4 text-[0.95rem]">
            Visit site
            <ExternalIcon />
            <span className="sr-only"> {site.name} (opens in a new tab)</span>
          </a>
          <Link href={detail} className="link text-[0.95rem]">
            Learn more<span className="sr-only"> about {site.name}</span>
          </Link>
        </div>
      </div>
    </article>
  )
}
