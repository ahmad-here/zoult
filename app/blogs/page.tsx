import type { Metadata } from 'next'
import BlogCard from '@/components/BlogCard'
import { Container } from '@/components/Section'
import { blogs, categories } from '@/data/blogs'
import { Reveal, SplitHeadline } from '@/components/Motion'

export const metadata: Metadata = {
  title: 'Insights: Guides on Web Development, SEO, AI and Growing Online',
  description:
    'Practical guides from the Zoult Developers team on web development, SEO, AI tools, online security, blogging, freelancing and building a business online.',
  alternates: { canonical: '/blogs/' },
}

const catId = (c: string) => `topic-${c.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`

export default function Blogs() {
  return (
    <>
      <header className="on-dark bg-ink text-paper">
        <Container className="pt-16 pb-12 md:pt-24 md:pb-16">
          <SplitHeadline className="display text-[2.75rem] sm:text-[4rem] lg:text-[4.8rem]" text="Insights" />
          <p className="mt-6 text-lg sm:text-xl text-fog max-w-[38rem] leading-relaxed">
            {blogs.length} practical guides from our team across {categories.length} topics, written to help you build, launch and grow online.
          </p>
          <nav aria-label="Topics" className="mt-10">
            <ul className="flex flex-wrap gap-x-2 gap-y-3">
              {categories.map((c) => (
                <li key={c}>
                  <a href={`#${catId(c)}`} className="inline-block rounded-full px-4 py-2 border border-white/15 bg-white/[0.03] text-paper hover:border-neon/60 hover:text-neon transition-colors text-[0.925rem]">
                    {c}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </header>

      <Container className="pb-24">
        {categories.map((cat) => {
          const posts = blogs.filter((b) => b.category === cat)
          return (
            <section key={cat} id={catId(cat)} className="scroll-mt-24 pt-16 md:pt-20" aria-labelledby={`${catId(cat)}-h`}>
              <div className="flex items-baseline justify-between gap-4 border-t border-ink/80 pt-5">
                <h2 id={`${catId(cat)}-h`} className="heading text-[1.75rem] sm:text-[2.1rem]">
                  {cat}
                </h2>
                <p className="text-mist text-sm shrink-0">
                  {posts.length} {posts.length === 1 ? 'article' : 'articles'}
                </p>
              </div>
              <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                {posts.map((b) => (
                  <Reveal key={b.slug}>
                    <BlogCard blog={b} />
                  </Reveal>
                ))}
              </div>
            </section>
          )
        })}
      </Container>
    </>
  )
}
