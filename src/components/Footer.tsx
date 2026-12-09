import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUp, MapPin, Truck } from "lucide-react";
import { STORE, waLink } from "@/config";
import { CATEGORIES } from "@/data";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { InstagramIcon, TikTokIcon } from "./SocialIcons";
import { scrollToTop } from "@/smooth";

const PEDIDO = waLink("¡Hola Lilo Baby! 🤍 Quiero hacer un pedido.");
const AYUDA: [string, string][] = [
  ["Cómo pedir", waLink("¡Hola Lilo Baby! 🤍 ¿Cómo hago mi pedido?")],
  ["Costo de envío a mi ciudad", waLink("¡Hola Lilo Baby! 🤍 ¿Cuánto cuesta el envío a mi ciudad?")],
  ["Pedir el catálogo 2026", waLink("¡Hola Lilo Baby! 🤍 ¿Me envían el catálogo 2026?")],
];

const COLS: { title: string; links: [string, string, boolean?][] }[] = [
  { title: "Tienda", links: CATEGORIES.map((c) => [c.nav, `/categoria/${c.slug}`] as [string, string]) },
  {
    title: "Ayuda",
    links: [
      ["Colores y estampados", "/colores"],
      ["Guía de medidas", "/guia-de-medidas"],
      ...AYUDA.map(([l, h]) => [l, h, true] as [string, string, boolean]),
    ],
  },
  {
    title: "Lo más pedido",
    links: [
      ["Protector de cuna clásico", "/producto/protector-cuna-clasico"],
      ["Protector personalizado", "/producto/protector-cuna-personalizado"],
      ["Almohada con nombre", "/producto/almohada-modelo-banderin"],
      ["Conjuntos de temporada", "/categoria/conjuntos"],
    ],
  },
  {
    title: "Contacto",
    links: [
      [`WhatsApp ${STORE.whatsappDisplay}`, PEDIDO, true],
      ["Instagram · @lilobaby.pe", STORE.instagram, true],
      ["TikTok · @lilobaby.pe", STORE.tiktok, true],
    ],
  },
];

const lk = "group inline-flex items-center py-1.5 text-[13px] sm:text-[14px] leading-[1.5] text-[#7a5a45] hover:text-cocoa";
const dot = <span aria-hidden className="w-0 h-px bg-[#d98f9c] transition-all duration-300 group-hover:w-3 group-hover:mr-2" />;
const social = "w-11 h-11 rounded-full flex items-center justify-center bg-white text-cocoa ring-1 ring-cocoa/15 shadow-[0_6px_16px_-10px_rgba(141,94,63,0.6)] hover:bg-cocoa hover:text-white hover:-translate-y-0.5";

