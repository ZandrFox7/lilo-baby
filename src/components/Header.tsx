import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { STORE, waLink } from "@/config";
import { CATEGORIES, productsIn } from "@/data";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { InstagramIcon, TikTokIcon } from "./SocialIcons";
import { lockScroll } from "@/smooth";

const PEDIDO = waLink("¡Hola Lilo Baby! 🤍 Quiero hacer un pedido.");
const linkPill = (active: boolean) =>
  `relative inline-flex items-center gap-1 h-10 px-4 rounded-full text-[14px] whitespace-nowrap transition-all duration-300 ${
    active ? "bg-ink text-white" : "text-ink/80 hover:text-ink hover:bg-black/[0.05]"
  }`;

export const AnnouncementBar = () => {
  const msgs = ["Hecho a mano en nuestro taller de Lima", "Envíos a todo el Perú por courier y Shalom", "Almohadas con su nombre bordado"];
  return (
    <div className="relative z-50 h-9 bg-ink text-white text-[12px] sm:text-[13px] overflow-hidden">
      <div className="max-w-[1600px] mx-auto h-full px-4 sm:px-6 flex items-center justify-center lg:justify-between gap-4">
        <div className="hidden lg:flex items-center gap-4 text-white/70">
          <a href={STORE.instagram} target="_blank" rel="noopener" aria-label="Instagram" className="hover:text-white"><InstagramIcon size={15} /></a>
          <a href={STORE.tiktok} target="_blank" rel="noopener" aria-label="TikTok" className="hover:text-white"><TikTokIcon size={14} /></a>
        </div>
        {/* mensajes rotando */}
        <div className="relative h-full flex-1 max-w-[520px] text-center overflow-hidden">
          {msgs.map((m, i) => (
            <p
              key={m}
              className="ticker-item absolute inset-0 flex items-center justify-center truncate translate-y-full animate-[ticker_12s_infinite]"
              style={{ animationDelay: `${i * 4}s` }}
            >
              {m}
            </p>
          ))}
        </div>
        <a href={PEDIDO} target="_blank" rel="noopener" className="hidden lg:inline-flex items-center gap-1.5 font-medium text-white/90 hover:text-[#7ee2a8]">
          <WhatsAppIcon size={13} className="text-[#25D366]" /> {STORE.whatsappDisplay}
        </a>
      </div>
    </div>
  );
};

