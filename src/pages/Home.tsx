import { Link } from "react-router-dom";
import { ArrowUpRight, HeartHandshake, MessageCircle, Package, Plus, Ruler, Scissors, Sparkles, Truck } from "lucide-react";
import { STORE, waLink } from "@/config";
import { BEST_SELLERS, CATEGORIES, COLOR_CHARTS, getProduct, IMG, productsIn, TRABAJOS, type Product } from "@/data";
import { Arrows, btnDark, btnWhatsApp, LinkArrow, linkUnder, ProductCard, RefBadge, useCarousel } from "@/components/ui";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useSeo } from "@/seo";

const img = (n: string) => `/img/cat/${n}.jpg`;
const PEDIDO = waLink("¡Hola Lilo Baby! 🤍 Quiero hacer un pedido.");
const wrap = "max-w-[1440px] mx-auto";

const SectionHead = ({ eyebrow, title, text, action }: { eyebrow?: string; title: string; text?: string; action?: React.ReactNode }) => (
  <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8 md:mb-10">
    <div className="max-w-[640px]">
      {eyebrow && (
        <p className="mb-3 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.25em] text-cocoa">
          <span aria-hidden className="w-6 h-px bg-cocoa/50" />
          {eyebrow}
        </p>
      )}
      <h2 className="font-serif font-light text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.04]">{title}</h2>
      {text && <p className="mt-3 text-[16px] leading-[1.5] text-ink-soft">{text}</p>}
    </div>
    {action}
  </div>
);

/* Portada: texto del catálogo + mosaico de fotos reales */
const Hero = () => (
  <section className="relative overflow-hidden bg-gradient-to-b from-sand to-[#f7f3ee]">
    <span aria-hidden className="absolute -left-32 -top-32 w-[420px] h-[420px] rounded-full bg-[#f5dde2] opacity-60 blur-3xl" />
    <span aria-hidden className="absolute right-[30%] -bottom-48 w-[420px] h-[420px] rounded-full bg-[#e2ecdb] opacity-60 blur-3xl" />
    <div className={`relative ${wrap} grid lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-10 items-center px-5 md:px-10 lg:px-16 py-10 md:py-16 lg:py-20`}>
      <div className="max-w-[580px] animate-fade-in">
        <p className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-[12px] font-medium uppercase tracking-[0.2em] text-cocoa ring-1 ring-cocoa/10">
          <Sparkles size={13} aria-hidden /> Nuevo catálogo 2026
        </p>
        <h1 className="mt-5 font-serif font-light text-[clamp(2.75rem,8.5vw,5.25rem)] leading-[0.92]">
          Accesorios personalizados para tu bebé.
        </h1>
        <p className="mt-6 text-[17px] leading-[1.55] text-ink-soft max-w-[460px]">
          Protectores de cuna, sábanas, almohadas con su nombre bordado y más, hechos a mano en nuestro taller con algodón Perú Pima.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3">
          <Link to="/categoria/protectores-de-cuna" className={btnDark}>Ver protectores de cuna</Link>
          <a href={PEDIDO} target="_blank" rel="noopener" className={btnWhatsApp}>
            <WhatsAppIcon size={18} /> Pedir por WhatsApp
          </a>
        </div>
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-ink-soft">
          <li className="inline-flex items-center gap-2"><Scissors size={15} className="text-cocoa" aria-hidden /> Hecho a mano</li>
          <li className="inline-flex items-center gap-2"><Truck size={15} className="text-cocoa" aria-hidden /> Envíos a todo el Perú</li>
          <li className="inline-flex items-center gap-2"><HeartHandshake size={15} className="text-cocoa" aria-hidden /> Personalizado a tu medida</li>
        </ul>
      </div>
      <div className="relative grid grid-cols-[1.1fr_1fr] gap-2 md:gap-3 max-w-[720px] lg:ml-auto w-full">
        <div className="hidden sm:flex absolute z-10 -left-6 bottom-10 items-center gap-3 rounded-2xl bg-white/90 backdrop-blur-md px-4 py-3 shadow-[0_20px_40px_-20px_rgba(53,51,49,0.5)] ring-1 ring-black/[0.05] animate-[float_6s_ease-in-out_infinite]">
          <span className="w-10 h-10 rounded-full bg-[#f5dde2] text-cocoa flex items-center justify-center"><Scissors size={18} aria-hidden /></span>
          <span className="leading-[1.25]">
            <span className="block text-[13px] font-medium">Bordado con su nombre</span>
            <span className="block text-[12px] text-ink-soft">Almohadas desde S/ 75</span>
          </span>
        </div>
        <div className="hidden sm:flex absolute z-10 -right-3 top-8 items-center gap-2 rounded-full bg-ink text-white px-4 py-2 text-[12px] font-medium shadow-lg animate-[float_7s_ease-in-out_1s_infinite]">
          <Truck size={14} aria-hidden /> Envíos a todo el Perú
        </div>
        {[
          ["/producto/protector-cuna-personalizado", "diseno-op2", "Set de protectores taupe con lazo y blonda en cama casita Montessori", "row-span-2"],
          ["/producto/almohada-modelo-banderin", "almohada-aitana", "Almohada Aitana bordada con banderín y osito lila", "aspect-[4/5]"],
          ["/producto/protector-cuna-clasico", "clasico-op1", "Protector clásico gris con lazos celestes", "aspect-[4/5]"],
        ].map(([to, f, alt, cls], i) => (
          <Link
            key={f}
            to={to}
            className={`group relative overflow-hidden rounded-2xl md:rounded-3xl shadow-[0_20px_40px_-24px_rgba(53,51,49,0.5)] ${cls}`}
            style={{ animation: `fade-in .7s ease ${0.1 + i * 0.12}s both` }}
          >
            <RefBadge src={img(f)} />
            <img
              src={img(f)}
              alt={alt}
              {...(i === 0 ? { fetchpriority: "high" } : { loading: "lazy" as const })}
              className="w-full h-full object-cover transition-transform duration-[900ms] group-hover:scale-[1.05]"
            />
          </Link>
        ))}
      </div>
    </div>
  </section>
);

