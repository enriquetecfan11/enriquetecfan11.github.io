import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import newsletter from "./src/lib/remark-newsletter.mjs";

// Dirección pública de la web. Es el único sitio donde hay que cambiarla:
// canonical, Open Graph, Schema.org, sitemap, robots.txt, RSS y llms.txt salen de aquí.
const site = "https://enriquetecfan11.github.io";

// Rutas que no deben aparecer en buscadores.
const hidden = /\/(404|blog-imagenes|rss\.xml|robots\.txt|llms\.txt)(\/|$)/;

export default defineConfig({
  site,
  integrations: [sitemap({ filter: (page) => !hidden.test(page) })],
  markdown: {
    remarkPlugins: [newsletter],
    extendDefaultPlugins: true, // mantiene tablas y demás extras de Markdown
    shikiConfig: { theme: "github-dark" },
  },
});
