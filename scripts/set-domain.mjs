// Cambia la dirección pública en los metadatos de la portada (canonical y Open Graph).
// Uso: npm run domain -- https://tudominio.com
import { readFileSync, writeFileSync } from "node:fs";

const file = new URL("../public/index.html", import.meta.url);
let next;
try {
  const url = new URL(process.argv[2]);
  if (url.protocol !== "https:") throw new Error();
  next = url.href.endsWith("/") ? url.href : `${url.href}/`;
} catch {
  console.error("Indica una dirección completa, por ejemplo: npm run domain -- https://tudominio.com");
  process.exit(1);
}

const html = readFileSync(file, "utf8");
const current = html.match(/<link rel="canonical" href="([^"]+)">/)?.[1];
if (!current) {
  console.error("No encuentro la etiqueta canonical en public/index.html");
  process.exit(1);
}
const count = html.split(current).length - 1;
writeFileSync(file, html.split(current).join(next));
console.log(`${current} -> ${next} (${count} cambios)`);
