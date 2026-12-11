import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  // Image optimization
  images: {
    minimumCacheTTL: 86400,
  },

  async redirects() {
    return [
      {
        source: "/tr/blog/kemerde-minta-hills-villalari",
        destination: "/tr/blog/kemer-villa",
        permanent: true,
      },
      {
        source: "/en/blog/villas-at-minta-hills-in-kemer",
        destination: "/en/blog/villas-in-kemer",
        permanent: true,
      },
      {
        source: "/de/blog/villen-von-minta-hills-in-kemer",
        destination: "/de/blog/villen-in-kemer",
        permanent: true,
      },
      {
        source: "/ru/blog/villy-minta-hills-v-kemere",
        destination: "/ru/blog/villy-v-kemere",
        permanent: true,
      },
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

const withNextIntl = createNextIntlPlugin(
  "./i18n/request.ts"
);

export default withNextIntl(nextConfig);
