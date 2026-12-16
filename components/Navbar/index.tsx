'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'motion/react'
import Logo from '../Logo'
import { ArrowRight } from '../Icons'

const links = [
  { href: '/services/', label: 'Services' },
  { href: '/#process', label: 'Process' },
  { href: '/about/', label: 'About' },
  { href: '/blogs/', label: 'Insights' },
  { href: '/contact/', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  const close = () => setOpen(false)

  // Escape closes the menu and returns focus to the toggle; lock page scroll while open.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflowY = 'hidden'
    panelRef.current?.querySelector<HTMLElement>('a')?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflowY = ''
    }
  }, [open])

  const isActive = (href: string) => !href.includes('#') && pathname.startsWith(href.replace(/\/$/, ''))

  return (
    <header className="on-dark sticky top-0 z-50 bg-ink text-paper border-b border-white/[0.08]">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-neon focus:text-ink focus:px-4 focus:py-2 focus:rounded-full">
        Skip to content
      </a>
      <nav className="max-w-[1200px] mx-auto h-[4.25rem] px-5 md:px-8 flex items-center justify-between gap-6" aria-label="Main">
        <Link href="/" aria-label="Zoult Developers home" onClick={close}>
          <Logo />
        </Link>

        <ul className="hidden lg:flex items-center gap-0.5 text-[0.925rem]">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={isActive(l.href) ? 'page' : undefined}
                className={`rounded-full px-3.5 py-2 transition-colors hover:text-paper ${isActive(l.href) ? 'text-paper bg-white/[0.08]' : 'text-fog'}`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Link href="/contact/" className="btn btn-primary hidden sm:inline-flex !min-h-[2.5rem] !py-2 !px-4 !text-[0.9rem]">
            Start a project
            <ArrowRight className="btn-arrow w-3.5 h-3.5" />
          </Link>
          <button
            ref={toggleRef}
            onClick={() => setOpen(!open)}
            className="lg:hidden grid place-items-center w-11 h-11 -mr-2 rounded-full hover:bg-white/[0.06]"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={panelRef}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden fixed inset-x-0 top-[4.25rem] bottom-0 h-[calc(100dvh-4.25rem)] bg-ink text-paper overflow-y-auto"
          >
            <ul className="px-5 py-4">
              {links.map((l, i) => (
                <motion.li
                  key={l.href}
                  className="border-b border-white/[0.08]"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.05 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link href={l.href} onClick={close} className="flex items-center justify-between py-5 text-[1.6rem] heading text-paper hover:text-neon transition-colors">
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="px-5 pt-4 pb-10">
              <Link href="/contact/" onClick={close} className="btn btn-primary w-full !min-h-[3.25rem]">
                Start a project
                <ArrowRight className="btn-arrow w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
