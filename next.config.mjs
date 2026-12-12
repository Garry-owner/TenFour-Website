/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  experimental: {
    // Keeps Next.js from writing its build cache, which can record the values
    // of environment variables (such as secrets) into files Netlify scans.
    turbopackFileSystemCacheForBuild: false,
  },
  async rewrites() {
    // Demo only. Serves the standalone preview at a clean URL.
    // Does not change any existing page.
    return {
      afterFiles: [
        { source: '/demo/wow-hero', destination: '/demo/wow-hero/index.html' },
        { source: '/demo/wow-hero/', destination: '/demo/wow-hero/index.html' },
      ],
    }
  },
}

export default nextConfig
