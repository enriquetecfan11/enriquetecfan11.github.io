// Entradas del blog: cada archivo de content/blog/ es una entrada y su nombre es la ruta.
const files = Object.entries(
  import.meta.glob("../../content/blog/*.md", { eager: true })
) as [string, any][];

export const posts = files
  .map(([path, file]) => ({
    slug: path.split("/").pop()!.replace(/\.md$/, ""),
    title: file.frontmatter.title as string,
    description: file.frontmatter.description as string,
    draft: file.frontmatter.draft === true,
    date: new Date(file.frontmatter.date),
    minutes: Math.max(1, Math.round(file.rawContent().split(/\s+/).length / 220)),
    Content: file.Content,
  }))
  .filter((post) => !post.draft)
  .sort((a, b) => b.date.valueOf() - a.date.valueOf());

export const formatDate = (date: Date) =>
  date.toLocaleDateString("es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
