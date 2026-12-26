export const NAME = "Enrique Rodríguez Vela";
export const ROLE =
  "Director de proyectos de IA y especialista en inteligencia artificial generativa";
export const HOME_DESCRIPTION =
  "Lidero proyectos de IA generativa: defino la estrategia, diseño la arquitectura y dirijo el desarrollo de agentes y automatizaciones que conectan modelos, herramientas, datos e infraestructura real.";
export const NEWSLETTER = "Mantente al día con la IA";
export const BLOG_DESCRIPTION =
  "Mantente al día con la IA: la newsletter de Enrique Rodríguez Vela sobre agentes, automatización y modelos en local, publicada en su blog.";
export const GITHUB = "https://github.com/enriquetecfan11";
export const LINKEDIN = "https://www.linkedin.com/in/enrique-rodriguez-vela/";

// Menú principal. «near» marca la opción como activa cuando se lee otra sección relacionada.
export const MENU: { text: string; href?: string; near?: string; items?: [string, string][] }[] = [
  { text: "Sobre mí", href: "/#sobre" },
  {
    text: "Especialidades",
    items: [
      ["IA", "/#ia"],
      ["Automatización", "/#automatizacion"],
      ["Stack", "/#stack"],
    ],
  },
  { text: "Proyectos", href: "/#proyectos" },
  { text: "AI Lab", href: "/#lab" },
  { text: "Blog", href: "/blog/", near: "publicaciones" },
];
