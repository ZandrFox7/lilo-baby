import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { CATEGORIES, getCategory, minPrice, productsIn } from "@/data";
import { absUrl, breadcrumbLd, useSeo } from "@/seo";
import { Breadcrumb, chip, gridCols, PastelHeader, ProductCard } from "@/components/ui";
import NotFound from "./NotFound";

const PASTELES = ["bg-[#f5dde2]", "bg-[#e2ecdb]", "bg-[#dfe9f4]", "bg-[#f6ead7]"];

const Category = () => {
  const { slug } = useParams();
  const cat = getCategory(slug);
  const [filtro, setFiltro] = useState<"todos" | "nino" | "nina">("todos");
  const [orden, setOrden] = useState<"recomendados" | "menor" | "mayor">("recomendados");
  const todos = cat ? productsIn(cat.slug) : [];
  useSeo({
    title: cat ? `${cat.name} · Hecho a mano en Perú` : "Página no encontrada",
    noindex: !cat,
    description: cat ? `${cat.description} Desde S/ ${Math.min(...todos.map(minPrice))}. Pedidos por WhatsApp y envíos a todo el Perú.` : undefined,
    image: cat?.image,
    path: cat ? `/categoria/${cat.slug}` : undefined,
    jsonLd: cat && [
      breadcrumbLd([{ label: "Inicio", to: "/" }, { label: cat.name, to: `/categoria/${cat.slug}` }]),
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: cat.name,
        itemListElement: todos.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: absUrl(`/producto/${p.slug}`), name: p.name })),
      },
    ],
  });
  if (!cat) return <NotFound />;

  let items = todos;
  const esConjuntos = cat.slug === "conjuntos";
  if (esConjuntos && filtro !== "todos") items = items.filter((p) => p.name.startsWith(filtro === "nina" ? "Conjunto niña" : "Conjunto niño"));
  if (orden !== "recomendados") items = [...items].sort((a, b) => (orden === "menor" ? 1 : -1) * (minPrice(a) - minPrice(b)));

  return (
    <>
      <PastelHeader
        title={cat.name}
        description={cat.description}
        image={cat.image}
        breadcrumb={<Breadcrumb items={[{ label: "Inicio", to: "/" }, { label: cat.name }]} />}
      >
        {esConjuntos && (
          <div className="mt-6 flex flex-wrap gap-2 text-[14px]" role="tablist">
            {(
              [
                ["todos", "Todos"],
                ["nino", "Niños"],
                ["nina", "Niñas"],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                role="tab"
                aria-selected={filtro === k}
                onClick={() => setFiltro(k)}
                className={chip(filtro === k)}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </PastelHeader>

      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 pt-10 md:pt-14 pb-24">
        <h2 className="sr-only">Productos de {cat.name}</h2>
        <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-black/[0.06]">
          <p className="text-[13px] text-ink-soft">
            {items.length} {items.length === 1 ? "producto" : "productos"}
          </p>
          {items.length > 2 && (
            <label className="relative inline-flex items-center gap-2 text-[13px] text-ink-soft">
              <span className="hidden sm:inline">Ordenar por</span>
              <select
                value={orden}
                onChange={(e) => setOrden(e.target.value as typeof orden)}
                aria-label="Ordenar productos"
                className="appearance-none h-10 pl-4 pr-9 rounded-full bg-white ring-1 ring-black/10 text-[14px] text-ink cursor-pointer transition-shadow hover:ring-ink/40 focus-visible:ring-cocoa"
              >
                <option value="recomendados">Recomendados</option>
                <option value="menor">Menor precio</option>
                <option value="mayor">Mayor precio</option>
              </select>
              <ChevronDown size={15} aria-hidden className="pointer-events-none absolute right-3 text-ink" />
            </label>
          )}
        </div>
        <div className={`grid ${gridCols(items.length)} gap-x-3 md:gap-x-5 gap-y-10 md:gap-y-12`}>
          {items.map((p, i) => (
            <ProductCard key={p.slug} p={p} priority={i < 2} />
          ))}
        </div>

        <div className="mt-20 rounded-[28px] bg-[#fbf7f2] px-5 md:px-10 py-8">
          <h2 className="font-serif text-[26px] mb-4">Otras categorías</h2>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.filter((c) => c.slug !== cat.slug).map((c, i) => (
              <Link
                key={c.slug}
                to={`/categoria/${c.slug}`}
                className={`${PASTELES[i % PASTELES.length]} group rounded-full pl-1.5 pr-5 py-1.5 inline-flex items-center gap-3 ring-1 ring-black/[0.04] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-14px_rgba(53,51,49,0.5)]`}
              >
                <img src={c.image} alt="" aria-hidden loading="lazy" className="w-10 h-10 rounded-full object-cover bg-white transition-transform duration-500 group-hover:scale-110" />
                <span className="font-serif text-[18px] md:text-[19px] leading-[1.2]">{c.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Category;
