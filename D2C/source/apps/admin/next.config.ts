// Next.js settings for the admin app.
import type { NextConfig } from "next";

const config: NextConfig = {
  // The browser calls /api/... on this app; Next.js passes it to the gateway.
  // Same origin for the browser, so no CORS setup is needed.
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${process.env.GATEWAY_URL ?? "http://localhost:4000"}/api/:path*` }];
  },
};

export default config;
