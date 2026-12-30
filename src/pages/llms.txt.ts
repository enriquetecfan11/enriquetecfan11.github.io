// Índice del sitio para modelos de lenguaje, según https://llmstxt.org
import type { APIContext } from "astro";
import { posts, formatDate } from "../lib/posts";
import { NAME, ROLE, SPECIALTIES, TAGLINE, HOME_DESCRIPTION } from "../config";

export const get = ({ site }: APIContext) => ({
  body: `# ${NAME}

> Portfolio personal de ${NAME}, ${ROLE}, especializado en ${SPECIALTIES}. ${TAGLINE}.

${HOME_DESCRIPTION}

## Portfolio

- [Inicio](${site}): Presentación y demostración interactiva simulada de las capas de un agente. Toda la portada es una sola página con las secciones siguientes.
- [Sobre mí](${site}#sobre): Paso del desarrollo de software a la dirección de proyectos tecnológicos, forma de trabajar e intereses.
- [Especialidades](${site}#ia): Dirección de proyectos tecnológicos, estrategia y arquitectura, inteligencia artificial y automatización, ingeniería de software e infraestructura. Incluye la diferencia entre un chat y un agente.
- [Orquestación y automatización](${site}#automatizacion): Arquitectura de referencia con orquestador, agentes, MCP, supervisión humana y observabilidad, y cuatro tareas de ejemplo simuladas.
- [AI Lab](${site}#lab): Experimentos personales con modelos en local, homelab, agentes, Raspberry Pi y ESP32.
- [Newsletter](${site}#publicaciones): Últimas ediciones de «Mantente al día con la IA».
- [Stack](${site}#stack): Tecnologías ordenadas por su papel en un sistema de IA.
- [Contacto](${site}#contacto): Email, LinkedIn y GitHub.

## Proyectos

- [Proyectos destacados](${site}#proyectos): Mara OS, su sistema operativo personal basado en IA, junto con AgentDesk, MeetFind y Biavent.
- [AgentDesk](https://github.com/enriquetecfan11/AgentDesk): Código del centro de control donde los agentes de IA reciben tareas, registran sus ejecuciones y piden aprobación.
- [MeetFind](https://github.com/enriquetecfan11/MeetFind): Código de la app de escritorio que graba, transcribe y resume reuniones con modelos locales.
- [Proxmox MCP](https://github.com/enriquetecfan11/proxmox-mcp): Código del proyecto personal que conecta agentes de IA con infraestructura Proxmox mediante MCP.
- [Biavent](https://biavent.com): Plataforma SaaS de networking para eventos que desarrolla y mantiene.

## Blog

- [Blog](${site}blog/): «Mantente al día con la IA», newsletter sobre agentes, automatización y modelos en local. Listado de entradas.
${posts.map((p) => `- [${p.title}](${site}blog/${p.slug}/): ${p.description.replace(/\.$/, "")} (${formatDate(p.date)}).`).join("\n")}
- [RSS](${site}rss.xml): Canal de novedades del blog.

## Perfiles

- [GitHub](https://github.com/enriquetecfan11): Repositorios y proyectos de código.
- [LinkedIn](https://www.linkedin.com/in/enrique-rodriguez-vela/): Perfil profesional y publicaciones.
`,
});
