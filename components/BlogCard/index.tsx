import Link from 'next/link'
import { type Blog, blogImage, formatDate, readingTime } from '@/data/blogs'

export default function BlogCard({
  blog,
  compact = false,
  headingLevel = 'h3',
  tone = 'light',
}: {
  blog: Blog
  compact?: boolean
  headingLevel?: 'h2' | 'h3'
  tone?: 'light' | 'dark'
}) {
  const href = `/blogs/${blog.slug}/`
  const H = headingLevel
  const dark = tone === 'dark'
  const muted = dark ? 'text-fog' : 'text-mist'

  if (compact) {
    return (
      <Link href={href} className="flex gap-4 items-start group py-4 border-b border-line">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={blogImage(blog)} alt="" width={96} height={64} loading="lazy" className="w-24 h-16 flex-shrink-0 object-cover rounded-lg" />
        <span>
          <span className="block font-medium text-[0.95rem] leading-snug group-hover:underline underline-offset-4">{blog.title}</span>
          <span className="block text-sm text-mist mt-1">{formatDate(blog.date)}</span>
        </span>
      </Link>
    )
  }

  return (
    <article className="group relative flex flex-col h-full">
      <div className={`overflow-hidden aspect-[16/9] rounded-2xl border ${dark ? 'border-white/10 bg-ink-2' : 'border-line bg-paper-2'}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={blogImage(blog)}
          alt=""
          width={1200}
          height={675}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </div>
      <p className={`mt-5 text-sm font-medium ${muted}`}>{blog.category}</p>
      <H className="subheading text-xl mt-2">
        <Link href={href} className={`after:absolute after:inset-0 decoration-1 underline-offset-4 group-hover:underline ${dark ? 'decoration-neon' : ''}`}>
          {blog.title}
        </Link>
      </H>
      <p className={`text-[0.95rem] mt-2.5 flex-1 line-clamp-3 ${muted}`}>{blog.description}</p>
      <p className={`text-sm mt-4 flex gap-4 ${muted}`}>
        <time dateTime={blog.date}>{formatDate(blog.date)}</time>
        <span>{readingTime(blog.content)} min read</span>
      </p>
    </article>
  )
}
