/** @type {import('next').NextConfig} */
const nextConfig = {
  // Netlify manages its own serverless/edge output via @netlify/plugin-nextjs.
  // Docker / Cloud Run uses standalone mode.
  output: process.env.NETLIFY ? undefined : (process.env.NODE_ENV === 'production' ? 'standalone' : undefined),
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  turbopack: {
    root: import.meta.dirname,
  },
  async redirects() {
    return [
      // Legacy path from an earlier build of the site. Google Search Console
      // reports it as a "Not found (404)" crawl error, and it may still be
      // linked externally — a 301 to the homepage clears the error and passes
      // any accumulated signal along instead of dropping it.
      {
        source: '/lander',
        destination: '/',
        permanent: true,
      },
      {
        source: '/lander/:path*',
        destination: '/',
        permanent: true,
      },
      // www.parkvahan.com currently serves a full 200 response, so the site is
      // reachable at two hostnames. Collapse it onto the canonical apex domain.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.parkvahan.com' }],
        destination: 'https://parkvahan.com/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'parkvahan.in' }],
        destination: 'https://parkvahan.com/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.parkvahan.in' }],
        destination: 'https://parkvahan.com/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'parkvahan.app' }],
        destination: 'https://parkvahan.com/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.parkvahan.app' }],
        destination: 'https://parkvahan.com/:path*',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
