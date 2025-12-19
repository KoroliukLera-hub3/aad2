import path from 'path';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  // Убираем длинные пути Windows из сборки
  outputFileTracingRoot: path.join(process.cwd()),

  typescript: {
    ignoreBuildErrors: true,
  },
  // Блок eslint УДАЛЕН, он больше не поддерживается здесь
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'upload.wikimedia.org',
      },
      {
        protocol: 'https',
        hostname: 'image.pollinations.ai',
      },
    ],
  },
  reactStrictMode: true,
}

export default nextConfig;