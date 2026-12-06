import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { AnnouncementBar, Header } from "@/components/Header";
import { Footer, WhatsAppFloat } from "@/components/Footer";
import { ScrollProgress, ScrollToTop } from "@/components/ui";
import Home from "@/pages/Home";
import Category from "@/pages/Category";
import Product from "@/pages/Product";
import Colors from "@/pages/Colors";
import Guide from "@/pages/Guide";
import NotFound from "@/pages/NotFound";

/* Cada página entra con un fundido suave */
const Main = ({ children }: { children: React.ReactNode }) => {
  const { pathname } = useLocation();
  return (
    <main key={pathname} className="animate-page-in">
      {children}
    </main>
  );
};

const App = () => (
  <BrowserRouter>
    <ScrollToTop />
    <AnnouncementBar />
    <Header />
    <ScrollProgress />
    <Main>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/categoria/:slug" element={<Category />} />
        <Route path="/producto/:slug" element={<Product />} />
        <Route path="/colores" element={<Colors />} />
        <Route path="/guia-de-medidas" element={<Guide />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Main>
    <Footer />
    <WhatsAppFloat />
  </BrowserRouter>
);

export default App;
