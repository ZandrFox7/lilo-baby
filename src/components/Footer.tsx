import { Link, useLocation } from "react-router-dom";
import { ArrowUp, MapPin, Truck } from "lucide-react";
import { STORE, waLink } from "@/config";
import { CATEGORIES } from "@/data";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { InstagramIcon, TikTokIcon } from "./SocialIcons";

const PEDIDO = waLink("¡Hola Lilo Baby! 🤍 Quiero hacer un pedido.");
const AYUDA: [string, string][] = [
  ["Cómo pedir", waLink("¡Hola Lilo Baby! 🤍 ¿Cómo hago mi pedido?")],
  ["Costo de envío a mi ciudad", waLink("¡Hola Lilo Baby! 🤍 ¿Cuánto cuesta el envío a mi ciudad?")],
  ["Pedir el catálogo 2026", waLink("¡Hola Lilo Baby! 🤍 ¿Me envían el catálogo 2026?")],
];
const lk = "group inline-flex items-center py-1.5 text-[14px] leading-[1.5] text-white/65 hover:text-white";
const dot = <span aria-hidden className="w-0 h-px bg-[#e3a6b0] transition-all duration-300 group-hover:w-3 group-hover:mr-2" />;

export const Footer = () => {
  const { pathname } = useLocation();
  const enProducto = pathname.startsWith("/producto/");
  return (
    <footer className={`relative bg-ink text-white overflow-hidden ${enProducto ? "pb-20 lg:pb-0" : ""}`}>
      <span aria-hidden className="absolute -left-40 -top-40 w-[480px] h-[480px] rounded-full bg-[#e3a6b0] opacity-[0.12] blur-3xl" />
      <span aria-hidden className="absolute -right-40 bottom-0 w-[420px] h-[420px] rounded-full bg-[#8d5e3f] opacity-20 blur-3xl" />

      <div className="relative max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16">
        {/* Llamado a la acción */}
        <div className="py-14 md:py-20 grid lg:grid-cols-[1.4fr_1fr] gap-8 items-end border-b border-white/10">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#f5dde2]">Atención personalizada</p>
            <h2 className="mt-4 font-serif font-light text-[clamp(2.2rem,5vw,3.75rem)] leading-[1.02]">
              Hecho a mano con amor para todas las familias del Perú.
            </h2>
          </div>
          <div className="lg:justify-self-end w-full lg:max-w-[380px]">
            <p className="text-[15px] leading-[1.6] text-white/70">
              Cuéntanos qué necesitas y te respondemos con colores, medidas y el costo de envío a tu ciudad.
            </p>
            <a
              href={PEDIDO}
              target="_blank"
              rel="noopener"
              className="group mt-5 flex items-center justify-between h-14 pl-6 pr-2 rounded-full bg-[#25D366] text-white text-[15px] font-medium shadow-[0_12px_30px_-12px_rgba(37,211,102,0.8)] hover:bg-[#1ebe5b] hover:-translate-y-0.5"
            >
              WhatsApp {STORE.whatsappDisplay}
              <span className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center transition-transform duration-300 group-hover:rotate-12">
                <WhatsAppIcon size={20} />
              </span>
            </a>
          </div>
        </div>

        {/* Columnas */}
        <div className="py-12 md:py-14 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" aria-label="Lilo Baby, inicio" className="inline-block rounded-2xl bg-white px-4 py-2 hover:scale-105">
              <img src="/logo-lilo.png" alt="Lilo Baby & Kids" loading="lazy" className="h-12 w-auto" />
            </Link>
            <ul className="mt-6 space-y-3 text-[14px] text-white/65">
              <li className="flex items-start gap-3">
                <MapPin size={17} className="mt-0.5 shrink-0 text-[#e3a6b0]" aria-hidden />
                Tienda virtual y taller en {STORE.workshop}
              </li>
              <li className="flex items-start gap-3">
                <Truck size={17} className="mt-0.5 shrink-0 text-[#e3a6b0]" aria-hidden />
                {STORE.shipping}
              </li>
            </ul>
            <div className="mt-6 flex gap-2">
              {[
                [STORE.instagram, "Instagram", <InstagramIcon key="i" size={18} />],
                [STORE.tiktok, "TikTok", <TikTokIcon key="t" size={16} />],
                [PEDIDO, "WhatsApp", <WhatsAppIcon key="w" size={18} />],
              ].map(([href, label, icon]) => (
                <a
                  key={label as string}
                  href={href as string}
                  target="_blank"
                  rel="noopener"
                  aria-label={label as string}
                  className="w-11 h-11 rounded-full flex items-center justify-center bg-white/[0.08] ring-1 ring-white/10 text-white/80 hover:bg-white hover:text-ink hover:-translate-y-0.5"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-white">Tienda</h3>
            <ul className="mt-4">
              {CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link to={`/categoria/${c.slug}`} className={lk}>{dot}{c.nav}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-white">Ayuda</h3>
            <ul className="mt-4">
              <li><Link to="/colores" className={lk}>{dot}Colores y estampados</Link></li>
              <li><Link to="/guia-de-medidas" className={lk}>{dot}Guía de medidas</Link></li>
              {AYUDA.map(([label, href]) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener" className={lk}>{dot}{label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-white">Lo más pedido</h3>
            <ul className="mt-4">
              {[
                ["Protector de cuna clásico", "/producto/protector-cuna-clasico"],
                ["Protector personalizado", "/producto/protector-cuna-personalizado"],
                ["Almohada con nombre", "/producto/almohada-modelo-banderin"],
                ["Conjuntos de temporada", "/categoria/conjuntos"],
              ].map(([l, to]) => (
                <li key={to}><Link to={to} className={lk}>{dot}{l}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        {/* Barra final */}
        <div className="py-6 sm:pr-20 border-t border-white/10 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-4 text-[13px] text-white/50">
          <p>© {new Date().getFullYear()} Lilo Baby · Hecho a mano en Perú</p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group self-start sm:self-auto inline-flex items-center gap-2 h-10 pl-4 pr-1.5 rounded-full ring-1 ring-white/15 text-white/70 hover:text-white hover:ring-white/40"
          >
            Volver arriba
            <span className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-0.5">
              <ArrowUp size={14} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export const WhatsAppFloat = () => {
  // En la ficha de producto el móvil ya tiene su barra fija de pedido
  const { pathname } = useLocation();
  const enProducto = pathname.startsWith("/producto/");
  return (
    <a
      href={PEDIDO}
      target="_blank"
      rel="noopener"
      aria-label="Escríbenos por WhatsApp"
      className={`group fixed right-4 bottom-4 md:right-[30px] md:bottom-[24px] z-40 w-14 h-14 md:w-[60px] md:h-[60px] rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_-6px_rgba(37,211,102,0.6)] items-center justify-center hover:scale-110 hover:shadow-[0_12px_30px_-6px_rgba(37,211,102,0.8)] ${enProducto ? "hidden lg:flex" : "flex"}`}
    >
      <span aria-hidden className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 animate-ping [animation-duration:2.5s] group-hover:hidden" />
      <WhatsAppIcon size={30} className="relative" />
      <span className="pointer-events-none absolute right-full mr-3 hidden md:block whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-[13px] text-white opacity-0 translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
        ¿Te ayudamos con tu pedido?
      </span>
    </a>
  );
};
