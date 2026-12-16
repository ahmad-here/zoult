import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Markdown from '@/components/Markdown'
import BlogCard from '@/components/BlogCard'
import JsonLd from '@/components/JsonLd'
import { Container } from '@/components/Section'
import { blogs, blogImage, blogImagePath, formatDate, getBlog, readingTime, relatedBlogs } from '@/data/blogs'
import { SITE_NAME, absoluteUrl } from '@/lib/site'

type Props = { params: Promise<{ id: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return blogs.map((blog) => ({ id: blog.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const blog = getBlog((await params).id)
  if (!blog) return {}
  const url = `/blogs/${blog.slug}/`
  return {
    title: blog.title,
    description: blog.description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      title: blog.title,
      description: blog.description,
      url,
      publishedTime: blog.date,
      section: blog.category,
      images: [{ url: blogImage(blog), width: 1200, height: 675, alt: blog.title }],
    },
    twitter: { card: 'summary_large_image', title: blog.title, description: blog.description },
  }
}

/** Pull "### Question?" + answer pairs from the FAQ section for FAQPage schema. */
function extractFaq(content: string) {
  const faq = content.split(/^## Frequently Asked Questions\s*$/m)[1]
  if (!faq) return []
  const section = faq.split(/^## /m)[0]
  return [...section.matchAll(/^### (.+)\n+([\s\S]+?)(?=\n### |\s*$)/gm)].map((m) => ({
    '@type': 'Question',
    name: m[1].trim(),
    acceptedAnswer: { '@type': 'Answer', text: m[2].replace(/\*\*|\[|\]\([^)]*\)/g, '').trim() },
  }))
}

export default async function BlogDetail({ params }: Props) {
  const blog = getBlog((await params).id)
  if (!blog) notFound()

  const url = absoluteUrl(`/blogs/${blog.slug}/`)
  const faq = extractFaq(blog.content)
  const related = relatedBlogs(blog, 6)

  return (
    <article>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: blog.title,
          description: blog.description,
          image: absoluteUrl(blogImagePath(blog)),
          datePublished: blog.date,
          dateModified: blog.date,
          articleSection: blog.category,
          wordCount: blog.content.split(/\s+/).length,
          author: { '@type': 'Organization', name: SITE_NAME, url: absoluteUrl('/about/') },
          publisher: { '@type': 'Organization', name: SITE_NAME, logo: { '@type': 'ImageObject', url: absoluteUrl('/images/og-image.png') } },
          mainEntityOfPage: url,
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
            { '@type': 'ListItem', position: 2, name: 'Insights', item: absoluteUrl('/blogs/') },
            { '@type': 'ListItem', position: 3, name: blog.title, item: url },
          ],
        }}
      />
      {faq.length > 0 && <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq }} />}

      <header className="on-dark bg-ink text-paper">
        <Container className="pt-10 pb-12 md:pt-14 md:pb-14">
          <nav aria-label="Breadcrumb" className="text-sm text-fog">
            <ol className="flex flex-wrap gap-2">
              <li><Link href="/" className="hover:text-neon underline-offset-4 hover:underline">Home</Link><span aria-hidden="true" className="ml-2">/</span></li>
              <li><Link href="/blogs/" className="hover:text-neon underline-offset-4 hover:underline">Insights</Link><span aria-hidden="true" className="ml-2">/</span></li>
              <li aria-current="page" className="text-paper">{blog.category}</li>
            </ol>
          </nav>
          <h1 className="heading text-[2.1rem] sm:text-[2.8rem] lg:text-[3.3rem] mt-6 max-w-[22ch]">{blog.title}</h1>
          <p className="mt-5 text-lg text-fog max-w-[44rem] leading-relaxed">{blog.description}</p>
          <p className="mt-6 text-sm text-fog flex flex-wrap gap-x-5 gap-y-1">
            <span>By the {SITE_NAME} team</span>
            <time dateTime={blog.date}>{formatDate(blog.date)}</time>
            <span>{readingTime(blog.content)} min read</span>
          </p>
        </Container>
      </header>

      <Container className="py-12 md:py-16 lg:grid lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
        <div className="min-w-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={blogImage(blog)}
            alt=""
            width={1200}
            height={675}
            fetchPriority="high"
            className="w-full aspect-[16/9] object-cover border border-line mb-10"
          />
          <Markdown content={blog.content} />
        </div>

        <aside className="mt-16 lg:mt-0">
          <div className="lg:sticky lg:top-28 space-y-10">
            <div className="on-dark bg-ink text-paper p-7">
              <p className="subheading text-xl">Need this built for you?</p>
              <p className="mt-3 text-fog text-[0.95rem] leading-relaxed">
                {SITE_NAME} designs and builds web apps, mobile apps and custom software for businesses.
              </p>
              <Link href="/contact/" className="btn btn-primary mt-6 !min-h-[2.75rem] !px-5">Start a project</Link>
            </div>
            <div>
              <h2 className="font-semibold border-b border-ink/80 pb-3">Related articles</h2>
              <div>
                {related.slice(0, 4).map((b) => <BlogCard key={b.slug} blog={b} compact />)}
              </div>
              <Link href="/blogs/" className="link inline-block mt-6">All articles</Link>
            </div>
          </div>
        </aside>
      </Container>
    </article>
  )
}
