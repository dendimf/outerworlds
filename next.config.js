/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'assets.science.nasa.gov',
            },
            {
                protocol: 'https',
                hostname: 'upload.wikimedia.org',
            },
            {
                protocol: 'https',
                hostname: 'raw.githubusercontent.com',
            },
            {
                protocol: 'https',
                hostname: 'live.staticflickr.com',
            },
            {
                protocol: 'https',
                hostname: 'cdn.jsdelivr.net',
            },
            {
                protocol: 'https',
                hostname: 'www.spacex.com',
            },
            {
                protocol: 'https',
                hostname: 'images-assets.nasa.gov',
            },
            {
                protocol: 'https',
                hostname: 'images.unsplash.com',
            },
            {
                protocol: 'https',
                hostname: 'spacenews.com',
            },
            {
                protocol: 'https',
                hostname: 'i0.wp.com',
            },
            {
                protocol: 'https',
                hostname: 'planetary.s3.amazonaws.com',
            },
            {
                protocol: 'https',
                hostname: 'npr.brightspotcdn.com',
            },
            {
                protocol: 'https',
                hostname: 'www.nasa.gov',
            },
            {
                protocol: 'https',
                hostname: 'media.cnn.com',
            },
            {
                protocol: 'https',
                hostname: 'cdn.mos.cms.futurecdn.net',
            },
        ],
    },
    typescript: {
        ignoreBuildErrors: false,
    },
}

module.exports = nextConfig
