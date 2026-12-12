import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://www.abdullahbaig.dev",
  output: "static",
  trailingSlash: "always",
  integrations: [react(), mdx()],
  vite: { plugins: [tailwindcss()] },
});
