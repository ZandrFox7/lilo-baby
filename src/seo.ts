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

/** Título, descripción, Open Graph, canónica y datos estructurados por página */
export const useSeo = ({ title, description, image, path, type = "website", jsonLd, noindex }: Seo) => {
  const ld = jsonLd ? JSON.stringify(jsonLd) : "";
  useEffect(() => {
    const t = title ? `${title} · ${STORE.name}` : DEFAULT_TITLE;
    const d = (description || DEFAULT_DESC).slice(0, 300);
    const url = absUrl(path ?? window.location.pathname + window.location.search);
    const img = absUrl(image || DEFAULT_IMAGE);
    document.title = t;
    setMeta("name", "description", d);
    setMeta("name", "robots", noindex ? "noindex, follow" : "index, follow, max-image-preview:large");
    setMeta("property", "og:title", t);
    setMeta("property", "og:description", d);
    setMeta("property", "og:url", url);
    setMeta("property", "og:image", img);
    setMeta("property", "og:type", type);
    setMeta("name", "twitter:title", t);
    setMeta("name", "twitter:description", d);
    setMeta("name", "twitter:image", img);
    setCanonical(url);
    setJsonLd(ld ? JSON.parse(ld) : undefined);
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
