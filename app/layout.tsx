import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const poppins = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: '--font-poppins', display: 'swap' });

export const metadata: Metadata = {
  title: 'ParkVahan - Smart Parking Solutions',
  description: 'Find and reserve smart parking before you arrive. Enterprise-grade parking management powered by AI.',
  generator: 'v0.app',
  openGraph: {
    title: 'ParkVahan - Smart Parking Solutions',
    description: 'Find and reserve smart parking before you arrive.',
    url: 'https://parkvahan.com',
    siteName: 'ParkVahan',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ParkVahan - Smart Parking Solutions',
    description: 'Find and reserve smart parking before you arrive.',
  },
  icons: {
    icon: '/icon.svg',
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${poppins.variable} bg-background`}>
      <head>
        <script type="application/ld+json" suppressHydrationWarning>
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'ParkVahan',
            description: 'Smart parking solutions platform',
            url: 'https://parkvahan.com',
          })}
        </script>
      </head>
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
