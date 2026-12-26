// Entradas del blog: cada archivo de content/blog/ es una entrada y su nombre es la ruta.
// Los metadatos se explican en el README. Si falta alguno obligatorio, la web no se compila.
import { NAME } from "../config";

const files = Object.entries(
  import.meta.glob("../../content/blog/*.md", { eager: true })
) as [string, any][];

export const posts = files
  .map(([path, file]) => {
    const name = path.split("/").pop()!;
    const data = file.frontmatter;
    const fail = (text: string) => {
      throw new Error(`content/blog/${name}: ${text}`);
    };
    for (const key of ["title", "description", "date"])
      if (!data[key]) fail(`falta «${key}» en la cabecera.`);
    const date = new Date(data.date);
    if (Number.isNaN(date.valueOf())) fail("«date» debe tener el formato 2026-12-26.");
    if (data.tags && !Array.isArray(data.tags)) fail("«tags» debe ser una lista: [IA, n8n].");
    if (data.image && !data.imageAlt) fail("si hay «image», añade «imageAlt» para describirla.");
    return {
      slug: name.replace(/\.md$/, ""),
      title: String(data.title),
      description: String(data.description),
      date,
      author: String(data.author ?? NAME),
      tags: (data.tags ?? []).map(String) as string[],
      image: data.image as string | undefined,
      imageAlt: data.imageAlt as string | undefined,
      draft: data.draft === true,
      minutes: Math.max(1, Math.round(file.rawContent().split(/\s+/).length / 220)),
      html: () => file.compiledContent() as string,
      Content: file.Content,
    };
  })
  // Los borradores solo se ven en local, con npm run dev.
  .filter((post) => import.meta.env.DEV || !post.draft)
  .sort((a, b) => b.date.valueOf() - a.date.valueOf());

export const isoDate = (date: Date) => date.toISOString().slice(0, 10);

export const formatDate = (date: Date) =>
  date.toLocaleDateString("es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