/* Menú desplegable de la tienda con fotos de cada categoría */
const MegaMenu = ({ onClose }: { onClose: () => void }) => (
  <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[min(1100px,calc(100vw-3rem))] animate-fade-in">
    <div className="rounded-3xl bg-white shadow-[0_30px_80px_-30px_rgba(53,51,49,0.45)] ring-1 ring-black/[0.06] p-4 grid grid-cols-[1fr_260px] gap-4">
      <ul className="grid grid-cols-4 gap-3">
        {CATEGORIES.map((c) => (
          <li key={c.slug}>
            <Link to={`/categoria/${c.slug}`} onClick={onClose} className="group block rounded-2xl p-2 hover:bg-[#fbf7f2]">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-card">
                <img src={c.image} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
              <p className="mt-2 text-[14px] font-medium leading-[1.3] group-hover:text-cocoa">{c.nav}</p>
              <p className="text-[12px] text-ink-soft">{productsIn(c.slug).length} productos</p>
            </Link>
          </li>
        ))}
      </ul>
      <div className="rounded-2xl bg-ink text-white p-6 flex flex-col justify-between relative overflow-hidden">
        <span aria-hidden className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-[#e3a6b0] opacity-30 blur-2xl" />
        <div className="relative">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#f5dde2]">A tu medida</p>
          <p className="mt-3 font-serif text-[26px] leading-[1.1]">¿No sabes qué medida pedir?</p>
          <p className="mt-2 text-[13px] leading-[1.5] text-white/70">Te ayudamos a medir la cuna o cama de tu bebé en 4 pasos.</p>
        </div>
        <div className="relative mt-6 flex flex-col gap-2">
          <Link to="/guia-de-medidas" onClick={onClose} className="inline-flex items-center justify-between h-11 px-4 rounded-full bg-white text-ink text-[13px] font-medium hover:bg-[#f5dde2]">
            Guía de medidas <ArrowRight size={15} />
          </Link>
          <Link to="/colores" onClick={onClose} className="inline-flex items-center justify-between h-11 px-4 rounded-full ring-1 ring-white/30 text-[13px] hover:bg-white/10">
            Colores y estampados <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  </div>
);

export const Header = () => {
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const closeT = useRef<number>();
  const enTienda = pathname.startsWith("/categoria/");

  useEffect(() => {
    setOpen(false);
    setMega(false);
  }, [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    lockScroll(open);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setMega(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const abrirMega = () => {
    window.clearTimeout(closeT.current);
    setMega(true);
  };
  const cerrarMega = () => {
    closeT.current = window.setTimeout(() => setMega(false), 150);
  };

  return (
    <>
      <header className={`sticky top-0 ${open ? "z-50" : "z-40"} transition-[padding] duration-500 ${scrolled ? "lg:pt-3 lg:px-6" : "lg:pt-0 lg:px-0"}`}>
        <div
          className={`relative mx-auto transition-all duration-500 ${
            scrolled
              ? "lg:max-w-[1240px] lg:rounded-full bg-white/80 backdrop-blur-xl shadow-[0_10px_40px_-18px_rgba(53,51,49,0.45)] ring-1 ring-black/[0.06]"
              : "max-w-full bg-white border-b border-black/[0.06]"
          }`}
        >
          <div className={`relative flex items-center justify-between gap-4 px-3 sm:px-5 lg:px-6 transition-all duration-500 ${scrolled ? "h-16" : "h-16 lg:h-[76px]"}`}>
            {/* móvil: botón de menú */}
            <button
              className="lg:hidden w-11 h-11 rounded-full flex items-center justify-center hover:bg-black/[0.05] active:scale-95"
              onClick={() => setOpen(true)}
              aria-label="Abrir menú"
              aria-expanded={open}
              aria-controls="menu-movil"
            >
              <Menu size={22} strokeWidth={1.5} />
            </button>

            <Link to="/" aria-label="Lilo Baby, inicio" className="absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0 shrink-0 hover:opacity-80">
              <img src="/logo-lilo.png" alt="Lilo Baby & Kids" width={74} height={48} className={`w-auto transition-all duration-500 ${scrolled ? "h-10" : "h-11 lg:h-12"}`} />
            </Link>

            <nav aria-label="Principal" className="hidden lg:flex items-center gap-1">
              <NavLink to="/" end className={({ isActive }) => linkPill(isActive)}>Inicio</NavLink>
              <div onMouseEnter={abrirMega} onMouseLeave={cerrarMega}>
                <button
                  className={linkPill(enTienda || mega)}
                  aria-expanded={mega}
                  aria-haspopup="true"
                  onClick={() => setMega((m) => !m)}
                >
                  Tienda <ChevronDown size={15} className={`transition-transform duration-300 ${mega ? "rotate-180" : ""}`} />
                </button>
                {mega && <MegaMenu onClose={() => setMega(false)} />}
              </div>
              <NavLink to="/categoria/almohadas-personalizadas" className={({ isActive }) => linkPill(isActive)}>Almohadas con nombre</NavLink>
              <NavLink to="/categoria/conjuntos" className={({ isActive }) => linkPill(isActive)}>Conjuntos</NavLink>
              <NavLink to="/colores" className={({ isActive }) => linkPill(isActive)}>Colores</NavLink>
              <NavLink to="/guia-de-medidas" className={({ isActive }) => linkPill(isActive)}>Guía de medidas</NavLink>
            </nav>

            <div className="flex items-center gap-1">
              <a href={STORE.instagram} target="_blank" rel="noopener" aria-label="Instagram" className="hidden xl:flex w-10 h-10 rounded-full items-center justify-center text-ink/70 hover:text-ink hover:bg-black/[0.05]">
                <InstagramIcon size={18} />
              </a>
              <a href={STORE.tiktok} target="_blank" rel="noopener" aria-label="TikTok" className="hidden xl:flex w-10 h-10 rounded-full items-center justify-center text-ink/70 hover:text-ink hover:bg-black/[0.05]">
                <TikTokIcon size={16} />
              </a>
              <a
                href={PEDIDO}
                target="_blank"
                rel="noopener"
                aria-label="Pedir ahora por WhatsApp"
                className="group inline-flex items-center justify-center gap-2 h-11 w-11 lg:w-auto lg:px-5 lg:ml-2 rounded-full lg:bg-wa lg:text-white text-[#25D366] text-[14px] font-medium lg:shadow-[0_8px_20px_-10px_rgba(21,128,61,0.8)] hover:lg:bg-wa-dark hover:-translate-y-0.5"
              >
                <WhatsAppIcon size={20} className="lg:w-[17px] lg:h-[17px]" />
                <span className="hidden lg:inline">Pedir ahora</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Cajón lateral del menú móvil */}
      {open && (
        <div className="lg:hidden fixed inset-0 z-[60]" id="menu-movil" role="dialog" aria-modal="true" aria-label="Menú">
          <button aria-label="Cerrar menú" className="absolute inset-0 bg-ink/40 backdrop-blur-sm animate-fade-in" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-[min(88vw,400px)] bg-white shadow-2xl flex flex-col animate-[drawer_.35s_cubic-bezier(.2,.8,.2,1)_both]">
            <div className="h-16 flex items-center justify-between px-4 border-b border-black/[0.06]">
              <img src="/logo-lilo.png" alt="Lilo Baby & Kids" width={62} height={40} className="h-10 w-auto" />
              <button onClick={() => setOpen(false)} aria-label="Cerrar menú" className="w-11 h-11 rounded-full flex items-center justify-center bg-black/[0.04] hover:bg-black/[0.08]">
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>
            <nav aria-label="Menú móvil" data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain px-4 py-5">
              <p className="px-1 text-[11px] font-medium uppercase tracking-[0.2em] text-ink-soft">Tienda</p>
              <ul className="mt-3 grid grid-cols-2 gap-2">
                {CATEGORIES.map((c) => (
                  <li key={c.slug}>
                    <NavLink
                      to={`/categoria/${c.slug}`}
                      className={({ isActive }) => `group block rounded-2xl p-1.5 ring-1 transition-all ${isActive ? "ring-ink bg-[#fbf7f2]" : "ring-black/[0.06] hover:bg-[#fbf7f2]"}`}
                    >
                      <div className="aspect-[4/3] rounded-xl overflow-hidden bg-card">
                        <img src={c.image} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      </div>
                      <p className="mt-1.5 px-1 pb-0.5 text-[13px] font-medium leading-[1.3]">{c.nav}</p>
                    </NavLink>
                  </li>
                ))}
              </ul>
              <p className="mt-7 px-1 text-[11px] font-medium uppercase tracking-[0.2em] text-ink-soft">Ayuda</p>
              <ul className="mt-2">
                {[
                  ["Inicio", "/"],
                  ["Colores y estampados", "/colores"],
                  ["Guía de medidas", "/guia-de-medidas"],
                ].map(([l, to]) => (
                  <li key={to}>
                    <NavLink to={to} end className={({ isActive }) => `flex items-center justify-between px-1 py-3 border-b border-black/5 font-serif text-[22px] ${isActive ? "text-cocoa" : "hover:text-cocoa"}`}>
                      {l} <ArrowRight size={16} className="text-ink-soft" />
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="p-4 border-t border-black/[0.06] pb-[max(1rem,env(safe-area-inset-bottom))]">
              <a href={PEDIDO} target="_blank" rel="noopener" className="flex items-center justify-center gap-2 h-12 rounded-full bg-wa text-white text-[15px] font-medium hover:bg-wa-dark">
                <WhatsAppIcon size={18} /> Pedir por WhatsApp
              </a>
              <div className="mt-3 flex justify-center gap-2">
                <a href={STORE.instagram} target="_blank" rel="noopener" aria-label="Instagram" className="w-11 h-11 rounded-full flex items-center justify-center bg-black/[0.04] hover:bg-black/[0.08]"><InstagramIcon size={18} /></a>
                <a href={STORE.tiktok} target="_blank" rel="noopener" aria-label="TikTok" className="w-11 h-11 rounded-full flex items-center justify-center bg-black/[0.04] hover:bg-black/[0.08]"><TikTokIcon size={16} /></a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
