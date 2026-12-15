import { Link } from "react-router-dom";
import type { Product } from "../types";
import FavoriteButton from "./FavoriteButton";

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
}

export default function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
}: ProductCardProps) {
  return (
    <article className="flex flex-col rounded-lg border border-slate-200 p-4">
      <h2 className="text-lg font-semibold">
        <Link
          to={`/products/${product.id}`}
          className="hover:text-blue-600 hover:underline"
        >
          {product.title}
        </Link>
      </h2>

      <p className="mt-2 text-sm text-slate-500">{product.category}</p>

      <p className="mt-3 text-xl font-bold">{product.price}</p>

      <div className="mt-auto pt-4">
        <FavoriteButton
          isFavorite={isFavorite}
          onToggle={() => onToggleFavorite(product.id)}
        />
      </div>
    </article>
  );
}
