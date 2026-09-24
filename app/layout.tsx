import type { Metadata, Viewport } from 'next'
import { Instrument_Serif, Poppins } from 'next/font/google'
import Script from 'next/script'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { AMBUGRID_URL, BING_SITE_VERIFICATION, COMPANY_NAME, GOOGLE_SITE_VERIFICATION, SITE_NAME, SITE_URL } from '@/lib/site'
import { appSchema, organizationSchema, websiteSchema } from '@/lib/seo'

const poppins = Poppins({ subsets: ["latin", "devanagari"], weight: ["300", "400", "500", "600", "700"], variable: '--font-poppins', display: 'swap' });

// Display serif used for the editorial accents on the About page.
const instrumentSerif = Instrument_Serif({ subsets: ["latin"], weight: ["400"], style: ["normal", "italic"], variable: '--font-serif-display', display: 'swap' });

const TITLE = 'ParkVahan – Smart Parking App to Find, Reserve & Pay for Parking'
const DESCRIPTION =
  'ParkVahan (also written Park Vahan) is a smart parking app for India. Find nearby parking on a live map, reserve a slot, pay securely, and enter with a QR code — built for drivers, parking owners, and guards.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DESCRIPTION,
  keywords: [
    'ParkVahan',
    'Park Vahan',
    'ParkVahan app',
    'Park Vahan app',
    'ParkVahan parking',
    'smart parking app',
    'parking booking app India',
    'find parking near me',
    'reserve parking online',
    'book parking slot',
    'parking management system',
    'QR code parking',
    'parking owner dashboard',
    'AmbuGrid System',
  ],
  authors: [{ name: COMPANY_NAME, url: AMBUGRID_URL }],
  creator: COMPANY_NAME,
  publisher: COMPANY_NAME,
  category: 'travel',
  // No canonical default here — every route declares its own. A layout-level
  // canonical of '/' silently points sub-pages at the homepage.
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: 'en_IN',
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-icon-180.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  // Emitted only when the token is actually configured in the environment.
  // A placeholder value here publishes a bogus verification tag to every page.
  ...(GOOGLE_SITE_VERIFICATION || BING_SITE_VERIFICATION
    ? {
        verification: {
          ...(GOOGLE_SITE_VERIFICATION ? { google: GOOGLE_SITE_VERIFICATION } : {}),
          ...(BING_SITE_VERIFICATION ? { other: { 'msvalidate.01': BING_SITE_VERIFICATION } } : {}),
        },
      }
    : {}),
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#000000',
}

// Site-wide entity graph. FAQPage schema deliberately lives on the pages that
// actually show the questions (home + /faq) rather than here — emitting it from
// the root layout put FAQ markup on /privacy and /terms, which have no FAQ
// content and is a structured-data policy violation.
const jsonLd = [organizationSchema, websiteSchema, appSchema]

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-IN" className={`${poppins.variable} ${instrumentSerif.variable} bg-background`}>
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-NWSZNNXFL7"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-NWSZNNXFL7');
          `}
        </Script>
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
