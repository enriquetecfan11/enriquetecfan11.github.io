# Portfolio de Enrique Rodríguez

Dirijo y desarrollo proyectos de inteligencia artificial y software. Este repositorio contiene mi web personal.

**Ver la web:** https://enriquetecfan11.github.io/PersonalWebPage/

## Qué hay en la web

- **Sobre mí**: cómo empecé, qué me engancha y cómo trabajo.
- **Inteligencia artificial**: agentes con herramientas, asistentes con RAG, modelos en local y voz a texto.
- **Flujos con n8n**: IA conectada con API, servidores MCP, bases de datos y mensajería.
- **Laboratorio**: Proxmox MCP, Raspberry Pi y ESP32.
- **Proyectos destacados**: [Biavent](https://biavent.com) y [MeetFind](https://github.com/enriquetecfan11/MeetFind).
- **Ejemplos**: cuatro tareas resueltas paso a paso por un agente.
- **Blog**: en [`/blog`](https://enriquetecfan11.github.io/PersonalWebPage/blog/).

Hay una terminal escondida. Pista: pulsa mi usuario, arriba a la izquierda.

## Cómo está hecha

La portada es una sola página en HTML, CSS y JavaScript, sin dependencias de JavaScript. El blog y la página de proyectos usan [Astro](https://astro.build) y Tailwind CSS.

| Ruta | Contenido |
|---|---|
| `public/index.html` | Portada: textos, estilos y código |
| `public/enrique.webp` | Avatar |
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
