// Prerender: genera el HTML de cada ruta en el build (lo usa scripts/rutas.mjs).
// Así Google, WhatsApp y Facebook ven el título, la descripción y el contenido sin ejecutar JavaScript.
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";
import { ssrSeo, type SeoHead } from "./seo";

export const render = (url: string): { html: string; head: SeoHead | null } => {
  ssrSeo.head = null;
  ssrSeo.url = url;
  const html = renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  );
  return { html, head: ssrSeo.head };
};
