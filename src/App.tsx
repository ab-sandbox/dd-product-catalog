import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import Navigation from "./components/Navigation";
import CatalogPage from "./pages/CatalogPage";
import FavoritesPage from "./pages/FavoritesPage";
import NotFoundPage from "./pages/NotFoundPage";
import ProductPage from "./pages/ProductPage";
import type { Product, ProductsResponse, RequestStatus } from "./types";

const PRODUCTS_URL = "https://dummyjson.com/products?limit=30";

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [status, setStatus] = useState<RequestStatus>("loading");

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch(PRODUCTS_URL);

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const data: ProductsResponse = await response.json();

        setProducts(data.products);
        setStatus("ready");
      } catch {
        setStatus("error");
      }
    }

    void loadProducts();
  }, []);

  return (
    <main className="mx-auto max-w-6xl p-4 sm:p-6">
      <Navigation />

      <Routes>
        <Route
          path="/"
          element={<CatalogPage products={products} status={status} />}
        />

        <Route path="/favorites" element={<FavoritesPage />} />

        <Route
          path="/products/:id"
          element={<ProductPage products={products} status={status} />}
        />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </main>
  );
}
