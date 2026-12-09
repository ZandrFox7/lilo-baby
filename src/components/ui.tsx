import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { esReferencial, minPrice, soles, type Product } from "@/data";
import { useSeo } from "@/seo";
import { scrollToTop } from "@/smooth";

const btnBase =
  "inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full text-[14px] font-medium tracking-[0.01em] whitespace-nowrap transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]";
export const btnDark = `${btnBase} bg-ink text-white shadow-[0_6px_18px_-8px_rgba(53,51,49,0.6)] hover:bg-cocoa hover:shadow-[0_12px_24px_-10px_rgba(141,94,63,0.7)]`;
export const btnLight = `${btnBase} bg-white text-ink ring-1 ring-black/10 hover:ring-ink/40 hover:shadow-[0_10px_24px_-12px_rgba(53,51,49,0.35)]`;
export const btnWhatsApp = `${btnBase} bg-wa text-white shadow-[0_8px_20px_-10px_rgba(21,128,61,0.8)] hover:bg-wa-dark hover:shadow-[0_14px_28px_-12px_rgba(21,128,61,0.8)]`;
export const btnGhost = `${btnBase} text-white ring-1 ring-white/35 hover:bg-white hover:text-ink hover:ring-white`;
/** Enlace de texto sin subrayado: flecha que se desliza al pasar el mouse */
export const linkUnder = "link-arrow";
export const LinkArrow = ({ children }: { children: React.ReactNode }) => (
  <>
    {children}
    <ArrowRight size={15} strokeWidth={1.75} aria-hidden />
  </>
);
/** Chip/píldora para filtros y anclas */
export const chip = (active = false) =>
  `h-10 px-5 rounded-full inline-flex items-center border text-[14px] transition-all duration-300 ${
    active ? "border-ink bg-ink text-white shadow-sm" : "border-black/10 bg-white/80 hover:border-ink/50 hover:bg-white hover:-translate-y-0.5 hover:shadow-sm"
  }`;

/** Revela con un fundido los elementos .reveal cuando entran en pantalla (también los que aparecen al navegar) */
export const useReveal = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    document.documentElement.classList.add("js-reveal");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    const scan = () => document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => io.observe(el));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.getElementById("root")!, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);
};

/** Barra fina arriba que muestra cuánto de la página se ha recorrido */
export const ScrollProgress = () => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (ref.current) ref.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div aria-hidden className="fixed inset-x-0 top-0 z-[70] h-[3px] pointer-events-none">
      <div ref={ref} className="h-full origin-left bg-gradient-to-r from-[#e3a6b0] via-[#c98f7a] to-cocoa" style={{ transform: "scaleX(0)" }} />
    </div>
  );
};

/** Al cambiar de página, volver arriba */
export const ScrollToTop = () => {
  const { pathname } = useLocation();
  // Con llaves: en Chrome/Edge recientes scrollTo devuelve una Promise y React la tomaría como limpieza
  useEffect(() => {
    scrollToTop();
  }, [pathname]);
  useReveal();
  return null;
};

export const useCarousel = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const update = () => {
    const el = ref.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  };
  const go = (dir: 1 | -1) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: "smooth" });
  return { ref, edge, update, go };
};

// Flechas sobre círculo beige (color sand de la web) para que se vean bien
const arrowBtn =
  "w-11 h-11 rounded-full bg-white text-ink ring-1 ring-black/10 flex items-center justify-center transition-all duration-300 hover:bg-ink hover:text-white hover:ring-ink hover:shadow-md disabled:opacity-30 disabled:pointer-events-none";

export const Arrows = ({ c }: { c: ReturnType<typeof useCarousel> }) => (
  <div className="hidden md:flex items-center gap-2">
    <button onClick={() => c.go(-1)} disabled={c.edge.start} aria-label="Anterior" className={arrowBtn}>
      <ChevronLeft size={18} strokeWidth={2} />
    </button>
    <button onClick={() => c.go(1)} disabled={c.edge.end} aria-label="Siguiente" className={arrowBtn}>
      <ChevronRight size={18} strokeWidth={2} />
    </button>
  </div>
);

/** Etiqueta «Foto referencial» en la esquina, solo si el catálogo marca así esa foto */
export const RefBadge = ({ src, className = "" }: { src?: string; className?: string }) =>
  esReferencial(src) ? (
    <span className={`absolute right-2 bottom-2 z-10 rounded-full bg-white/85 backdrop-blur px-2 py-1 text-[10px] leading-none tracking-wide text-ink-soft pointer-events-none ${className}`}>
      Foto referencial
    </span>
  ) : null;

