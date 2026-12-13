import type { NextConfig } from "next";

// Static export so the site can be served by GitHub Pages.
// PAGES_BASE_PATH is set by the deploy workflow (e.g. "/portfolio").
const config: NextConfig = {
  output: "export",
  basePath: process.env.PAGES_BASE_PATH || "",
  images: { unoptimized: true },
};
export default config;
