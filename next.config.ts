import type { NextConfig } from "next";

/**
 * External catalogue photos are rendered through the dedicated HTTPS-only native image
 * component, so the business can change its public image host without a wildcard remotePatterns
 * allowance. Locally configured photos continue to use next/image.
 */
const nextConfig: NextConfig = {};

export default nextConfig;
