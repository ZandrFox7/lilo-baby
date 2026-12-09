import { useEffect } from "react";
import { STORE } from "@/config";

export const SITE_URL = "https://lilobaby.toca.pe";
const DEFAULT_TITLE = "Lilo Baby · Accesorios personalizados para tu bebé hechos a mano en Perú";
const DEFAULT_DESC =
  "Protectores de cuna, sábanas, protectores de colchón, almohadas con su nombre bordado y colchonetas para coche, hechos a mano en algodón Perú Pima. Pedidos por WhatsApp y envíos a todo el Perú.";
const DEFAULT_IMAGE = "/img/cat/diseno-op2.jpg";

export const absUrl = (path: string) => (path.startsWith("http") ? path : `${SITE_URL}${path}`);

const setMeta = (attr: "name" | "property", key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
};

const setCanonical = (href: string) => {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.rel = "canonical";
    document.head.appendChild(el);
  }
  el.href = href;
};

const setJsonLd = (data?: object | object[]) => {
  document.head.querySelectorAll('script[data-seo="page"]').forEach((s) => s.remove());
  if (!data) return;
  const s = document.createElement("script");
  s.type = "application/ld+json";
  s.dataset.seo = "page";
  s.text = JSON.stringify(data);
  document.head.appendChild(s);
};

type Seo = {
  title?: string;
  description?: string;
  image?: string;
  path?: string;
  type?: "website" | "product";
  jsonLd?: object | object[];
  noindex?: boolean;
};

export type SeoHead = {
  title: string;
  description: string;
  url: string;
  image: string;
  type: string;
  robots: string;
  jsonLd?: object | object[];
};

/** Durante el prerender (sin navegador) aquí queda la cabecera de la página que se está generando */
export const ssrSeo: { head: SeoHead | null; url: string } = { head: null, url: "/" };

export const buildHead = ({ title, description, image, path, type = "website", jsonLd, noindex }: Seo, currentPath: string): SeoHead => ({
  title: title ? `${title} · ${STORE.name}` : DEFAULT_TITLE,
  description: (description || DEFAULT_DESC).slice(0, 300),
  url: absUrl(path ?? currentPath),
  image: absUrl(image || DEFAULT_IMAGE),
  type,
  robots: noindex ? "noindex, follow" : "index, follow, max-image-preview:large",
  jsonLd,
});

/** Título, descripción, Open Graph, canónica y datos estructurados por página */
export const useSeo = (seo: Seo) => {
  if (typeof document === "undefined") {
    ssrSeo.head = buildHead(seo, ssrSeo.url);
  }
  const { title, description, image, path, type, noindex } = seo;
  const ld = seo.jsonLd ? JSON.stringify(seo.jsonLd) : "";
  useEffect(() => {
    const h = buildHead(
      { title, description, image, path, type, noindex, jsonLd: ld ? JSON.parse(ld) : undefined },
      window.location.pathname + window.location.search,
    );
    document.title = h.title;
    setMeta("name", "description", h.description);
    setMeta("name", "robots", h.robots);
    setMeta("property", "og:title", h.title);
    setMeta("property", "og:description", h.description);
    setMeta("property", "og:url", h.url);
    setMeta("property", "og:image", h.image);
    setMeta("property", "og:type", h.type);
    setMeta("name", "twitter:title", h.title);
    setMeta("name", "twitter:description", h.description);
    setMeta("name", "twitter:image", h.image);
    setCanonical(h.url);
    setJsonLd(h.jsonLd);
  }, [title, description, image, path, type, ld, noindex]);
};

export const breadcrumbLd = (items: { label: string; to?: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.label,
    ...(it.to ? { item: absUrl(it.to) } : {}),
  })),
});
