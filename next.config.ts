import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

/**
 * External catalogue photos are rendered through the dedicated HTTPS-only native image
 * component, so the project does not need a broad wildcard remotePatterns allowance.
 * Locally configured photos continue to use next/image.
 */
const nextConfig: NextConfig = {
  // mysql2 uses Node.js networking APIs and must stay in the Node.js runtime.
  serverExternalPackages: ["mysql2"],
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
