/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // One 404 page for both languages: app/global-not-found.js
  experimental: { globalNotFound: true },
  // The language switch once linked to this address
  redirects: async () => [{ source: "/en/index", destination: "/en", permanent: true }],
  // Thumbnails of live streams
  images: { remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }] },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
