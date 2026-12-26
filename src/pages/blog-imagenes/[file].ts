// Publica las imágenes de newsletter/ en /blog-imagenes/.
import { readdirSync, readFileSync } from "node:fs";

export const getStaticPaths = () =>
  readdirSync("newsletter")
    .filter((name) => /\.(png|jpe?g|webp|gif|svg|avif)$/i.test(name))
    .map((file) => ({ params: { file } }));

export const get = ({ params }: { params: { file: string } }) => ({
  body: readFileSync(`newsletter/${params.file}`).toString("binary"),
  encoding: "binary",
});
