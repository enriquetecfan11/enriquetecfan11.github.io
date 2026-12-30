# Portfolio de Enrique Rodríguez Vela

Director de Proyectos Tecnológicos especializado en inteligencia artificial generativa, estrategia, ingeniería de software y automatización. *Construyendo el futuro con IA, estrategia y código.*

Este repositorio contiene mi web personal.

**Ver la web:** https://enriquetecfan11.github.io/

## Qué hay en la web

- **Sobre mí**: del desarrollo de software a la dirección de proyectos tecnológicos.
- **Especialidades**: dirección de proyectos, estrategia y arquitectura, IA y automatización, software e infraestructura.
- **Proyectos destacados**: Mara OS, [AgentDesk](https://github.com/enriquetecfan11/AgentDesk), [MeetFind](https://github.com/enriquetecfan11/MeetFind) y [Biavent](https://biavent.com).
- **Automatización**: arquitectura de orquestación de agentes y cuatro tareas de ejemplo, con supervisión humana.
- **AI Lab**: modelos en local, homelab, agentes a prueba, Raspberry Pi y ESP32.
- **Newsletter**: últimas ediciones de «Mantente al día con la IA».
- **Stack**: tecnologías según su papel en un sistema de IA.
- **Blog**: en [`/blog`](https://enriquetecfan11.github.io/blog/).

Hay una terminal escondida. Pista: pulsa mi nombre, arriba a la izquierda.

## Cómo está hecha

Toda la web se genera con [Astro](https://astro.build): la portada y el blog comparten cabecera, estilos y metadatos. El resultado es HTML estático y la portada no usa librerías de JavaScript.

| Ruta | Contenido |
|---|---|
| `src/pages/index.astro` | Portada: textos, estilos y código |
| `src/pages/blog/` | Listado y entradas del blog |
| `src/pages/404.astro` | Página de error |
| `src/layouts/`, `src/components/`, `src/styles/` | Metadatos, cabecera, pie y estilos comunes |
| `src/styles/motion.css`, `src/components/Motion.astro` | Sistema de movimiento: duraciones, curvas, entradas y actividad |
| `src/config.ts` | Nombre, cargo, lema, menú, descripciones y perfiles |
| `src/styles/base.css` | Colores, tipografía y radios |
| `newsletter/` | Entradas del blog en Markdown y sus imágenes |
| `public/` | Imágenes e iconos |

`sitemap-index.xml`, `robots.txt`, `rss.xml` y `llms.txt` se generan solos en cada publicación.

### Publicar una entrada

Sube un archivo Markdown a la carpeta [`newsletter/`](newsletter). Las instrucciones están en su [README](newsletter/README.md).

El listado, el sitemap, el RSS y `llms.txt` se actualizan solos. El RSS lleva el texto completo de cada entrada.

## Desarrollo

Requiere Node.js 20 o superior.

```bash
npm ci
npm run build
npm run preview
```

## Publicación

Cada cambio en `main` se publica en GitHub Pages con GitHub Actions.

## Usar un dominio propio

1. En el proveedor del dominio, crear los registros DNS que indica la [guía de GitHub Pages](https://docs.github.com/es/pages/configuring-a-custom-domain-for-your-github-pages-site).
2. En el repositorio, ir a Settings > Pages, escribir el dominio en Custom domain y activar Enforce HTTPS.
3. Cambiar la constante `site` de `astro.config.mjs` y subir el cambio a `main`. Las demás direcciones salen de ahí.

## Licencias de terceros

En [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Contacto

[LinkedIn](https://www.linkedin.com/in/enrique-rodriguez-vela/) · [GitHub](https://github.com/enriquetecfan11) · [kikerodrivela@gmail.com](mailto:kikerodrivela@gmail.com)
