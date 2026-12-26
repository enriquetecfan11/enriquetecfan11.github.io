# Portfolio de Enrique Rodríguez Vela

Director de proyectos de IA y especialista en inteligencia artificial generativa. Este repositorio contiene mi web personal.

**Ver la web:** https://enriquetecfan11.github.io/PersonalWebPage/

## Qué hay en la web

- **Sobre mí**: del desarrollo de software a la inteligencia artificial.
- **Inteligencia artificial**: especialidades, de la estrategia y los agentes a la IA local.
- **Proyectos destacados**: Mara OS, [AgentDesk](https://github.com/enriquetecfan11/AgentDesk), [MeetFind](https://github.com/enriquetecfan11/MeetFind) y [Biavent](https://biavent.com).
- **Automatización**: arquitectura de orquestación de agentes y cuatro tareas de ejemplo, con supervisión humana.
- **AI Lab**: modelos en local, homelab, agentes a prueba, Raspberry Pi y ESP32.
- **Publicaciones**: selección de LinkedIn sobre IA.
- **Stack**: tecnologías según su papel en un sistema de IA.
- **Blog**: en [`/blog`](https://enriquetecfan11.github.io/PersonalWebPage/blog/).

Hay una terminal escondida. Pista: pulsa mi usuario, arriba a la izquierda.

## Cómo está hecha

La portada es una sola página en HTML, CSS y JavaScript, sin dependencias de JavaScript. El blog y la página de proyectos usan [Astro](https://astro.build) y Tailwind CSS.

| Ruta | Contenido |
|---|---|
| `public/index.html` | Portada: textos, estilos y código |
| `public/*.webp`, `public/og.jpg` | Avatar, capturas de los proyectos e imagen para redes |
| `content/blog/` | Entradas del blog en Markdown |
| `src/` | Plantillas de Astro del blog y de la página de proyectos |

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

La portada usa rutas relativas, así que funciona igual en un dominio propio. Pasos, cuando exista:

1. En el proveedor del dominio, crear los registros DNS que indica la [guía de GitHub Pages](https://docs.github.com/es/pages/configuring-a-custom-domain-for-your-github-pages-site).
2. En el repositorio, ir a Settings > Pages, escribir el dominio en Custom domain y activar Enforce HTTPS.
3. Actualizar los metadatos con `npm run domain -- https://tudominio.com` y subir el cambio a `main`.

## Contacto

[LinkedIn](https://www.linkedin.com/in/enrique-rodriguez-vela/) · [GitHub](https://github.com/enriquetecfan11) · [kikerodrivela@gmail.com](mailto:kikerodrivela@gmail.com)
