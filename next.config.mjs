const isProd = process.env.NODE_ENV === 'production'
const basePath = isProd ? '/PersonalWebsite' : ''

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(isProd
    ? {
        output: 'export',
        basePath,
      }
    : {
        async redirects() {
          return [
            {
              source: '/PersonalWebsite',
              destination: '/',
              permanent: false,
            },
          ]
        },
      }),
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: ['04cb467e0637eb.lhr.life', '*.lhr.life'],
}

export default nextConfig
