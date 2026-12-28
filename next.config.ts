import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@electric-sql/pglite"],
  async redirects() {
    return [
      {
        source: "/abigails-garden",
        destination: "/summer-salons",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
