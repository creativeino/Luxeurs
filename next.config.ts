import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      { source: "/shop", destination: "/collections/pret-wear", permanent: false },
      { source: "/shop/:slug", destination: "/collections/:slug", permanent: false },
      { source: "/product/:slug", destination: "/products/:slug", permanent: false },
      { source: "/collections", destination: "/collections/pret-wear", permanent: false },
      { source: "/about", destination: "/pages/about", permanent: false },
      { source: "/contact", destination: "/pages/contact", permanent: false },
      { source: "/faqs", destination: "/pages/faqs", permanent: false },
    ];
  },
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
