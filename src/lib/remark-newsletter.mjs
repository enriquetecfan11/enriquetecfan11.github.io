// Prepara cada Markdown de newsletter/ para que baste con subir el archivo:
// - si no hay título o descripción en la cabecera, los toma del texto;
// - las imágenes se buscan en la propia carpeta newsletter/.
const text = (node) => node.value ?? (node.children ?? []).map(text).join("");

export const local = (url) =>
  /^([a-z]+:|\/|#)/i.test(url)
    ? url
    : `/blog-imagenes/${encodeURIComponent(decodeURIComponent(url.replace(/^\.\//, "")))}`;

const walk = (node, visit) => {
  visit(node);
  (node.children ?? []).forEach((child) => walk(child, visit));
};

export default () => (tree, file) => {
  const data = file.data.astro.frontmatter;
  const first = tree.children[0];
  // El título ya se muestra en la cabecera de la página: no se repite en el texto.
  if (first?.type === "heading" && first.depth === 1) {
    data.title ??= text(first);
    tree.children.shift();
  }
  if (!data.description) {
    const intro = tree.children.find((node) => node.type === "paragraph" && text(node).trim());
    const words = intro ? text(intro).replace(/\s+/g, " ").trim() : "";
    data.description = words.length > 160 ? `${words.slice(0, 157).replace(/\s\S*$/, "")}…` : words;
  }
  walk(tree, (node) => {
    if (node.type === "heading" && node.depth === 1) node.depth = 2;
    if (node.type === "image") node.url = local(node.url);
  });
};
