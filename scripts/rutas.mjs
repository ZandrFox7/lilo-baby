// Tras el build: genera el HTML de cada ruta (categorías, productos, colores, guía) ya prerenderizado,
// con su propio título, descripción, canónica, Open Graph y datos estructurados, para que
// GitHub Pages responda 200 y Google/WhatsApp vean cada página completa sin ejecutar JavaScript.
// Uso: node scripts/rutas.mjs (después de `vite build` y `vite build --ssr`)
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const data = readFileSync("src/data.ts", "utf8");
const conjuntos = JSON.parse(readFileSync("src/conjuntos.json", "utf8"));
const cats = [...data.matchAll(/slug: "([a-z0-9-]+)",\n\s+name:/g)].map((m) => m[1]);
const prods = [...data.matchAll(/slug: "([a-z0-9-]+)",\n\s+category:/g)].map((m) => m[1]);

const rutas = [
  "colores",
  "guia-de-medidas",
  ...cats.map((s) => `categoria/${s}`),
  ...prods.map((s) => `producto/${s}`),
  ...conjuntos.map((c) => `producto/${c.slug}`),
];

const { render } = await import(pathToFileURL(resolve("dist-ssr/entry-server.js")).href);
const plantilla = readFileSync("dist/index.html", "utf8");

const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const meta = (html, attr, key, valor) => {
  const re = new RegExp(`<meta ${attr}="${key}" content="[^"]*" ?/?>`);
  if (!re.test(html)) throw new Error(`Falta <meta ${attr}="${key}"> en index.html`);
  return html.replace(re, `<meta ${attr}="${key}" content="${esc(valor)}" />`);
};

const pagina = (url, { es404 = false } = {}) => {
  const { html, head } = render(url);
  if (!head) throw new Error(`La ruta ${url} no llamó a useSeo`);
  let out = plantilla
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(head.title)}</title>`)
    // La 404 se sirve en cualquier dirección desconocida: ahí React dibuja desde cero (sin hidratar)
    .replace('<div id="root"></div>', es404 ? '<div id="root"></div>' : `<div id="root">${html}</div>`);
  out = meta(out, "name", "description", head.description);
  out = meta(out, "name", "robots", head.robots);
  for (const [k, v] of [["og:title", head.title], ["og:description", head.description], ["og:image", head.image], ["og:url", head.url], ["og:type", head.type]])
    out = meta(out, "property", k, v);
  for (const [k, v] of [["twitter:title", head.title], ["twitter:description", head.description], ["twitter:image", head.image]])
    out = meta(out, "name", k, v);
  out = out.replace(/<link rel="canonical" href="[^"]*" ?\/?>/, es404 ? "" : `<link rel="canonical" href="${esc(head.url)}" />`);
  if (es404) out = out.replace(/\s*<meta property="og:url"[^>]*>/, "");
  // La foto grande de portada solo se precarga en el inicio
  if (url !== "/") out = out.replace(/\s*<link rel="preload" as="image"[^>]*>/, "");
  if (head.jsonLd) {
    const ld = JSON.stringify(head.jsonLd).replace(/</g, "\\u003c");
    out = out.replace("</head>", `  <script type="application/ld+json" data-seo="page">${ld}</script>\n  </head>`);
  }
  return out;
};

writeFileSync("dist/index.html", pagina("/"));
for (const r of rutas) {
  mkdirSync(`dist/${r}`, { recursive: true });
  writeFileSync(`dist/${r}/index.html`, pagina(`/${r}`));
}
writeFileSync("dist/404.html", pagina("/404", { es404: true }));
rmSync("dist-ssr", { recursive: true, force: true });

// SEO: sitemap.xml y robots.txt con todas las rutas públicas
const SITE = "https://lilobaby.toca.pe";
const hoy = new Date().toISOString().slice(0, 10);
const prioridad = (r) => (r === "" ? "1.0" : r.startsWith("categoria/") ? "0.8" : r.startsWith("producto/") ? "0.7" : "0.5");
const urls = ["", ...rutas]
  .map((r) => `  <url><loc>${SITE}/${r}</loc><lastmod>${hoy}</lastmod><priority>${prioridad(r)}</priority></url>`)
  .join("\n");
writeFileSync("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
writeFileSync("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`prerender + sitemap: ${rutas.length + 1} páginas (${cats.length} categorías, ${prods.length + conjuntos.length} productos)`);
