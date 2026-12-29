import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { SITE, POSTS } from "./src/data";
import { cases, bio, education } from "./src/catalog";

const escape = (text: string) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const article = (title: string, paragraphs: string[]) =>
  "<article><h1>" +
  escape(title) +
  "</h1>" +
  paragraphs.map((p) => "<p>" + escape(p) + "</p>").join("") +
  "</article>";
const index = (links: { path: string; title: string }[]) =>
  links
    .map(
      ({ path, title }) =>
        '<li><a href="' + path + '">' + escape(title) + "</a></li>",
    )
    .join("");
const posts = POSTS.map((p) => ({ ...p, path: "/blog/" + p.slug }));
const fallback =
  article(SITE.name, [bio, education]) +
  '<a href="' +
  SITE.resume +
  '">Résumé</a> · <a href="' +
  SITE.mailto +
  '">Contact</a><h2>Projects</h2><ul>' +
  index(cases) +
  "</ul><h2>Field notes</h2><ul>" +
  index(posts) +
  "</ul>";

// Static text and route-specific metadata for crawlers and no-script visitors.
export default defineConfig({
  plugins: [
    react(),
    {
      name: "portfolio-pages",
      apply: "build",
      enforce: "post",
      generateBundle(_, bundle) {
        const entry = bundle["index.html"];
        if (entry?.type !== "asset") return;
        const template = String(entry.source);
        const render = (body: string) =>
          template.replace(
            '<div id="root"></div>',
            '<div id="root"><noscript>' + body + "</noscript></div>",
          );
        entry.source = render(fallback);
        const page = (
          path: string,
          title: string,
          description: string,
          body: string,
        ) => {
          const html = render(
            body + '<p><a href="/">All projects and articles</a></p>',
          )
            .replace(
              /<title>.*?<\/title>/,
              "<title>" + escape(title) + " | Vamshi R Yadav</title>",
            )
            .replace(
              /(property="og:title"\s+content=")[^"]+/,
              "$1" + escape(title),
            )
            .replace(
              /((?:name="description"|property="og:description")\s+content=")[^"]+/g,
              "$1" + escape(description),
            )
            .replace(
              'https://www.vamshiryadav.in/"',
              "https://www.vamshiryadav.in" + path + '"',
            );
          this.emitFile({
            type: "asset",
            fileName: path.slice(1) + "/index.html",
            source: html,
          });
        };
        for (const post of posts)
          page(
            post.path,
            post.title,
            post.excerpt,
            article(post.title, post.body),
          );
        for (const c of cases)
          page(
            c.path,
            c.title,
            c.subtitle,
            article(c.title, [c.problem, c.built, c.decision]) +
              '<a href="' +
              c.url +
              '">GitHub</a>',
          );
      },
    },
  ],
});
