import { getCollection } from "astro:content";

export const fmtDate = (d: Date) =>
  d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export const posts = async () =>
  (await getCollection("writing", (p) => import.meta.env.DEV || !p.data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );

export const projects = async () =>
  (await getCollection("projects", (p) => !p.data.draft)).sort((a, b) => b.data.year - a.data.year);

export const certs = async () =>
  (await getCollection("certs")).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
