import type { NextConfig } from 'next'

// GitHub Pages serves the site under /creative-portfolio; locally it runs at the root.
const basePath = process.env.PAGES_BASE_PATH ?? ''

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  // Every page becomes folder/index.html, which static hosts resolve without guessing.
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
}

export default nextConfig
