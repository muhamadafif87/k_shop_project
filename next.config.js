/** @type {import('next').NextConfig} */
const nextConfig = {
  // Disable Turbopack for now (more stable with Tailwind)
  // turbopack is causing issues with Node.js core modules
  
  // Configure webpack to handle Node.js modules properly
  webpack: (config, { isServer }) => {
    if (!isServer) {
      // Don't resolve Node.js core modules on the client
      config.resolve.fallback = {
        fs: false,
        path: false,
        v8: false,
        crypto: false,
        stream: false,
        buffer: false,
        util: false,
        assert: false,
        http: false,
        https: false,
        os: false,
        url: false,
        zlib: false,
      };
    }
    return config;
  },
}

module.exports = nextConfig