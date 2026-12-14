import { useEffect, useState } from "react";
import ProductList from "./components/ProductList";
import RequestState from "./components/RequestState";
import SearchForm from "./components/SearchForm";
import type { Product, ProductsResponse, RequestStatus } from "./types";

const PRODUCTS_URL = "https://dummyjson.com/products?limit=30";

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [status, setStatus] = useState<RequestStatus>("loading");
  const [query, setQuery] = useState("");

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

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <main className="mx-auto max-w-6xl p-4 sm:p-6">
      <h1 className="text-2xl font-bold">Каталог товаров</h1>

      <div className="mt-6">
        <SearchForm onSearch={setQuery} />
      </div>

      <div className="mt-6">
        <RequestState status={status} />

        {status === "ready" && <ProductList products={filteredProducts} />}
      </div>
    </main>
  );
}
