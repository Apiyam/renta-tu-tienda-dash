/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: '/login', destination: '/', permanent: true },
      { source: '/clientes/login', destination: '/', permanent: true },
      { source: '/clientes', destination: '/ventas', permanent: true },
      { source: '/clientes/:path*', destination: '/:path*', permanent: true },
    ]
  },
}

module.exports = nextConfig
