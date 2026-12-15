import type { Product } from "../types";
import ProductList from "../components/ProductList";

interface FavoritesPageProps {
  products: Product[];
  favoriteIds: number[];
  onToggleFavorite: (id: number) => void;
}

export default function FavoritesPage({
  products,
  favoriteIds,
  onToggleFavorite,
}: FavoritesPageProps) {
  const favorites = products.filter((product) =>
    favoriteIds.includes(product.id),
  );

  return (
    <>
      <h1 className="text-2xl font-bold">Избранное</h1>

      <div className="mt-6">
        {favorites.length === 0 ? (
          <p className="text-slate-500">В избранном пока ничего нет</p>
        ) : (
          <ProductList
            products={favorites}
            favoriteIds={favoriteIds}
            onToggleFavorite={onToggleFavorite}
          />
        )}
      </div>
    </>
  );
}