const Ventajas = () => {
  const items = [
    [Scissors, "Hecho a mano", "Cada pieza se confecciona en nuestro taller en Lima."],
    [Sparkles, "Algodón Perú Pima", "Telas suaves de 200 a 400 hilos para su piel."],
    [Ruler, "A tu medida", "Colecho, cuna, Montessori o la medida que necesites."],
    [Truck, "Envíos a todo el Perú", "Por courier y Shalom, bien empacado."],
  ] as const;
  return (
    <section className={`${wrap} px-4 md:px-10 pb-20 md:pb-28`}>
      <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {items.map(([Icon, t, d]) => (
          <li key={t} className="group rounded-3xl bg-[#fbf7f2] ring-1 ring-black/[0.04] px-4 sm:px-6 py-6 md:py-7 flex flex-col items-start gap-4 transition-all duration-500 hover:bg-white hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(141,94,63,0.5)] reveal">
            <span className="shrink-0 w-12 h-12 rounded-2xl bg-white text-cocoa ring-1 ring-cocoa/10 flex items-center justify-center transition-all duration-300 group-hover:bg-cocoa group-hover:text-white group-hover:scale-110">
              <Icon size={19} strokeWidth={1.6} aria-hidden />
            </span>
            <span>
              <span className="block text-[14px] md:text-[15px] font-medium leading-[1.4]">{t}</span>
              <span className="block mt-0.5 text-[13px] leading-[1.45] text-ink-soft">{d}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
};

const MARQUEE = ["Hecho a mano", "Algodón Perú Pima", "Bordado con su nombre", "Envíos a todo el Perú", "Colecho, cuna y Montessori", "Catálogo 2026"];
const Marquee = () => (
  <section aria-label="Lo que nos hace especiales" className="relative bg-ink text-white py-4 md:py-5 overflow-hidden">
    <div className="flex w-max animate-[marquee_40s_linear_infinite] hover:[animation-play-state:paused]">
      {[0, 1].map((k) => (
        <ul key={k} aria-hidden={k === 1} className="flex shrink-0 items-center">
          {MARQUEE.map((t) => (
            <li key={t} className="flex items-center gap-6 md:gap-10 pr-6 md:pr-10 font-serif text-[22px] md:text-[30px] font-light whitespace-nowrap">
              {t}
              <span aria-hidden className="text-[#e3a6b0] text-[18px]">✦</span>
            </li>
          ))}
        </ul>
      ))}
    </div>
  </section>
);

const BENTO = ["col-span-2 row-span-2", "", "", "", "", "lg:col-span-2", "col-span-2 lg:col-span-2"];
const Categories = () => (
  <section className={`${wrap} px-4 md:px-10 py-20 md:py-28`}>
    <SectionHead
      eyebrow="Tienda"
      title="Compra por categoría"
      text="Todo lo que necesita la cuna de tu bebé, hecho a mano y a tu medida."
      action={<Link to="/categoria/protectores-de-cuna" className={linkUnder}><LinkArrow>Ver protectores de cuna</LinkArrow></Link>}
    />
    <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[200px] sm:auto-rows-[240px] lg:auto-rows-[260px] gap-3 md:gap-4">
      {CATEGORIES.map((c, i) => (
        <Link
          key={c.slug}
          to={`/categoria/${c.slug}`}
          className={`group relative overflow-hidden rounded-3xl bg-card ring-1 ring-black/[0.04] transition-shadow duration-500 hover:shadow-[0_24px_50px_-24px_rgba(53,51,49,0.55)] reveal ${BENTO[i] ?? ""}`}
        >
          <img src={c.image} alt={c.name} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[900ms] group-hover:scale-[1.07]" />
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent transition-opacity duration-500 group-hover:from-black/80" />
          <div className="absolute inset-x-0 bottom-0 p-4 md:p-5 flex items-end justify-between gap-3 text-white">
            <div>
              <p className={`font-serif leading-[1.08] ${i === 0 ? "text-[26px] md:text-[38px]" : "text-[19px] md:text-[23px]"}`}>{c.name}</p>
              <p className="mt-1 text-[12px] text-white/80">{productsIn(c.slug).length} productos</p>
            </div>
            <span className="hidden sm:flex shrink-0 w-10 h-10 rounded-full bg-white text-ink items-center justify-center opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
              <ArrowUpRight size={18} aria-hidden />
            </span>
          </div>
        </Link>
      ))}
    </div>
  </section>
);

const BestSellers = () => {
  const c = useCarousel();
  const items = BEST_SELLERS.map(getProduct).filter(Boolean) as Product[];
  return (
    <section className={`${wrap} px-5 md:px-10 pb-20 md:pb-28`}>
      <SectionHead eyebrow="Favoritos" title="Los más pedidos" text="Los favoritos de las familias Lilo Baby." action={<Arrows c={c} />} />
      <div ref={c.ref} onScroll={c.update} className="flex gap-3 md:gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-5 px-5 md:mx-0 md:px-0 scroll-px-5 md:scroll-px-0 pb-4">
        {items.map((p) => (
          <ProductCard key={p.slug} p={p} className="shrink-0 w-[68vw] sm:w-[42vw] md:w-[calc((100%-3rem)/4)] snap-start" />
        ))}
      </div>
    </section>
  );
};

/* Dedicatoria del catálogo (pág. 2) */
const Story = () => (
  <section className={`${wrap} px-4 md:px-10 pb-20 md:pb-28`}>
    <div className="grid md:grid-cols-2 gap-6 md:gap-12 items-center bg-gradient-to-br from-sand to-[#f5dde2]/60 rounded-[32px] overflow-hidden reveal">
      <img src={IMG.lilito} alt="Bebé con vestido crema" loading="lazy" decoding="async" className="w-full max-h-[760px] object-cover aspect-[4/5] md:aspect-[3/4]" />
      <div className="px-6 pb-10 md:p-12 max-w-[520px]">
        <p className="text-[12px] font-medium uppercase tracking-[0.25em] text-cocoa">Nuestra historia · para la pequeña Lilito</p>
        <p className="mt-5 font-serif font-light text-[26px] md:text-[36px] leading-[1.15]">
          «Tú inspiraste este sueño y llenaste de amor cada detalle. Lilo Baby nace de ti y para acompañar con ternura los primeros
          sueños de muchos pequeños.»
        </p>
        <p className="mt-5 text-[15px] text-ink-soft">Con todo nuestro amor, Lilo Baby ♡</p>
        <p className="mt-8 text-[14px] leading-[1.6]">
          Tienda virtual y taller en {STORE.workshop}. {STORE.shipping}.
        </p>
      </div>
    </div>
  </section>
);

/* Almohadas con nombre */
const Personaliza = () => {
  const fotos = [
    ["almohada-aylin", "Aylín · modelo banderín"],
    ["almohada-adrian", "Adrián · modelo banderín"],
    ["almohada-soguita-walter", "Walter · modelo soguita"],
    ["almohada-muselina", "Leo y Mía · modelo muselina"],
  ];
  return (
    <section className={`${wrap} px-4 md:px-10 pb-20 md:pb-28`}>
      <SectionHead
        eyebrow="Personalizado"
        title="Su nombre, bordado."
        text="Almohadas personalizadas para toda la familia: banderín, blonda, soguita, vichy o muselina, de 53 × 40 cm."
        action={<Link to="/categoria/almohadas-personalizadas" className={linkUnder}><LinkArrow>Ver todas las almohadas</LinkArrow></Link>}
      />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {fotos.map(([f, label]) => (
          <Link key={f} to="/categoria/almohadas-personalizadas" className="group block reveal">
            <div className="relative aspect-square bg-white overflow-hidden flex items-center justify-center rounded-2xl ring-1 ring-black/[0.05] transition-shadow duration-500 group-hover:shadow-[0_18px_40px_-18px_rgba(53,51,49,0.4)]">
              <RefBadge src={img(f)} />
              <img src={img(f)} alt={`Almohada personalizada ${label}`} loading="lazy" decoding="async" className="max-w-full max-h-full object-contain transition-transform duration-700 group-hover:scale-[1.06]" />
            </div>
            <p className="mt-2.5 text-[13px] text-ink-soft transition-colors group-hover:text-cocoa">{label}</p>
          </Link>
        ))}
      </div>
    </section>
  );
};

const ComoPedir = () => {
  const pasos = [
    [Package, "Elige tu producto", "Revisa medidas, modelos y precios en la tienda."],
    [MessageCircle, "Escríbenos por WhatsApp", "Te ayudamos con colores, estampados y el nombre a bordar."],
    [Truck, "Recíbelo en casa", "Lo confeccionamos a mano y lo enviamos a todo el Perú."],
  ] as const;
  return (
    <section className={`${wrap} px-5 md:px-10 pb-20 md:pb-28`}>
      <SectionHead eyebrow="Cómo pedir" title="Pedir es muy fácil." text="Sin registros ni carritos: armamos tu pedido contigo, paso a paso." />
      <ol className="grid md:grid-cols-3 gap-4">
        {pasos.map(([Icon, t, d], i) => (
          <li key={t} className="group relative rounded-3xl bg-[#fbf7f2] ring-1 ring-black/[0.04] p-6 md:p-8 transition-all duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-[0_24px_50px_-28px_rgba(141,94,63,0.5)] reveal">
            <span className="absolute right-6 top-4 font-serif text-[64px] leading-none text-cocoa/10 transition-colors group-hover:text-cocoa/20" aria-hidden>
              {i + 1}
            </span>
            <span className="w-12 h-12 rounded-full bg-white text-cocoa ring-1 ring-cocoa/15 flex items-center justify-center transition-all duration-300 group-hover:bg-cocoa group-hover:text-white">
              <Icon size={20} strokeWidth={1.6} aria-hidden />
            </span>
            <h3 className="mt-5 font-serif text-[24px] leading-[1.15]">{t}</h3>
            <p className="mt-2 text-[14px] leading-[1.55] text-ink-soft">{d}</p>
          </li>
        ))}
      </ol>
    </section>
  );
};

const Colores = () => (
  <section className="bg-sand">
    <div className={`${wrap} px-5 md:px-16 lg:px-24 py-20 md:py-28 grid md:grid-cols-[1fr_1.4fr] gap-10 items-center`}>
      <div className="reveal">
        <h2 className="font-serif font-light text-[32px] md:text-[42px] leading-[1.08]">Colores y estampados.</h2>
        <p className="mt-3 text-[16px] leading-[1.5] text-ink-soft">
          Color entero en algodón Perú Pima de 200 hilos (pastel y vivos), estampados básicos, estampados premium de 240 hilos y
          sábanas de 300 y 400 hilos.
        </p>
        <Link to="/colores" className={`${btnDark} mt-7`}>Ver todas las cartillas</Link>
      </div>
      <div className="grid grid-cols-3 gap-2 md:gap-3">
        {[COLOR_CHARTS[0].images[0], COLOR_CHARTS[0].images[1], COLOR_CHARTS[1].images[0], COLOR_CHARTS[2].images[5], COLOR_CHARTS[2].images[2], COLOR_CHARTS[2].images[6]].map((im) => (
          <Link key={im.src} to="/colores" aria-label={im.label} className="group aspect-square bg-white overflow-hidden flex items-center justify-center rounded-2xl ring-1 ring-black/[0.05] hover:-translate-y-1 hover:shadow-[0_16px_30px_-18px_rgba(53,51,49,0.5)] reveal">
            <img src={im.src} alt={im.label} loading="lazy" decoding="async" className="max-w-full max-h-full object-contain transition-transform duration-700 group-hover:scale-[1.06]" />
          </Link>
        ))}
      </div>
    </div>
  </section>
);

const Conjuntos = () => {
  const items = productsIn("conjuntos").slice(0, 8);
  const c = useCarousel();
  return (
    <section className={`${wrap} px-5 md:px-10 py-20 md:py-28`}>
      <SectionHead
        eyebrow="Cierre de temporada"
        title="Conjuntos para niños y niñas"
        text="Niños y niñas de 1 a 8 años, desde S/ 40. Por compras del catálogo, llévate cualquier conjunto en S/ 38."
        action={<Arrows c={c} />}
      />
      <div ref={c.ref} onScroll={c.update} className="flex gap-3 md:gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-5 px-5 md:mx-0 md:px-0 scroll-px-5 md:scroll-px-0 pb-4">
        {items.map((p) => (
          <ProductCard key={p.slug} p={p} className="shrink-0 w-[58vw] sm:w-[38vw] md:w-[calc((100%-4rem)/5)] snap-start" />
        ))}
      </div>
      <Link to="/categoria/conjuntos" className={`${linkUnder} mt-6`}><LinkArrow>Ver los 33 conjuntos</LinkArrow></Link>
    </section>
  );
};

const Trabajos = () => (
  <section className={`${wrap} px-4 md:px-10 pb-20 md:pb-28`}>
    <SectionHead eyebrow="Nuestros clientes" title="Trabajos realizados y envíos." text={`${STORE.shipping}. Cada pedido se empaca con cuidado en nuestro taller.`} />
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
      {TRABAJOS.map((src, i) => (
        <div key={src} className="group aspect-[3/4] bg-card overflow-hidden rounded-2xl reveal">
          <img src={src} alt={`Trabajo realizado ${i + 1} por Lilo Baby`} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]" />
        </div>
      ))}
    </div>
  </section>
);

/* Preguntas frecuentes: solo datos que ya están en la web. También van a Google como FAQPage */
const FAQ: [string, string][] = [
  ["¿Cómo hago mi pedido?", `Elige tu producto en la tienda y escríbenos por WhatsApp al ${STORE.whatsappDisplay}. Sin registros ni carritos: armamos tu pedido contigo, con colores, medidas y el nombre a bordar.`],
  ["¿Hacen envíos a todo el Perú?", `Sí. ${STORE.shipping}. Cada pedido se empaca con cuidado en nuestro taller.`],
  ["¿Puedo pedir una medida especial?", "Sí. Confeccionamos para colecho, cuna estándar, cama Montessori o la medida que necesites. En la guía de medidas te explicamos cómo medir la cuna o cama en 4 pasos."],
  ["¿Qué tela usan?", "Algodón Perú Pima: color entero de 200 hilos (pastel y vivos), estampados básicos, estampados premium de 240 hilos y sábanas de 300 y 400 hilos."],
  ["¿Pueden bordar el nombre de mi bebé?", "Sí. Nuestras almohadas personalizadas llevan su nombre bordado, en modelos banderín, blonda, soguita, vichy o muselina, de 53 × 40 cm."],
  ["¿Dónde está su taller?", `Somos una tienda virtual con taller en ${STORE.workshop}, donde hacemos a mano cada pieza.`],
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

const Preguntas = () => (
  <section className="bg-[#fbf7f2] border-t border-black/[0.04]">
    <div className="max-w-[860px] mx-auto px-5 md:px-10 py-20 md:py-28 text-center">
      <p className="mb-3 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.25em] text-cocoa">
        <span aria-hidden className="w-6 h-px bg-cocoa/50" />
        Preguntas frecuentes
        <span aria-hidden className="w-6 h-px bg-cocoa/50" />
      </p>
      <h2 className="font-serif font-light text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.04]">Todo lo que necesitas saber.</h2>
      <div className="mt-10 text-left divide-y divide-black/[0.07] rounded-3xl bg-white ring-1 ring-black/[0.05] shadow-[0_24px_60px_-40px_rgba(141,94,63,0.5)] px-5 md:px-8">
        {FAQ.map(([q, a], i) => (
          <details key={q} className="faq group" open={i === 0}>
            <summary className="flex items-center justify-between gap-4 py-5 cursor-pointer list-none font-serif text-[20px] md:text-[22px] leading-[1.25] transition-colors hover:text-cocoa">
              {q}
              <span aria-hidden className="shrink-0 w-9 h-9 rounded-full bg-sand text-cocoa flex items-center justify-center transition-all duration-300 group-open:rotate-45 group-open:bg-cocoa group-open:text-white">
                <Plus size={16} />
              </span>
            </summary>
            <p className="pb-6 -mt-1 pr-12 text-[15px] leading-[1.65] text-ink-soft">{a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

const Home = () => {
  useSeo({ path: "/", jsonLd: faqLd });
  return (
    <>
      <Hero />
      <Marquee />
      <Categories />
      <Ventajas />
      <BestSellers />
      <Story />
      <Personaliza />
      <ComoPedir />
      <Colores />
      <Conjuntos />
      <Trabajos />
      <Preguntas />
    </>
  );
};

export default Home;
