import type { Metadata } from 'next'
import WebsiteList from './WebsiteList'
import SiteCard from '@/components/SiteCard'
import JsonLd from '@/components/JsonLd'
import { featuredSites, otherSites, sites } from '@/data/websites'
import { absoluteUrl } from '@/lib/site'

export const metadata: Metadata = {
  title: `${sites.length}+ Useful & Fun Websites Worth Bookmarking`,
  description:
    'Hand-picked useful, fun and AI websites: free browser games, design and developer tools, AI apps and relaxing corners of the internet, each with a short guide.',
  alternates: { canonical: '/websites/' },
}

export default function Websites() {
  return (
    <div>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Useful and fun websites',
          itemListElement: sites.map((s, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: absoluteUrl(`/websites/${s.slug}/`),
            name: s.name,
          })),
        }}
      />
      <header className="on-dark bg-ink text-paper">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 pt-16 pb-12 md:pt-24 md:pb-16">
          <h1 className="display text-[2.6rem] sm:text-[3.6rem] lg:text-[4.2rem] max-w-[16ch]">Useful websites</h1>
          <p className="mt-6 text-lg text-fog max-w-[38rem] leading-relaxed">
            {sites.length} websites our team finds genuinely useful, fun or clever. Open a card to read what a site does, or go straight to it.
          </p>
        </div>
      </header>
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-14">

        {featuredSites.map((s) => (
          <div key={s.slug} className="mb-12">
            <SiteCard site={s} featured />
          </div>
        ))}

        <WebsiteList cards={otherSites.map((s) => ({ key: s.slug, tags: s.tags, node: <SiteCard key={s.slug} site={s} /> }))} />

        <p className="mt-16 text-mist text-sm max-w-[44rem]">
          Preview images belong to their respective websites. Zoult Developers is not affiliated with the sites listed; external links open in a new tab.
        </p>
      </div>
    </div>
  )
}
