import { Routes, Route, useLocation } from "react-router-dom";

import Navbarup from "./components/navbarup";
import HomeContent from "./components/homepage";
import CardProductsContent from "./components/CardProducts";
import Footer from "./components/footer";

import CardProductsPage from "./Pages/CardProducts";
import AboutmePage from "./Pages/Aboutme";
import ProductDetail from "./Pages/ProductDetail";

const App = () => {
  const location = useLocation();

  return (
    <>
      <Navbarup />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <HomeContent />
              <CardProductsContent />
            </>
          }
        />
        <Route path="/cardproducts" element={<CardProductsPage />} />
        <Route path="/about-me" element={<AboutmePage />} />
        <Route path="/product/:id" element={<ProductDetail />} />
      </Routes>

      {location.pathname !== "/about-me" && <Footer />}
    </>
  );
};

export default App;
