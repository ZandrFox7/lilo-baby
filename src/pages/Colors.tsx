import { Link, useSearchParams } from "react-router-dom";
import { COLOR_CHARTS, getProduct } from "@/data";
import { Breadcrumb, chip, LinkArrow, linkUnder, PastelHeader } from "@/components/ui";
import { useSeo } from "@/seo";

// /colores muestra todas las cartillas con su uso; /colores?para=<producto> solo las telas
// de ese producto y cuánto cambia el precio con cada una.
const Colors = () => {
  const [params] = useSearchParams();
  const p = getProduct(params.get("para") ?? undefined);
  useSeo({
    title: p ? `Telas para ${p.name}` : "Colores y estampados en algodón Perú Pima",
    description: p
      ? `Colores y estampados disponibles para ${p.name.toLowerCase()} de Lilo Baby, con el precio según la tela.`
      : "Cartillas de colores y estampados Lilo Baby 2026: algodón Perú Pima de 200 hilos pastel y vivos, estampados básicos y premium, sábanas de 300 y 400 hilos.",
    path: p ? `/colores?para=${p.slug}` : "/colores",
    noindex: !!p,
  });

  const charts = p ? COLOR_CHARTS.filter((c) => p.colors?.includes(c.key)) : COLOR_CHARTS;
  const esSabana = p?.category === "sabanas";
  // El estampado premium 10 solo está en la cartilla de sábanas
  const imagesOf = (c: (typeof COLOR_CHARTS)[number]) =>
    p && !esSabana && c.key === "premium" ? c.images.slice(0, 9) : c.images;

  return (
    <>
    <PastelHeader
      title={p ? "Telas disponibles" : "Colores y estampados"}
      description={
        p
          ? `Para ${p.name.toLowerCase()}. Cuéntanos por WhatsApp el color o el número de estampado que elegiste.`
          : "Cartillas del catálogo 2026. Cuéntanos por WhatsApp el color o el número de estampado que elegiste."
      }
      image={charts[0]?.images[0].src}
      breadcrumb={
        <Breadcrumb
          items={
            p
              ? [{ label: "Inicio", to: "/" }, { label: p.name, to: `/producto/${p.slug}` }, { label: "Telas" }]
              : [{ label: "Inicio", to: "/" }, { label: "Colores y estampados" }]
          }
        />
      }
    >
      <nav className="mt-6 flex flex-wrap gap-2 text-[14px]">
        {charts.map((c) => (
          <a key={c.key} href={`#c-${c.key}`} className={chip()}>
            {c.title}
          </a>
        ))}
      </nav>
      {p && (
        <p className="mt-4 text-[14px]">
          <Link to="/colores" className={linkUnder}><LinkArrow>Ver todas las cartillas</LinkArrow></Link>
        </p>
      )}
    </PastelHeader>
    <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 pb-24">
      {charts.map((c) => {
        const nota = p?.colorNotes?.[c.key];
        const images = imagesOf(c);
        return (
          <section key={c.key} id={`c-${c.key}`} className="mt-16 scroll-mt-24">
            <h2 className="font-serif font-light text-[30px] md:text-[36px] leading-[1.1]">{c.title}</h2>
            <p className="mt-1 text-[14px] text-ink-soft">{c.subtitle}</p>
            {p ? (
              nota && (
                <p className="mt-3 inline-block rounded-full bg-[#f3ece2] px-4 py-1.5 text-[14px] leading-[1.5] text-ink">Precio: {nota}</p>
              )
            ) : (
              <p className="mt-3 inline-block rounded-2xl bg-[#f3ece2] px-4 py-1.5 text-[14px] leading-[1.5] text-ink">Para: {c.uso}</p>
            )}
            <div className={`mt-6 grid gap-3 ${images.length > 4 ? "grid-cols-2 md:grid-cols-5" : "grid-cols-1 sm:grid-cols-2"}`}>
              {images.map((im) => (
                <figure key={im.src} className="group">
                  <div className="bg-white rounded-2xl ring-1 ring-black/[0.06] flex items-center justify-center overflow-hidden transition-shadow duration-500 group-hover:shadow-[0_18px_40px_-20px_rgba(53,51,49,0.45)]">
                    <img src={im.src} alt={im.label} loading="lazy" decoding="async" className="max-w-full max-h-[620px] object-contain transition-transform duration-700 group-hover:scale-[1.03]" />
                  </div>
                  <figcaption className="mt-2 text-[13px] text-ink-soft">{im.label}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        );
      })}
      <p className="mt-16 text-[14px]">
        {p ? (
          <Link to={`/producto/${p.slug}`} className={linkUnder}><LinkArrow>Volver a {p.name}</LinkArrow></Link>
        ) : (
          <Link to="/" className={linkUnder}><LinkArrow>Volver a la tienda</LinkArrow></Link>
        )}
      </p>
    </div>
    </>
  );
};

export default Colors;
