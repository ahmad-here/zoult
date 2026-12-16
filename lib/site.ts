// Central site configuration. Override with environment variables at build time.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || ''

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://zoult.wasmer.app'
).replace(/\/$/, '')

export const SITE_NAME = 'Zoult Developers'
export const SITE_SHORT_NAME = 'Zoult'
export const SITE_TAGLINE = 'Web, mobile and custom software, designed, built and maintained by one team'
export const SITE_DESCRIPTION =
  'Zoult Developers is a software development company. We design, build and maintain web applications, mobile apps, custom business software, cloud infrastructure and AI integrations.'

export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'zoultdevelopers@gmail.com'

// Optional form service endpoint (e.g. a Formspree form URL, https://formspree.io/f/xxxxxxx).
// When set, the contact form sends messages directly; when empty, it opens the visitor's email app.
export const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || ''

// Google AdSense publisher id, e.g. "ca-pub-1234567890123456". Ads load only when set.
export const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT || ''

// Google Search Console HTML-tag verification code (content attribute only).
export const GOOGLE_SITE_VERIFICATION = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || ''

// Social profiles: leave empty to hide an icon.
export const SOCIAL_LINKS = {
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || '',
  github: process.env.NEXT_PUBLIC_GITHUB_URL || '',
  twitter: process.env.NEXT_PUBLIC_TWITTER_URL || '',
  facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || '',
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || '',
}

/** Prefix a public/ asset path with the deployment base path. */
export const asset = (path: string) => `${BASE_PATH}${path}`

/** Absolute URL for a site path (used in sitemap, canonical, JSON-LD). */
export const absoluteUrl = (path = '/') => `${SITE_URL}${path === '/' ? '/' : path}`
