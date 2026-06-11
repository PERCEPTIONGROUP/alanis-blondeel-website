import type { NextConfig } from "next";

/*
  Default config is empty (used by `next dev` and a normal/Vercel build, where
  the locale `proxy.ts` and next/image optimization work).

  When GH_PAGES=true (the GitHub Pages workflow) we produce a static export:
  no server, so middleware is dropped, images use a custom loader that prepends
  the base path, and the site is served from the repository sub-path.
*/

const isPages = process.env.GH_PAGES === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = isPages
  ? {
      output: "export",
      trailingSlash: true,
      basePath,
      images: {
        loader: "custom",
        loaderFile: "./image-loader.js",
      },
    }
  : {};

export default nextConfig;
