// Entradas del blog: cada Markdown de newsletter/ es una entrada.
// Se ignoran README.md y los archivos que empiezan por «_».
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { NAME } from "../config";
import { local } from "./remark-newsletter.mjs";

const files = Object.entries(
  import.meta.glob(
    ["../../newsletter/*.md", "!../../newsletter/README.md", "!../../newsletter/_*.md"],
    { eager: true }
  )
) as [string, any][];

// «2026-12-26 Mi Artículo.md» → mi-articulo
const toSlug = (name: string) =>
  name
    .replace(/\.md$/i, "")
    .replace(/^\d{4}-\d{2}-\d{2}[-_ ]+/, "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Sin fecha en la cabecera ni en el nombre, vale el día en que se subió el archivo.
const uploaded = (name: string) => {
  const log = execFileSync(
    "git",
    ["log", "--diff-filter=A", "--format=%aI", "--", `newsletter/${name}`],
    { encoding: "utf8" }
  );
  return log.trim().split("\n").pop() || new Date().toISOString();
};

export const posts = files
  .map(([path, file]) => {
    const name = path.split("/").pop()!;
    const data = file.frontmatter;
    const fail = (text: string) => {
      throw new Error(`newsletter/${name}: ${text}`);
    };
    const slug = toSlug(name);
    if (!slug) fail("el nombre del archivo necesita alguna letra o número.");
    if (!data.title) fail("falta el título: ponlo en la cabecera o como «# Título» en la primera línea.");
    const date = new Date(data.date ?? name.match(/^\d{4}-\d{2}-\d{2}/)?.[0] ?? uploaded(name).slice(0, 10));
    if (Number.isNaN(date.valueOf())) fail("la fecha debe tener el formato 2026-12-26.");
    const tags = typeof data.tags === "string" ? data.tags.split(",") : data.tags ?? [];
    return {
      slug,
      title: String(data.title),
      description: String(data.description || data.title),
      date,
      author: String(data.author ?? NAME),
      tags: tags.map((tag: unknown) => String(tag).trim()).filter(Boolean) as string[],
      image: data.image ? (local(String(data.image)) as string) : undefined,
      imageAlt: String(data.imageAlt ?? `Ilustración de «${data.title}»`),
      draft: data.draft === true,
      minutes: Math.max(1, Math.round(file.rawContent().split(/\s+/).length / 220)),
      html: () => file.compiledContent() as string,
      Content: file.Content,
    };
  })
  // Los borradores solo se ven en local, con npm run dev.
  .filter((post) => import.meta.env.DEV || !post.draft)
  .sort((a, b) => b.date.valueOf() - a.date.valueOf() || a.slug.localeCompare(b.slug));

posts.forEach((post, i) => {
  // Avisa si falta una imagen, en lugar de publicar la entrada con un hueco.
  for (const [, file] of `${post.html()} "${post.image}"`.matchAll(/"\/blog-imagenes\/([^"]+)"/g))
    if (!existsSync(`newsletter/${decodeURIComponent(file)}`))
      throw new Error(`La entrada «${post.title}» usa la imagen «${decodeURIComponent(file)}», que no está en newsletter/. Súbela o corrige el nombre.`);
  if (posts.findIndex((other) => other.slug === post.slug) !== i)
    throw new Error(`newsletter/: hay dos archivos con la misma dirección, /blog/${post.slug}/. Cambia el nombre de uno.`);
});

export const isoDate = (date: Date) => date.toISOString().slice(0, 10);

export const formatDate = (date: Date) =>
  date.toLocaleDateString("es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
