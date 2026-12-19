import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

// Garde-fou de mise en ligne : sans URL publique, canoniques, sitemap et images
// de partage pointeraient vers localhost (voir src/config/site.ts).
if (!isDev && !process.env.NEXT_PUBLIC_SITE_URL?.trim() && !process.env.VERCEL_PROJECT_PRODUCTION_URL) {
  console.warn("\n⚠ NEXT_PUBLIC_SITE_URL n'est pas défini : les liens absolus utiliseront http://localhost:3000.\n");
}

/**
 * Content Security Policy.
 * - 'unsafe-inline' pour les scripts : requis par l'hydratation de Next.js
 *   sans nonce (le site est entièrement prérendu ; un nonce imposerait un
 *   rendu dynamique de chaque page). Aucun script tiers n'est autorisé.
 * - 'unsafe-eval' uniquement en développement (rechargement à chaud).
 * Voir docs/DECISIONS.md.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws:" : ""}`,
  "frame-ancestors 'none'",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
