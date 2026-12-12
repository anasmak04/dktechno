import type { NextConfig } from "next";

/**
 * STATIC_EXPORT=true  → génère un site 100 % statique dans /out
 *                       (GitHub Pages, Netlify, Cloudflare Pages…).
 * (cacheComponents est désactivé : incompatible avec output: "export",
 *  et inutile pour ce site au contenu statique.)
 * BASE_PATH=/dktechno → sous-dossier quand le site est servi sur
 *                       https://<utilisateur>.github.io/<repo>.
 */
const isStaticExport = process.env.STATIC_EXPORT === "true";
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    // 404 global : le site a un layout racine par langue (app/(ar) et app/[lang]).
    globalNotFound: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_BUILD_YEAR: String(new Date().getFullYear()),
  },
  ...(isStaticExport
    ? {
        output: "export" as const,
        basePath: basePath || undefined,
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {}),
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
