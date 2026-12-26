import type { APIContext } from "astro";

export const get = ({ site }: APIContext) => ({
  body: `User-agent: *
Allow: /

Sitemap: ${site}sitemap-index.xml
`,
});
