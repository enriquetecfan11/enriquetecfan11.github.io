# Mantente al día con la IA

Cada archivo Markdown (`.md`) de esta carpeta es una entrada de la newsletter y se publica en el [blog](https://enriquetecfan11.github.io/blog/).

**[Subir archivos](https://github.com/enriquetecfan11/enriquetecfan11.github.io/upload/main/newsletter)** · **[Escribir una entrada aquí](https://github.com/enriquetecfan11/enriquetecfan11.github.io/new/main/newsletter?filename=mi-entrada.md&value=---%0Atitle%3A%20%22T%C3%ADtulo%20de%20la%20entrada%22%0Adescription%3A%20%22Resumen%20de%20una%20frase.%22%0Atags%3A%20%5Bia%5D%0Adraft%3A%20false%0A---%0A%0AEscribe%20aqu%C3%AD.%0A)**

## Cómo publicar

1. Abre **Subir archivos** y arrastra tu `.md` y sus imágenes, todo junto.
2. Pulsa **Commit changes**.
3. En un par de minutos la entrada estará en el blog.

El nombre del archivo es la dirección: `Mi primer agente.md` se publica en `/blog/mi-primer-agente/`. Si lo cambias después, cambia también el enlace.

## Lo mínimo

Basta con un título y el texto:

```markdown
# Mi primer agente

Aquí empieza la entrada.
```

## Con más detalle

Puedes poner una cabecera al principio, entre líneas `---`. Todo es opcional:

| Campo | Ejemplo | Si no lo pones |
|---|---|---|
| `title` | `"Mi primer agente"` | Se usa el `# Título` de la primera línea |
| `description` | `"Lo que aprendí al montarlo."` | Se usa el primer párrafo |
| `date` | `2026-12-26` | Se usa el día en que subiste el archivo |
| `tags` | `[agentes, n8n]` | Sin etiquetas |
| `image` | `mi-imagen.png` | Portada automática: una tarjeta perforada con el título |
| `imageAlt` | `"Un robot escribiendo"` | Una descripción genérica |
| `author` | `"Otra persona"` | Enrique Rodríguez Vela |
| `draft` | `true` | La entrada se publica |

Escribe los textos entre comillas: sin ellas, unos dos puntos en el título dan error. En [_plantilla.md](_plantilla.md) tienes un ejemplo para copiar.

## Imágenes

Súbelas a esta misma carpeta y escribe solo su nombre: `![Descripción](foto.png)`. Para la portada, mejor a 1600 × 840 px.

## Borradores

Con `draft: true`, o con un nombre que empiece por `_`, la entrada no sale en la web. **Este repositorio es público**, así que cualquiera puede leer aquí el archivo.

## Si algo falla

La web sigue como estaba. En la pestaña [Actions](https://github.com/enriquetecfan11/enriquetecfan11.github.io/actions) verás un aviso en rojo; ábrelo y el error indica el archivo y qué corregir.
