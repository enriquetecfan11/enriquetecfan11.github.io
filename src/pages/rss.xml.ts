import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { NAME, BLOG_DESCRIPTION } from "../config";
import { posts } from "../lib/posts";

const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Incluye el texto completo de cada entrada, con enlaces absolutos,
// para que un lector o un servicio de newsletter pueda enviarlo tal cual.
export const get = ({ site }: APIContext) =>
  rss({
    title: `Blog de ${NAME}`,
    description: BLOG_DESCRIPTION,
    site: new URL("blog/", site).href,
    xmlns: {
      atom: "http://www.w3.org/2005/Atom",
      dc: "http://purl.org/dc/elements/1.1/",
    },
    customData: `<language>es</language><atom:link href="${site}rss.xml" rel="self" type="application/rss+xml"/>`,
    items: posts.map((post) => ({
      title: post.title,
      description: post.description,
      pubDate: post.date,
      link: `${site}blog/${post.slug}/`,
      content: post.html().replace(/(href|src)="\/(?!\/)/g, `$1="${site}`),
      customData:
        `<dc:creator>${escape(post.author)}</dc:creator>` +
        post.tags.map((tag) => `<category>${escape(tag)}</category>`).join(""),
    })),
  });
