const airportBackend = (process.env.AIRPORT_BACKEND_URL || 'http://127.0.0.1:8080').replace(/\/+$/, '')

/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [{ source: '/airport-api/:path*', destination: airportBackend + '/api/:path*' }]
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
