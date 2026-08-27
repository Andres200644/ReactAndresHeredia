import { Routes, Route } from "react-router-dom";

// Componentes
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Context
import { CartProvider } from "./context/CartContext";

// Páginas
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import Category from "./pages/Category";
import CartPage from "./pages/CartPage";
import Checkout from "./pages/Checkout";
import NotFound from "./pages/NotFound";

// Detalle del producto
import ItemDetailContainer from "./components/ItemDetailContainer";

// Estilos
import "./App.css";

function App() {
  return (
    <CartProvider>
      <div className="app">

        {/* =========================
            NAVBAR
        ========================= */}
        <Navbar />

        {/* =========================
            CONTENIDO PRINCIPAL
        ========================= */}
        <main className="main-content">

          <Routes>

            {/* =========================
                PÁGINA PRINCIPAL
            ========================= */}
            <Route
              path="/"
              element={<Home />}
            />

            {/* =========================
                CATÁLOGO
            ========================= */}
            <Route
              path="/catalogo"
              element={<Catalog />}
            />

            {/* =========================
                CATEGORÍAS
            ========================= */}
            <Route
              path="/categoria/:category"
              element={<Category />}
            />

            {/* =========================
                DETALLE DEL PRODUCTO
            ========================= */}
            <Route
              path="/producto/:id"
              element={<ItemDetailContainer />}
            />

            {/* =========================
                CARRITO
            ========================= */}
            <Route
              path="/carrito"
              element={<CartPage />}
            />

            {/* =========================
                CHECKOUT
            ========================= */}
            <Route
              path="/checkout"
              element={<Checkout />}
            />

            {/* =========================
                PÁGINA NO ENCONTRADA
            ========================= */}
            <Route
              path="*"
              element={<NotFound />}
            />

          </Routes>

        </main>

        {/* =========================
            FOOTER
        ========================= */}
        <Footer />

      </div>
    </CartProvider>
  );
}

export default App;