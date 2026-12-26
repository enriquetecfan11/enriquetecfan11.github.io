import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Dirección pública de la web. Es el único sitio donde hay que cambiarla:
// canonical, Open Graph, Schema.org, sitemap, robots.txt, RSS y llms.txt salen de aquí.
const site = "https://enriquetecfan11.github.io";

// Páginas que solo redirigen o que no deben aparecer en buscadores.
const hidden = /\/(projects|PersonalWebPage|404|rss\.xml|robots\.txt|llms\.txt)(\/|$)/;

export default defineConfig({
  site,
  integrations: [sitemap({ filter: (page) => !hidden.test(page) })],
  markdown: { shikiConfig: { theme: "github-dark" } },
});
