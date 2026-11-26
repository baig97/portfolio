import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

const vercelProductionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const vercelProductionOrigin = vercelProductionHost ? `https://${vercelProductionHost}` : undefined;

export default defineConfig({
  site: process.env.SITE_URL || vercelProductionOrigin || process.env.CF_PAGES_URL || "http://localhost:4321",
  output: "static",
  trailingSlash: "always",
  integrations: [react(), mdx()],
  vite: { plugins: [tailwindcss()] },
});
