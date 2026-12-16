import Link from 'next/link'
import { CONTACT_EMAIL, SITE_NAME } from '@/lib/site'
import { services } from '@/data/company'
import Socialmedia from '../Socialmedia'
import Logo from '../Logo'

const company = [
  { href: '/about/', label: 'About us' },
  { href: '/#process', label: 'How we work' },
  { href: '/blogs/', label: 'Insights' },
  { href: '/websites/', label: 'Useful websites' },
  { href: '/contact/', label: 'Contact' },
]

const legal = [
  { href: '/privacy-policy/', label: 'Privacy policy' },
  { href: '/terms/', label: 'Terms and conditions' },
  { href: '/disclaimer/', label: 'Disclaimer' },
]

export default function Footer() {
  return (
    <footer className="on-dark bg-ink text-fog border-t border-white/[0.08]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 pt-20 pb-10">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo tone="dark" />
            <p className="mt-5 max-w-xs text-[0.95rem] leading-relaxed">
              A software development company building web apps, mobile apps and custom business software.
            </p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="inline-block mt-5 text-paper font-medium underline decoration-neon/60 decoration-1 underline-offset-[5px] hover:text-neon hover:decoration-neon transition-colors">
              {CONTACT_EMAIL}
            </a>
            <Socialmedia className="mt-6" />
          </div>

          <FooterList title="Services" items={services.map((s) => ({ href: `/services/#${s.id}`, label: s.name }))} />
          <FooterList title="Company" items={company} />
          <FooterList title="Legal" items={legal} />
        </div>

        <div className="mt-16 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row gap-3 justify-between text-sm">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
          <Link href="/contact/" className="text-paper hover:text-neon">
            Start a project
          </Link>
        </div>
      </div>
    </footer>
  )
}

function FooterList({ title, items }: { title: string; items: { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className="text-paper font-medium text-[0.95rem] mb-4">{title}</h2>
      <ul className="space-y-2.5 text-[0.95rem]">
        {items.map((i) => (
          <li key={i.href}>
            <Link href={i.href} className="hover:text-paper transition-colors">
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
