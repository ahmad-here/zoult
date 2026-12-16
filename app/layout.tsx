import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { MotionProvider } from "@/components/Motion";
import { services } from "@/data/company";
import {
  ADSENSE_CLIENT,
  CONTACT_EMAIL,
  GOOGLE_SITE_VERIFICATION,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINKS,
  absoluteUrl,
  asset,
} from "@/lib/site";

// Geist: a precise, neutral grotesque. Medium weights and tight tracking for headings.
const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL + "/"),
  title: {
    default: `${SITE_NAME} | Web, Mobile and Custom Software Development`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    url: absoluteUrl("/"),
    images: [{ url: asset("/images/og-image.png"), width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  verification: GOOGLE_SITE_VERIFICATION ? { google: GOOGLE_SITE_VERIFICATION } : undefined,
  other: ADSENSE_CLIENT ? { "google-adsense-account": ADSENSE_CLIENT } : undefined,
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const sameAs = Object.values(SOCIAL_LINKS).filter(Boolean);
  return (
    <html lang="en">
      <body className={`${geist.variable} font-sans antialiased bg-ink text-ink`}>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                "@id": absoluteUrl("/#organization"),
                name: SITE_NAME,
                url: absoluteUrl("/"),
                email: CONTACT_EMAIL,
                description: SITE_DESCRIPTION,
                logo: absoluteUrl("/images/og-image.png"),
                knowsAbout: services.map((s) => s.name),
                ...(sameAs.length ? { sameAs } : {}),
                contactPoint: { "@type": "ContactPoint", email: CONTACT_EMAIL, contactType: "sales" },
              },
              {
                "@type": "WebSite",
                name: SITE_NAME,
                url: absoluteUrl("/"),
                description: SITE_DESCRIPTION,
                publisher: { "@id": absoluteUrl("/#organization") },
              },
            ],
          }}
        />
        <MotionProvider>
          <Navbar />
          <main id="main" className="bg-paper">{children}</main>
          <Footer />
        </MotionProvider>
        {ADSENSE_CLIENT && (
          <Script
            id="adsense"
            async
            strategy="afterInteractive"
            crossOrigin="anonymous"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
          />
        )}
      </body>
    </html>
  );
}
