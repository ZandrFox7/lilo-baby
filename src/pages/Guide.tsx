import { Link } from "react-router-dom";
import { IMG } from "@/data";
import { Breadcrumb, btnDark } from "@/components/ui";
import { breadcrumbLd, useSeo } from "@/seo";

const PASOS = [
  ["Cabecera", "Mide el largo interior de la cabecera (desde el borde interno de un lado al otro)."],
  ["Pies", "Mide el largo interior del pie de cama (de borde interno a borde interno)."],
  ["Lateral izquierdo (o lateral 1)", "Mide el largo interior de ese lado (desde un extremo al otro)."],
  ["Lateral derecho (o lateral 2)", "Mide el largo interior de ese lado (desde un extremo al otro)."],
];

const Guide = () => {
  useSeo({
    title: "Guía de medidas para protectores de cuna",
    description: "Cómo medir la cuna o cama Montessori para tus protectores Lilo Baby: cabecera, pies y laterales, desde la parte superior del colchón.",
    image: IMG.guia,
    path: "/guia-de-medidas",
    jsonLd: [
      breadcrumbLd([{ label: "Inicio", to: "/" }, { label: "Guía de medidas", to: "/guia-de-medidas" }]),
      {
        "@context": "https://schema.org",
        "@type": "HowTo",
        name: "Cómo tomar las medidas para protectores de cuna",
        step: PASOS.map(([name, text], i) => ({ "@type": "HowToStep", position: i + 1, name, text })),
      },
    ],
  });
  return (
    <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 pt-8 pb-24">
      <Breadcrumb items={[{ label: "Inicio", to: "/" }, { label: "Guía de medidas" }]} />
      <div className="mt-6 md:mt-10 grid lg:grid-cols-[1fr_1.3fr] gap-10 items-start">
        <div>
          <h1 className="font-serif font-light text-[clamp(2.4rem,7vw,4rem)] leading-[0.98]">Guía de medidas</h1>
          <p className="mt-4 text-[16px] md:text-[18px] leading-[1.45] text-ink-soft">
            Los protectores van por encima del colchón y dentro de la cama, por eso las medidas se toman desde la parte superior del colchón.
          </p>
          <ol className="mt-8 space-y-5">
            {PASOS.map(([t, d], i) => (
              <li key={t} className="group flex gap-4 rounded-2xl p-3 -mx-3 transition-colors hover:bg-[#fbf7f2]">
                <span className="w-9 h-9 shrink-0 rounded-full bg-sand text-cocoa font-medium flex items-center justify-center text-[14px] transition-colors group-hover:bg-cocoa group-hover:text-white">{i + 1}</span>
                <span>
                  <span className="block text-[15px] font-medium">{t}</span>
                  <span className="block text-[14px] leading-[1.55] text-ink-soft">{d}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-8 rounded-2xl bg-[#f5dde2]/50 px-4 py-3 text-[14px] leading-[1.55]">
            <strong className="font-medium">Importante:</strong> las medidas se toman desde la parte superior del colchón, no desde la base de la
            cama.
          </p>
          <Link to="/categoria/protectores-de-cuna" className={`${btnDark} mt-8`}>
            Ver protectores de cuna
          </Link>
        </div>
        <img src={IMG.guia} alt="Guía de medidas para protectores de cama del catálogo Lilo Baby" width={1100} height={975} decoding="async" className="w-full rounded-3xl ring-1 ring-black/[0.05]" />
      </div>
    </div>
  );
};

export default Guide;
