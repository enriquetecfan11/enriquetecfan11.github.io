# Portfolio de Enrique Rodríguez Vela

Director de proyectos de IA y especialista en inteligencia artificial generativa. Este repositorio contiene mi web personal.

**Ver la web:** https://enriquetecfan11.github.io/

## Qué hay en la web

- **Sobre mí**: del desarrollo de software a la inteligencia artificial.
- **Inteligencia artificial**: especialidades, de la estrategia y los agentes a la IA local.
- **Proyectos destacados**: Mara OS, [AgentDesk](https://github.com/enriquetecfan11/AgentDesk), [MeetFind](https://github.com/enriquetecfan11/MeetFind) y [Biavent](https://biavent.com).
- **Automatización**: arquitectura de orquestación de agentes y cuatro tareas de ejemplo, con supervisión humana.
- **AI Lab**: modelos en local, homelab, agentes a prueba, Raspberry Pi y ESP32.
- **Publicaciones**: selección de LinkedIn sobre IA.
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
| `src/config.ts` | Nombre, menú, descripciones y perfiles |
| `content/blog/` | Entradas del blog en Markdown |
| `public/` | Imágenes e iconos |

`sitemap-index.xml`, `robots.txt`, `rss.xml` y `llms.txt` se generan solos en cada publicación.

### Publicar una entrada

Crea un archivo en `content/blog/`. Su nombre será la dirección: `mi-entrada.md` se publica en `/blog/mi-entrada/`.

```markdown
---
title: Título de la entrada
description: Resumen de una frase para el listado, los buscadores y las redes.
date: 2026-12-26
author: Enrique Rodríguez Vela
tags: [agentes, n8n]
image: /blog-imagenes/mi-entrada.webp
imageAlt: Descripción de la imagen
draft: true
---

Texto en Markdown.
```

| Campo | Obligatorio | Uso |
|---|---|---|
| `title`, `description`, `date` | Sí | Sin ellos la web no se compila y el error indica el archivo |
| `author` | No | Por defecto, Enrique Rodríguez Vela |
| `tags` | No | Lista de etiquetas |
| `image`, `imageAlt` | No | Imagen de cabecera y de vista previa al compartir. El archivo va en `public/blog-imagenes/`, mejor a 1600 × 840 px. Van siempre juntos. Sin imagen, la portada es una tarjeta perforada con el título |
| `draft` | No | Con `true`, la entrada solo se ve en local con `npm run dev` |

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
