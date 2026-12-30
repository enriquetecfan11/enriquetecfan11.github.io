export const NAME = "Enrique Rodríguez Vela";
export const ROLE = "Director de Proyectos Tecnológicos";
export const SPECIALTIES =
  "inteligencia artificial generativa, estrategia tecnológica, ingeniería de software y automatización";
// El lema va en dos partes: la segunda se destaca en naranja en la portada.
export const TAGLINE_START = "Construyendo el futuro con";
export const TAGLINE_HOT = "IA, estrategia y código";
export const TAGLINE = `${TAGLINE_START} ${TAGLINE_HOT}`;
export const HOME_DESCRIPTION =
  "Lidero proyectos tecnológicos, diseño soluciones y transformo ideas en productos reales, combinando estrategia, ingeniería de software e inteligencia artificial.";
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
