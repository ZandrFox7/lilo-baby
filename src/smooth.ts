import Lenis from "lenis";
import "lenis/dist/lenis.css";

/** Desplazamiento suave con la rueda del mouse (en celulares se mantiene el scroll nativo) */
let lenis: Lenis | null = null;

export const initSmoothScroll = () => {
  if (lenis || typeof window === "undefined") return lenis;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
  lenis = new Lenis({
    autoRaf: true,
    lerp: 0.09,
    wheelMultiplier: 1,
    smoothWheel: true,
    syncTouch: false,
    anchors: { offset: -96 },
    allowNestedScroll: true,
  });
  return lenis;
};

export const getLenis = () => lenis;

export const scrollToTop = (smooth = false) => {
  if (lenis) lenis.scrollTo(0, { immediate: !smooth, force: true });
  else window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "instant" });
};

export const lockScroll = (locked: boolean) => {
  if (lenis) (locked ? lenis.stop() : lenis.start());
  document.documentElement.style.overflow = locked ? "hidden" : "";
};
