import { Link, useSearchParams } from "react-router-dom";
import { COLOR_CHARTS, getProduct } from "@/data";
import { Breadcrumb, PastelHeader, useTitle } from "@/components/ui";

// /colores muestra todas las cartillas con su uso; /colores?para=<producto> solo las telas
// de ese producto y cuánto cambia el precio con cada una.
const Colors = () => {
  const [params] = useSearchParams();
  const p = getProduct(params.get("para") ?? undefined);
  useTitle(p ? `Telas para ${p.name}` : "Colores y estampados");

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
          <a key={c.key} href={`#c-${c.key}`} className="h-10 px-4 rounded-full inline-flex items-center border border-black/15 bg-white/70 hover:border-ink">
            {c.title}
          </a>
        ))}
      </nav>
      {p && (
        <p className="mt-4 text-[14px]">
          <Link to="/colores" className="underline underline-offset-4">Ver todas las cartillas</Link>
        </p>
      )}
    </PastelHeader>
    <div className="px-5 md:px-10 lg:px-16 pb-24">
      {charts.map((c) => {
        const nota = p?.colorNotes?.[c.key];
        const images = imagesOf(c);
        return (
          <section key={c.key} id={`c-${c.key}`} className="mt-16 scroll-mt-24">
            <h2 className="font-serif font-light text-[30px] leading-[1.1]">{c.title}</h2>
            <p className="mt-1 text-[14px] text-ink-soft">{c.subtitle}</p>
            {p ? (
              nota && (
                <p className="mt-3 inline-block bg-[#f3ece2] px-3 py-1.5 text-[14px] text-ink">Precio: {nota}</p>
              )
            ) : (
              <p className="mt-3 inline-block bg-[#f3ece2] px-3 py-1.5 text-[14px] text-ink">Para: {c.uso}</p>
            )}
            <div className={`mt-6 grid gap-3 ${images.length > 4 ? "grid-cols-2 md:grid-cols-5" : "grid-cols-1 sm:grid-cols-2"}`}>
              {images.map((im) => (
                <figure key={im.src}>
                  <div className="bg-white border border-black/5 flex items-center justify-center overflow-hidden">
                    <img src={im.src} alt={im.label} loading="lazy" className="max-w-full max-h-[620px] object-contain" />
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
          <Link to={`/producto/${p.slug}`} className="underline underline-offset-4">Volver a {p.name}</Link>
        ) : (
          <Link to="/" className="underline underline-offset-4">Volver a la tienda</Link>
        )}
      </p>
    </div>
    </>
  );
};

export default Colors;
