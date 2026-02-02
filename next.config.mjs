import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin()

/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'standalone',
    async rewrites() {
        return [
            // anchor with ^ is fine too; pick one style
            {
                source: '/api/:path*',
                destination: 'http://space-vision-backend:4001/api/:path*',
            },
            // or: { source: '^/api(?:/|$)(.*)$', destination: 'http://space-vision-backend:4001/api/$1' },
        ]
    },
    experimental: {
        serverComponentsExternalPackages: ['mongoose'],
    },
}

export default withNextIntl(nextConfig)
