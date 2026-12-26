import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { NAME, BLOG_DESCRIPTION } from "../config";
import { posts } from "../lib/posts";

export const get = ({ site }: APIContext) =>
  rss({
    title: `Blog de ${NAME}`,
    description: BLOG_DESCRIPTION,
    site: new URL("blog/", site).href,
    xmlns: { atom: "http://www.w3.org/2005/Atom" },
    customData: `<language>es</language><atom:link href="${site}rss.xml" rel="self" type="application/rss+xml"/>`,
    items: posts.map((post) => ({
      title: post.title,
      description: post.description,
      pubDate: post.date,
      link: `${site}blog/${post.slug}/`,
    })),
  });
