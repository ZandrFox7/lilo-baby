import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronDown, HeartHandshake, Scissors, Truck } from "lucide-react";
import { STORE, waOrder } from "@/config";
import { COLOR_CHARTS, getCategory, getProduct, minPrice, priceOf, productsIn, soles, type Product as P } from "@/data";
import { absUrl, breadcrumbLd, useSeo } from "@/seo";
import { Breadcrumb, LinkArrow, linkUnder, ProductCard, RefBadge, SinFoto } from "@/components/ui";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import NotFound from "./NotFound";

const Accordion = ({ title, children, open: initial = false }: { title: string; children: React.ReactNode; open?: boolean }) => {
  const [open, setOpen] = useState(initial);
  return (
    <div className="border-t border-black/10">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="group w-full flex items-center justify-between py-4 text-[15px] font-medium text-left hover:text-cocoa"
      >
        {title}
        <span className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center transition-all duration-300 group-hover:bg-sand ${open ? "rotate-180 bg-sand" : ""}`}>
          <ChevronDown size={16} />
        </span>
      </button>
      <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <div className="pb-5 text-[14px] leading-[1.6] text-ink-soft">{children}</div>
        </div>
      </div>
    </div>
  );
};

// Al elegir una opción con foto propia, se muestra esa foto; las miniaturas siguen funcionando
const Gallery = ({ p, active }: { p: P; active?: string }) => {
  const [main, setMain] = useState(p.images[0]);
  useEffect(() => {
    if (active) setMain(active);
  }, [active]);
  return (
    <div>
      {/* Fondo cálido con degradado y puntitos suaves; la foto ocupa todo el marco y,
          con mix-blend-multiply, el blanco de las fotos recortadas se funde con el fondo */}
      <div
        className="relative aspect-[4/5] overflow-hidden rounded-3xl"
        style={{
          backgroundColor: "#efe7dc",
          backgroundImage:
            "radial-gradient(circle at 50% 42%, #fbf7f1 0%, #f3ece2 45%, #e4d8c8 100%), radial-gradient(rgba(141,94,63,0.10) 1px, transparent 1.2px)",
          backgroundSize: "100% 100%, 14px 14px",
          backgroundBlendMode: "multiply",
        }}
      >
        {main ? (
          <>
            <img key={main} src={main} alt={p.name} className="animate-fade-in absolute inset-3 md:inset-5 w-[calc(100%-1.5rem)] md:w-[calc(100%-2.5rem)] h-[calc(100%-1.5rem)] md:h-[calc(100%-2.5rem)] object-contain mix-blend-multiply" />
            <RefBadge src={main} className="right-3 bottom-3 text-[11px]" />
          </>
        ) : (
          <SinFoto name={p.name} />
        )}
      </div>
      {p.images.length > 1 && (
        <div className="mt-3 grid grid-cols-5 md:grid-cols-6 gap-2">
          {p.images.map((src, i) => (
            <button
              key={src}
              onClick={() => setMain(src)}
              aria-label={`Ver foto ${i + 1}`}
              className={`aspect-square bg-card overflow-hidden rounded-xl ring-2 ring-offset-2 transition-all duration-300 ${main === src ? "ring-ink" : "ring-transparent opacity-75 hover:opacity-100 hover:ring-black/15"}`}
            >
              <img src={src} alt="" loading="lazy" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const ProductView = ({ p }: { p: P }) => {
  const cat = getCategory(p.category)!;
  const [size, setSize] = useState(0);
  const [mode, setMode] = useState(0);
  const [opt, setOpt] = useState(0);
  const [qty, setQty] = useState(1);
  const crumbs = [{ label: "Inicio", to: "/" }, { label: cat.name, to: `/categoria/${cat.slug}` }, { label: p.name, to: `/producto/${p.slug}` }];
  const precios = p.sizes.flatMap((x) => (Array.isArray(x.price) ? x.price : [x.price]));
  useSeo({
    title: p.name,
    description: `${p.short} Desde ${soles(minPrice(p))}. Hecho a mano en Perú, pedidos por WhatsApp y envíos a todo el país.`,
    image: p.images[0] ?? cat.image,
    path: `/producto/${p.slug}`,
    type: "product",
    jsonLd: [
      breadcrumbLd(crumbs),
      {
        "@context": "https://schema.org",
        "@type": "Product",
        name: p.name,
        description: p.short,
        image: (p.images.length ? p.images : [cat.image]).map(absUrl),
        brand: { "@type": "Brand", name: STORE.name },
        category: cat.name,
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "PEN",
          lowPrice: Math.min(...precios),
          highPrice: Math.max(...precios),
          offerCount: precios.length,
          availability: "https://schema.org/InStock",
          url: absUrl(`/producto/${p.slug}`),
          seller: { "@type": "Organization", name: STORE.name },
        },
      },
    ],
  });

  const s = p.sizes[size];
  const option = p.options?.items[opt];
  const unit = priceOf(s, mode) + (option?.extra ?? 0);
  const total = unit * qty;

  const lines = [
    `${p.name}`,
    `${p.sizeTitle ?? "Medida"}: ${s.label}${s.medida ? ` (${s.medida})` : ""}`,
    ...(p.modes ? [`Tipo: ${p.modes[mode]}`] : []),
    ...(option ? [`${p.options!.title}: ${option.label}`] : []),
    `Cantidad: ${qty}`,
    `Precio: ${soles(total)}${qty > 1 ? ` (${soles(unit)} c/u)` : ""}`,
  ];
  const charts = COLOR_CHARTS.filter((c) => p.colors?.includes(c.key));
  const related = productsIn(p.category).filter((x) => x.slug !== p.slug).slice(0, 4);

  return (
    <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 pt-6 md:pt-8 pb-28 lg:pb-24">
      <Breadcrumb items={[crumbs[0], crumbs[1], { label: p.name }]} />

      <div className="mt-6 grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-16">
        <Gallery key={p.slug} p={p} active={option?.image} />

        <div className="lg:sticky lg:top-24 lg:self-start">
          {p.badge && <p className="text-[12px] uppercase tracking-[0.2em] text-cocoa">{p.badge}</p>}
          <h1 className="mt-2 font-serif font-light text-[34px] md:text-[46px] leading-[1.02]">{p.name}</h1>
          <p className="mt-4 text-[26px] font-medium tracking-tight">{soles(unit)}</p>
          <p className="mt-4 text-[16px] leading-[1.5] text-ink-soft">{p.short}</p>

          {p.modes && (
            <fieldset className="mt-8">
              <legend className="text-[14px] mb-2">Tipo</legend>
              <div className="flex flex-wrap gap-2">
                {p.modes.map((m, i) => (
                  <button key={m} onClick={() => setMode(i)} aria-pressed={mode === i} className={`h-11 px-5 rounded-full border text-[14px] ${mode === i ? "border-ink bg-ink text-white" : "border-black/15 hover:border-ink hover:bg-sand/50"}`}>
                    {m}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          <fieldset className="mt-8">
            <legend className="text-[14px] mb-2">
              {p.sizeTitle ?? "Medida"}: <span className="text-ink-soft">{s.label}{s.medida ? ` · ${s.medida}` : ""}</span>
            </legend>
            <div className="grid sm:grid-cols-2 gap-2">
              {p.sizes.map((x, i) => (
                <button
                  key={x.label}
                  onClick={() => setSize(i)}
                  aria-pressed={size === i}
                  className={`text-left px-4 py-3 rounded-2xl border flex items-center justify-between gap-3 ${size === i ? "border-ink bg-[#fbf7f2] ring-1 ring-ink" : "border-black/15 hover:border-ink/60 hover:bg-[#fbf7f2]"}`}
                >
                  <span>
                    <span className="block text-[14px]">{x.label}</span>
                    {x.medida && <span className="block text-[12px] text-ink-soft">{x.medida}</span>}
                  </span>
                  <span className="text-[14px] shrink-0">{soles(priceOf(x, mode))}</span>
                </button>
              ))}
            </div>
          </fieldset>

          {p.options && (
            <fieldset className="mt-8">
              <legend className="text-[14px] mb-2">{p.options.title}</legend>
              <div className="flex flex-col gap-2">
                {p.options.items.map((o, i) => (
                  <button
                    key={o.label}
                    onClick={() => setOpt(i)}
                    aria-pressed={opt === i}
                    className={`text-left px-4 py-3 rounded-2xl border flex items-center justify-between gap-3 text-[14px] ${opt === i ? "border-ink bg-[#fbf7f2] ring-1 ring-ink" : "border-black/15 hover:border-ink/60 hover:bg-[#fbf7f2]"}`}
                  >
                    <span>{o.label}</span>
                    <span className="shrink-0 text-ink-soft">{o.extra ? `+ ${soles(o.extra)}` : "Incluido"}</span>
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          <div id="pedido" className="mt-8 flex flex-col min-[400px]:flex-row gap-2">
            <div className="flex items-center justify-between rounded-full border border-black/15 h-12 shrink-0">
              <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Menos" className="w-11 h-full rounded-l-full text-[18px] hover:bg-sand disabled:opacity-30" disabled={qty <= 1}>−</button>
              <span className="w-8 text-center text-[15px]" aria-live="polite">{qty}</span>
              <button onClick={() => setQty(qty + 1)} aria-label="Más" className="w-11 h-full rounded-r-full text-[18px] hover:bg-sand">+</button>
            </div>
            <a
              href={waOrder(lines)}
              target="_blank"
              rel="noopener"
              className="flex-1 h-12 px-4 rounded-full inline-flex items-center justify-center gap-2 bg-[#25D366] text-white text-[15px] font-medium shadow-[0_8px_20px_-10px_rgba(37,211,102,0.9)] hover:bg-[#1ebe5b] hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-12px_rgba(37,211,102,0.9)] whitespace-nowrap"
            >
              <WhatsAppIcon size={20} />
              Pedir por WhatsApp · {soles(total)}
            </a>
          </div>
          <p className="mt-3 text-[12px] text-ink-soft">
            Coordinamos colores, pago y envío por WhatsApp ({STORE.whatsappDisplay}). {STORE.shipping}.
          </p>
          <ul className="mt-6 grid grid-cols-3 gap-2 text-center text-[12px] leading-[1.35] text-ink-soft">
            {(
              [
                [Scissors, "Hecho a mano"],
                [HeartHandshake, "Personalizado"],
                [Truck, "Envío a todo el Perú"],
              ] as const
            ).map(([Icon, t]) => (
              <li key={t} className="rounded-2xl bg-[#fbf7f2] px-2 py-3 flex flex-col items-center gap-1.5">
                <Icon size={18} strokeWidth={1.6} className="text-cocoa" aria-hidden />
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <Accordion title="Detalles" open>
              <ul className="list-disc pl-5 space-y-1">
                {p.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              {p.notes && (
                <ul className="mt-3 space-y-1">
                  {p.notes.map((n) => (
                    <li key={n} className="text-ink">✦ {n}</li>
                  ))}
                </ul>
              )}
            </Accordion>
            {charts.length > 0 && (
              <Accordion title="Colores disponibles">
                {charts.map((c) => (
                  <div key={c.key} className="mb-4">
                    <p className="text-ink">{c.title}</p>
                    {p.colorNotes?.[c.key] && <p className="text-[13px]">{p.colorNotes[c.key]}</p>}
                    <div className="mt-2 grid grid-cols-4 gap-1.5">
                      {c.images.slice(0, 8).map((im) => (
                        <img key={im.src} src={im.src} alt={im.label} title={im.label} loading="lazy" className="aspect-square object-cover bg-white rounded-lg" />
                      ))}
                    </div>
                  </div>
                ))}
                <Link to={`/colores?para=${p.slug}`} className={linkUnder}><LinkArrow>Ver las telas de este producto</LinkArrow></Link>
              </Accordion>
            )}
            {p.category === "protectores-de-cuna" && (
              <Accordion title="¿Cómo tomo las medidas?">
                Los protectores van por encima del colchón y dentro de la cama, por eso las medidas se toman desde la parte superior del
                colchón. <Link to="/guia-de-medidas" className="font-medium text-ink hover:text-cocoa">Ver guía de medidas →</Link>
              </Accordion>
            )}
            <Accordion title="Envíos">
              {STORE.shipping}. Tienda virtual y taller en {STORE.workshop}. Escríbenos por WhatsApp y te confirmamos el costo del envío a tu
              ciudad.
            </Accordion>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24">
          <div className="flex items-end justify-between gap-4 mb-6">
            <h2 className="font-serif font-light text-[28px] md:text-[36px] leading-[1.1]">También en {cat.name.toLowerCase()}</h2>
            <Link to={`/categoria/${cat.slug}`} className={`${linkUnder} shrink-0`}><LinkArrow>Ver todo</LinkArrow></Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-3 md:gap-x-5 gap-y-10">
            {related.map((r) => (
              <ProductCard key={r.slug} p={r} />
            ))}
          </div>
        </section>
      )}

      {/* Barra fija de pedido en móvil y tablet */}
      <div className="lg:hidden fixed inset-x-0 bottom-0 z-40 bg-white/95 backdrop-blur-md border-t border-black/[0.06] px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] flex items-center gap-3 shadow-[0_-8px_24px_-16px_rgba(0,0,0,0.3)]">
        <div className="min-w-0 flex-1">
          <p className="truncate text-[12px] text-ink-soft leading-[1.3]">{p.name}</p>
          <p className="text-[17px] font-medium leading-[1.3]">{soles(total)}</p>
        </div>
        <a
          href={waOrder(lines)}
          target="_blank"
          rel="noopener"
          className="h-12 px-5 rounded-full inline-flex items-center justify-center gap-2 bg-[#25D366] text-white text-[15px] font-medium active:scale-[0.98] hover:bg-[#1ebe5b]"
        >
          <WhatsAppIcon size={18} />
          Pedir
        </a>
      </div>
    </div>
  );
};

const Product = () => {
  const { slug } = useParams();
  const p = getProduct(slug);
  if (!p) return <NotFound />;
  // key: reinicia medida/opción/cantidad al pasar de un producto a otro
  return <ProductView key={p.slug} p={p} />;
};

export default Product;
