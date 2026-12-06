import { Link } from "react-router-dom";
import { btnDark, btnLight, useTitle } from "@/components/ui";

const NotFound = () => {
  useTitle("Página no encontrada");
  return (
    <div className="px-5 py-28 md:py-36 text-center">
      <p className="font-serif text-[96px] leading-none text-cocoa/20">404</p>
      <h1 className="mt-2 font-serif font-light text-[40px] md:text-[48px] leading-[1.05]">Esta página no existe.</h1>
      <p className="mt-4 text-ink-soft">Puede que el producto haya cambiado de nombre.</p>
      <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
        <Link to="/" className={btnDark}>Volver a la tienda</Link>
        <Link to="/categoria/protectores-de-cuna" className={btnLight}>Ver protectores de cuna</Link>
      </div>
    </div>
  );
};

export default NotFound;
