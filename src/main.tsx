import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { initSmoothScroll } from "./smooth";
import "./index.css";

initSmoothScroll();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

/* Oculta el loader cuando la página ya cargó (como máximo 2,5 s, para no hacer esperar) */
const loader = document.getElementById("loader");
if (loader) {
  const inicio = performance.now();
  let hecho = false;
  const ocultar = () => {
    if (hecho) return;
    hecho = true;
    const espera = Math.max(0, 450 - (performance.now() - inicio));
    window.setTimeout(() => {
      loader.classList.add("oculto");
      window.setTimeout(() => loader.remove(), 700);
    }, espera);
  };
  if (document.readyState === "complete") ocultar();
  else window.addEventListener("load", ocultar, { once: true });
  window.setTimeout(ocultar, 2500);
}
