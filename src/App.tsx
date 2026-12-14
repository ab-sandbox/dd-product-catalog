import { useEffect, useState } from "react";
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
    <main className="mx-auto max-w-4xl p-6">
      <h1 className="text-2xl font-bold">Каталог товаров</h1>

      {status === "loading" && <p className="mt-4">Загрузка товаров...</p>}

      {status === "error" && (
        <p className="mt-4 text-red-600">Не удалось загрузить товары</p>
      )}

      {status === "ready" && (
        <div className="mt-4">
          <p>Загружено товаров: {products.length}</p>

          <ul className="mt-4 space-y-2">
            {products.map((product) => (
              <li key={product.id}>
                {product.title} — {product.price}
              </li>
            ))}
          </ul>
        </div>
      )}
    </main>
  );
}
