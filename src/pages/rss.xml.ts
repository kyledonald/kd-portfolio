import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { posts } from "../lib";
import { SITE } from "../site";

export async function GET(context: APIContext) {
  return rss({
    title: SITE.name,
    description: SITE.description,
    site: context.site!,
    items: (await posts()).map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: `/writing/${p.id}/`,
    })),
  });
}
