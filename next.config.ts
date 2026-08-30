import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts')

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [420, 640, 828, 1080, 1200, 1600, 1920, 2560],
  },
  experimental: {
    optimizePackageImports: ['motion', 'gsap'],
  },
}

export default withNextIntl(nextConfig)
