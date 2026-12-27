import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  /* Direcciones con barra final: /es/#menu en vez de /es#menu. /es redirige a /es/. */
  trailingSlash: true,
  cacheComponents: true,
  partialPrefetching: true,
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
