// Tras el build: copia dist/index.html a cada ruta (categorías, productos, colores, guía)
// para que GitHub Pages responda 200 en vez del 404 de respaldo. Uso: node scripts/rutas.mjs
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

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
for (const r of rutas) {
  mkdirSync(`dist/${r}`, { recursive: true });
  copyFileSync("dist/index.html", `dist/${r}/index.html`);
}
copyFileSync("dist/index.html", "dist/404.html");

// SEO: sitemap.xml y robots.txt con todas las rutas públicas
const SITE = "https://lilobaby.toca.pe";
const hoy = new Date().toISOString().slice(0, 10);
const prioridad = (r) => (r === "" ? "1.0" : r.startsWith("categoria/") ? "0.8" : r.startsWith("producto/") ? "0.7" : "0.5");
const urls = ["", ...rutas]
  .map((r) => `  <url><loc>${SITE}/${r}</loc><lastmod>${hoy}</lastmod><priority>${prioridad(r)}</priority></url>`)
  .join("\n");
writeFileSync("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
writeFileSync("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`rutas + sitemap: ${rutas.length} (${cats.length} categorías, ${prods.length + conjuntos.length} productos)`);
