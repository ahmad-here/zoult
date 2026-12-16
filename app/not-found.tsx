import Link from 'next/link'
import { ZMark } from '@/components/Logo'

export const metadata = { title: 'Page Not Found', robots: { index: false } }

export default function NotFound() {
  return (
    <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-16 sm:py-24 md:py-32 grid gap-12 md:grid-cols-[auto_1fr] md:items-center">
      <ZMark className="w-28 h-28 md:w-40 md:h-40 text-neon drop-shadow-[0_10px_30px_rgba(180,227,0,0.35)]" />
      <div>
        <p className="font-semibold text-mist">Error 404</p>
        <h1 className="display text-[2.6rem] sm:text-[3.6rem] mt-2">This page doesn&apos;t exist.</h1>
        <p className="text-lg text-mist mt-5 max-w-[32rem]">It may have moved, or the link may be mistyped. Try one of these instead.</p>
        <div className="mt-9 flex flex-wrap gap-x-6 gap-y-4">
          <Link href="/" className="btn btn-primary">Go to the homepage</Link>
          <Link href="/services/" className="btn btn-secondary">See our services</Link>
        </div>
      </div>
    </div>
  )
}
