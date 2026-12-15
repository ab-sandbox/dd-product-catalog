import { useState } from "react";
import type { Product, RequestStatus } from "../types";
import SearchForm from "../components/SearchForm";
import ProductList from "../components/ProductList";
import RequestState from "../components/RequestState";

interface CatalogPageProps {
  products: Product[];
  status: RequestStatus;
  favoriteIds: number[];
  onToggleFavorite: (id: number) => void;
}

export default function CatalogPage({
  products,
  status,
  favoriteIds,
  onToggleFavorite,
}: CatalogPageProps) {
  const [query, setQuery] = useState("");

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <>
      <h1 className="text-2xl font-bold">Каталог товаров</h1>

      <div className="mt-6">
        <SearchForm onSearch={setQuery} />
      </div>

      <div className="mt-6">
        <RequestState status={status} />

        {status === "ready" && (
          <ProductList
            products={filteredProducts}
            favoriteIds={favoriteIds}
            onToggleFavorite={onToggleFavorite}
          />
        )}
      </div>
    </>
  );
}
