import type { NextConfig } from "next";

const securityHeaders = [
  // Prevent clickjacking
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  // Prevent MIME-type sniffing
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Limit referrer info
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Force HTTPS for 2 years + preload
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  // Restrict powerful browser APIs we don't use
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  // XSS legacy (harmless, some scanners still check)
  { key: "X-XSS-Protection", value: "0" },
  // CSP: allow self, inline for Next.js styles, Google Maps iframe, WhatsApp, own images
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "img-src 'self' data: https: blob:",
      "font-src 'self' data: https://fonts.gstatic.com",
      "frame-src https://www.google.com https://maps.google.com",
      "connect-src 'self' https:",
      "frame-ancestors 'self'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  // Serves app/global-not-found.tsx for URLs that match no route. Still flagged
  // experimental in Next 16.1.6 (defaults to false).
  experimental: {
    globalNotFound: true,
  },
  poweredByHeader: false,
  compress: true,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
  /**
   * Locale routing. Arabic is served from /ar/*; English keeps the bare paths
   * and is rewritten onto the internal /en tree, so /about renders
   * app/[lang]/about with lang="en" while the address bar still reads /about.
   *
   * This used to live in src/proxy.ts. It moved here because plain config
   * rules run on every host, while the Next 16 proxy file is Node-only and
   * only experimentally supported by the Cloudflare (OpenNext) adapter.
   */
  async redirects() {
    return [
      // /en/* is internal only: redirect so English has exactly one public URL.
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path*", destination: "/:path*", permanent: true },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/en" },
        // Everything that is not Arabic, a Next internal, or a file with an
        // extension (public assets, llms.txt, robots.txt, sitemap.xml).
        {
          source: "/:path((?!ar$|ar/|en$|en/|_next/|.*\\.).+)",
          destination: "/en/:path",
        },
      ],
    };
  },
};

export default nextConfig;
