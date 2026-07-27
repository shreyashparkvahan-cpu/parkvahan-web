import type { Metadata, Viewport } from 'next'
import { Poppins } from 'next/font/google'
import Script from 'next/script'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { AMBUGRID_URL, COMPANY_NAME, CONTACT_EMAIL, PLAY_STORE_URL, SITE_NAME, SITE_URL, SOCIAL_URLS } from '@/lib/site'
import { FAQ_GROUPS } from '@/lib/faq-content'

const poppins = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: '--font-poppins', display: 'swap' });

const TITLE = 'ParkVahan – Smart Parking App: Find, Reserve & Pay for Parking'
const DESCRIPTION =
  'Find nearby parking on a live map, reserve a slot, pay securely, and enter with a QR code. ParkVahan is the smart parking Android app for drivers, parking owners, and guards across India.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DESCRIPTION,
  keywords: [
    'smart parking app',
    'parking booking app India',
    'find parking near me',
    'reserve parking online',
    'book parking slot',
    'parking management system',
    'QR code parking',
    'parking owner dashboard',
    'ParkVahan',
    'AmbuGrid System',
    'smart parking',
    'park and ride',
    'car park',
  ],
  authors: [{ name: COMPANY_NAME, url: AMBUGRID_URL }],
  creator: COMPANY_NAME,
  publisher: COMPANY_NAME,
  category: 'travel',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: SITE_URL,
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
  verification: {
    google: 'YOUR_GOOGLE_VERIFICATION_TOKEN_HERE',
    other: {
      'msvalidate.01': 'YOUR_BING_VERIFICATION_TOKEN_HERE',
    }
  }
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#000000',
}

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/icon-192.png`,
    description: 'Smart parking platform for drivers, parking owners, and guards.',
    email: CONTACT_EMAIL,
    areaServed: 'IN',
    parentOrganization: { '@type': 'Organization', name: COMPANY_NAME, url: AMBUGRID_URL },
    sameAs: Object.values(SOCIAL_URLS),
    contactPoint: { '@type': 'ContactPoint', email: CONTACT_EMAIL, contactType: 'customer support' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'MobileApplication',
    name: SITE_NAME,
    operatingSystem: 'Android',
    applicationCategory: 'TravelApplication',
    installUrl: PLAY_STORE_URL,
    description: DESCRIPTION,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    publisher: { '@type': 'Organization', name: COMPANY_NAME, url: AMBUGRID_URL },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_GROUPS.flatMap((group) => group.items).map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  },
]

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${poppins.variable} bg-background`}>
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
        <script type="application/ld+json" suppressHydrationWarning>
          {JSON.stringify(jsonLd)}
        </script>
      </head>
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