export const Footer = () => {
  const { pathname } = useLocation();
  const enProducto = pathname.startsWith("/producto/");
  return (
    <footer className={`relative overflow-hidden bg-[#f7ede6] text-[#4a3326] ${enProducto ? "pb-20 lg:pb-0" : ""}`}>
      {/* fondo suave con los colores del logo */}
      <span aria-hidden className="absolute -left-40 -top-40 w-[520px] h-[520px] rounded-full bg-[#f3cfd6] opacity-60 blur-3xl" />
      <span aria-hidden className="absolute -right-40 -top-40 w-[520px] h-[520px] rounded-full bg-[#f3cfd6] opacity-60 blur-3xl" />
      <span aria-hidden className="absolute left-1/2 -translate-x-1/2 -bottom-60 w-[700px] h-[420px] rounded-full bg-[#e9d2bf] opacity-70 blur-3xl" />
      {/* guirnalda superior */}
      <svg aria-hidden className="absolute inset-x-0 top-0 w-full h-4 opacity-80" preserveAspectRatio="none">
        <defs>
          <pattern id="puntos-footer" width="28" height="16" patternUnits="userSpaceOnUse">
            <circle cx="7" cy="8" r="2.4" fill="#e3a6b0" />
            <circle cx="21" cy="8" r="2.4" fill="#c9a184" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#puntos-footer)" />
      </svg>

      <div className="relative max-w-[1200px] mx-auto px-5 md:px-10">
        {/* Bloque central: logo, frase, llamado a la acción y redes */}
        <div className="pt-16 md:pt-20 pb-12 md:pb-14 flex flex-col items-center text-center">
          <Link to="/" aria-label="Lilo Baby, inicio" className="hover:scale-105">
            <img src="/logo-lilo.png" alt="Lilo Baby & Kids" width={149} height={96} loading="lazy" className="h-20 md:h-24 w-auto" />
          </Link>
          <div className="mt-6 flex items-center gap-3 text-[#d98f9c]" aria-hidden>
            <span className="w-10 h-px bg-current" />
            <span className="text-[14px]">♥</span>
            <span className="w-10 h-px bg-current" />
          </div>
          <h2 className="mt-5 max-w-[720px] font-serif font-light text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.05] text-[#4a3326]">
            Hecho a mano con amor para todas las familias del Perú.
          </h2>
          <p className="mt-4 max-w-[520px] text-[15px] leading-[1.6] text-[#7a5a45]">
            Cuéntanos qué necesitas y te respondemos con colores, medidas y el costo de envío a tu ciudad.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
            <a
              href={PEDIDO}
              target="_blank"
              rel="noopener"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 h-13 min-h-[52px] px-7 rounded-full bg-wa text-white text-[15px] font-medium shadow-[0_12px_28px_-12px_rgba(21,128,61,0.8)] hover:bg-wa-dark hover:-translate-y-0.5"
            >
              <WhatsAppIcon size={19} className="transition-transform duration-300 group-hover:rotate-12" />
              Escríbenos al {STORE.whatsappDisplay}
            </a>
            <Link
              to="/guia-de-medidas"
              className="w-full sm:w-auto inline-flex items-center justify-center h-13 min-h-[52px] px-7 rounded-full bg-white text-cocoa text-[15px] font-medium ring-1 ring-cocoa/20 hover:bg-cocoa hover:text-white hover:-translate-y-0.5"
            >
              Guía de medidas
            </Link>
          </div>
          <div className="mt-8 flex justify-center gap-3">
            <a href={STORE.instagram} target="_blank" rel="noopener" aria-label="Instagram" className={social}><InstagramIcon size={18} /></a>
            <a href={STORE.tiktok} target="_blank" rel="noopener" aria-label="TikTok" className={social}><TikTokIcon size={16} /></a>
            <a href={PEDIDO} target="_blank" rel="noopener" aria-label="WhatsApp" className={social}><WhatsAppIcon size={18} /></a>
          </div>
        </div>

        {/* 4 columnas iguales dentro de una tarjeta */}
        <div className="rounded-[28px] bg-white/70 backdrop-blur ring-1 ring-cocoa/10 shadow-[0_20px_50px_-30px_rgba(141,94,63,0.45)] px-4 sm:px-6 md:px-10 py-10 grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-10">
          {COLS.map((col) => (
            <div key={col.title} className="text-center lg:text-left">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cocoa">{col.title}</h3>
              <span aria-hidden className="mt-3 mx-auto lg:mx-0 block w-8 h-[2px] rounded-full bg-[#e3a6b0]" />
              <ul className="mt-4">
                {col.links.map(([label, to, ext]) => (
                  <li key={label}>
                    {ext ? (
                      <a href={to} target="_blank" rel="noopener" className={lk}>{dot}{label}</a>
                    ) : (
                      <Link to={to} className={lk}>{dot}{label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Datos de la tienda */}
        <ul className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-x-8 gap-y-3 text-[14px] text-[#7a5a45]">
          <li className="inline-flex items-center gap-2"><MapPin size={16} className="text-[#d98f9c]" aria-hidden /> Tienda virtual y taller en {STORE.workshop}</li>
          <li className="inline-flex items-center gap-2"><Truck size={16} className="text-[#d98f9c]" aria-hidden /> {STORE.shipping}</li>
        </ul>

        {/* Barra final simétrica: © | volver arriba | crédito */}
        <div className="mt-10 py-6 border-t border-cocoa/15 grid gap-4 md:grid-cols-[1fr_auto_1fr] items-center text-center text-[13px] text-cocoa-deep">
          <p className="md:text-left">© {new Date().getFullYear()} Lilo Baby · Hecho a mano en Perú</p>
          <button
            onClick={() => scrollToTop(true)}
            aria-label="Volver arriba"
            className="group justify-self-center w-11 h-11 rounded-full bg-cocoa text-white flex items-center justify-center shadow-[0_8px_20px_-10px_rgba(141,94,63,0.9)] hover:bg-[#6f4930] hover:-translate-y-1"
          >
            <ArrowUp size={18} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
          <p className="md:text-right">
            Diseño y desarrollo web por{" "}
            <a
              href="https://toca.pe"
              target="_blank"
              rel="noopener"
              className="group inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 font-semibold text-cocoa ring-1 ring-cocoa/15 hover:bg-cocoa hover:text-white"
            >
              toca.pe
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export const WhatsAppFloat = () => {
  // En la ficha de producto el móvil ya tiene su barra fija de pedido
  const { pathname } = useLocation();
  const enProducto = pathname.startsWith("/producto/");
  // Se esconde cuando el footer está a la vista (ahí ya hay botones de WhatsApp)
  const [oculto, setOculto] = useState(false);
  useEffect(() => {
    const f = document.querySelector("footer");
    if (!f || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setOculto(e.isIntersecting), { threshold: 0.05 });
    io.observe(f);
    return () => io.disconnect();
  }, [pathname]);
  return (
    <a
      href={PEDIDO}
      target="_blank"
      rel="noopener"
      aria-label="Escríbenos por WhatsApp"
      className={`group fixed right-4 bottom-4 md:right-[30px] md:bottom-[24px] z-40 w-14 h-14 md:w-[60px] md:h-[60px] rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_-6px_rgba(37,211,102,0.6)] items-center justify-center hover:scale-110 hover:shadow-[0_12px_30px_-6px_rgba(37,211,102,0.8)] transition-all duration-500 ${enProducto ? "hidden lg:flex" : "flex"} ${oculto ? "opacity-0 translate-y-6 pointer-events-none" : ""}`}
    >
      <span aria-hidden className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 animate-ping [animation-duration:2.5s] group-hover:hidden" />
      <WhatsAppIcon size={30} className="relative" />
      <span className="pointer-events-none absolute right-full mr-3 hidden md:block whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-[13px] text-white opacity-0 translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
        ¿Te ayudamos con tu pedido?
      </span>
    </a>
  );
};
