import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { initSmoothScroll } from "./smooth";
import "./index.css";

initSmoothScroll();

/* El HTML de cada página ya viene prerenderizado (para Google y redes sociales): React lo «hidrata»,
   es decir, reutiliza ese HTML en vez de volver a dibujarlo, así la página aparece antes */
const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </BrowserRouter>
  </StrictMode>
);
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);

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