/** Producto todavía sin foto propia: mejor un aviso que repetir la foto de otro producto */
export const SinFoto = ({ name }: { name?: string }) => (
  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center bg-[#f3ece2]">
    <img src="/logo-lilo.png" alt="" aria-hidden className={`${name ? "w-24" : "w-16"} opacity-60`} />
    {name && <p className="font-serif text-[20px] leading-[1.15] text-ink">{name}</p>}
    <p className="text-[11px] uppercase tracking-[0.12em] text-ink-soft">{name ? "Foto del producto muy pronto" : "Foto muy pronto"}</p>
  </div>
);

/** Tarjeta de producto: lleva a su ficha */
/** priority: las primeras tarjetas visibles se cargan de inmediato (mejora el LCP) */
export const ProductCard = ({ p, className = "", priority = false }: { p: Product; className?: string; priority?: boolean }) => (
  <Link to={`/producto/${p.slug}`} className={`group block ${className}`}>
    <div className="relative aspect-[4/5] bg-card overflow-hidden rounded-2xl ring-1 ring-black/[0.04] transition-all duration-500 group-hover:shadow-[0_18px_40px_-18px_rgba(53,51,49,0.45)]">
      {!p.images[0] && <SinFoto />}
      {p.images[0] && <img src={p.images[0]} alt={p.name} {...(priority ? { fetchpriority: "high" } : { loading: "lazy" as const, decoding: "async" as const })} className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-[1.04] ${p.images[1] ? "group-hover:opacity-0" : ""}`} />}
      <RefBadge src={p.images[0]} className={`transition-opacity duration-500 ${p.images[1] ? "group-hover:opacity-0" : ""}`} />
      {p.images[1] && (
        <>
          <img src={p.images[1]} alt="" aria-hidden loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover opacity-0 transition-all duration-700 group-hover:opacity-100 group-hover:scale-[1.04]" />
          <RefBadge src={p.images[1]} className="opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </>
      )}
      {p.badge && <span className="absolute top-2.5 left-2.5 max-w-[calc(100%-1.25rem)] truncate rounded-full bg-white/90 backdrop-blur px-2 sm:px-2.5 py-0.5 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.08em] sm:tracking-[0.12em] text-cocoa shadow-sm">{p.badge}</span>}
      <span className="absolute inset-x-2.5 bottom-2.5 hidden md:flex items-center justify-center h-10 rounded-full bg-white/95 backdrop-blur text-[13px] font-medium text-ink shadow-sm opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
        Ver detalles
      </span>
    </div>
    <h3 className="mt-3 font-serif font-medium text-[18px] md:text-[19px] leading-[1.15] transition-colors duration-300 group-hover:text-cocoa">{p.name}</h3>
    <p className="mt-1 text-[14px] text-ink-soft">
      {p.sizes.length > 1 && <span>Desde </span>}
      <span className="font-medium text-ink">{soles(minPrice(p))}</span>
    </p>
  </Link>
);

/** Cabecera de página con adorno pastel (círculos suaves rosa, salvia y cielo) y foto en arco a la derecha */
export const PastelHeader = ({
  title,
  description,
  image,
  breadcrumb,
  children,
}: {
  title: string;
  description?: string;
  image?: string;
  breadcrumb?: React.ReactNode;
  children?: React.ReactNode;
}) => (
  <section className="relative overflow-hidden bg-[#fbf7f2] border-b border-black/[0.04]">
    <span aria-hidden className="absolute -left-24 -top-28 w-[380px] h-[380px] rounded-full bg-[#f5dde2] opacity-70 blur-2xl" />
    <span aria-hidden className="absolute left-[38%] -bottom-40 w-[420px] h-[420px] rounded-full bg-[#e2ecdb] opacity-70 blur-2xl" />
    <span aria-hidden className="absolute right-[18%] -top-24 w-[300px] h-[300px] rounded-full bg-[#dfe9f4] opacity-80 blur-2xl" />
    {/* guirnalda de puntitos pastel */}
    <svg aria-hidden className="absolute left-0 right-0 bottom-3 w-full h-4 opacity-70" preserveAspectRatio="none">
      <defs>
        <pattern id="puntos-pastel" width="28" height="16" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="8" r="2.4" fill="#eab8c2" />
          <circle cx="13" cy="8" r="2.4" fill="#bfd3b0" />
          <circle cx="22" cy="8" r="2.4" fill="#b9cfe6" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#puntos-pastel)" />
    </svg>
    <div className="relative max-w-[1440px] mx-auto grid md:grid-cols-[1fr_auto] gap-8 items-center px-5 md:px-10 lg:px-16 pt-6 md:pt-8 pb-14 md:pb-16">
      <div className="max-w-[680px]">
        {breadcrumb}
        <h1 className="mt-6 md:mt-10 font-serif font-light text-[clamp(2.4rem,7vw,4rem)] leading-[0.98] break-words">{title}</h1>
        {description && <p className="mt-4 text-[16px] md:text-[18px] leading-[1.45] text-ink-soft">{description}</p>}
        {children}
      </div>
      {image && (
        <div className="hidden md:block relative w-[240px] lg:w-[300px] mr-2 lg:mr-10">
          <span aria-hidden className="absolute -inset-3 rounded-t-full border border-[#e3c6cc]" />
          <div className="relative aspect-[3/4] rounded-t-full overflow-hidden bg-white shadow-[0_20px_50px_-20px_rgba(141,94,63,0.35)]">
            <RefBadge src={image} />
            <img src={image} alt="" aria-hidden className="w-full h-full object-cover animate-fade-in" />
          </div>
        </div>
      )}
    </div>
  </section>
);

/** Columnas según la cantidad de productos, para que pocas tarjetas llenen la fila */
export const gridCols = (n: number) =>
  n <= 2 ? "grid-cols-2 max-w-[900px]" : n === 3 ? "grid-cols-2 md:grid-cols-3" : "grid-cols-2 md:grid-cols-3 lg:grid-cols-4";

export const Breadcrumb =({ items }: { items: { label: string; to?: string }[] }) => (
  <nav aria-label="Ruta" className="text-[13px] leading-[1.6] text-ink-soft">
    <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
      {items.map((it, i) => (
        <li key={it.label} className="inline-flex items-center gap-2">
          {i > 0 && <span aria-hidden className="text-ink-soft/60">/</span>}
          {it.to ? (
            <Link to={it.to} className="rounded-full transition-colors hover:text-cocoa">{it.label}</Link>
          ) : (
            <span className="text-ink font-medium" aria-current="page">{it.label}</span>
          )}
        </li>
      ))}
    </ol>
  </nav>
);

/** Título de pestaña por página */
export const useTitle = (title: string) => {
  useSeo({ title, noindex: title === "Página no encontrada" });
};
