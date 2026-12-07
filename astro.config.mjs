import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://kyledonald.com",
  integrations: [mdx(), sitemap()],
  build: { inlineStylesheets: "always" },
  redirects: { "/about": "/", "/contact": "/", "/writing": "/blog" },
  vite: { plugins: [tailwindcss()] },
});
