import { NAME, ROLE, GITHUB, LINKEDIN, NEWSLETTER, HOME_DESCRIPTION, BLOG_DESCRIPTION } from "../config";

// Datos estructurados (Schema.org). Las páginas se enlazan entre sí por @id.
export const person = (site: URL) => ({
  "@type": "Person",
  "@id": `${site}#persona`,
  name: NAME,
  jobTitle: ROLE,
  description: HOME_DESCRIPTION,
  url: `${site}`,
  image: `${site}enrique.webp`,
  sameAs: [GITHUB, LINKEDIN],
  knowsAbout: [
    "Dirección de proyectos tecnológicos",
    "Estrategia y arquitectura tecnológica",
    "Ingeniería de software e infraestructura",
    "Inteligencia artificial generativa",
    "Agentes de IA y sistemas multiagente",
    "Model Context Protocol (MCP)",
    "RAG y memoria persistente",
    "Automatización de procesos",
    "IA local",
  ],
});

export const website = (site: URL) => ({
  "@type": "WebSite",
  "@id": `${site}#web`,
  url: `${site}`,
  name: NAME,
  description: HOME_DESCRIPTION,
  inLanguage: "es",
  publisher: { "@id": `${site}#persona` },
});

export const blog = (site: URL) => ({
  "@type": "Blog",
  "@id": `${site}blog/#blog`,
  url: `${site}blog/`,
  name: NEWSLETTER,
  alternateName: `Blog de ${NAME}`,
  description: BLOG_DESCRIPTION,
  inLanguage: "es",
  isPartOf: { "@id": `${site}#web` },
  author: { "@id": `${site}#persona` },
});

export const breadcrumbs = (site: URL, items: [string, string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: new URL(path, site).href,
  })),
});
