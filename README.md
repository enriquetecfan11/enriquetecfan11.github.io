# Portfolio de Enrique Rodríguez

Dirijo y desarrollo proyectos de inteligencia artificial y software. Este repositorio contiene mi web personal.

**Ver la web:** https://enriquetecfan11.github.io/PersonalWebPage/

## Qué hay en la web

- **Sobre mí**: del desarrollo de software a la inteligencia artificial.
- **Inteligencia artificial**: especialidades, de la estrategia y los agentes a la IA local.
- **Proyectos destacados**: Mara OS, [AgentDesk](https://github.com/enriquetecfan11/AgentDesk), [MeetFind](https://github.com/enriquetecfan11/MeetFind) y [Biavent](https://biavent.com).
- **Automatización**: un flujo de n8n y cuatro tareas de ejemplo, con validación humana.
- **AI Lab**: modelos en local, homelab, agentes a prueba, Raspberry Pi y ESP32.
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

## Contacto

[LinkedIn](https://www.linkedin.com/in/enrique-rodriguez-vela/) · [GitHub](https://github.com/enriquetecfan11) · [kikerodrivela@gmail.com](mailto:kikerodrivela@gmail.com)
