/** @type {import('next').NextConfig} */
const nextConfig = {
  output: process.env.NODE_ENV === 'production' ? 'standalone' : undefined,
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
