import { Link, useParams } from "react-router-dom";
import FavoriteButton from "../components/FavoriteButton";
import type { Product, RequestStatus } from "../types";
import RequestState from "../components/RequestState";

interface ProductPageProps {
  products: Product[];
  status: RequestStatus;
  favoriteIds: number[];
  onToggleFavorite: (id: number) => void;
}

export default function ProductPage({
  products,
  status,
  favoriteIds,
  onToggleFavorite,
}: ProductPageProps) {
  const { id } = useParams();

  const product = products.find((product) => String(product.id) === id);

  return (
    <>
      <Link to="/" className="mb-6 inline-block text-blue-600 underline">
        ← Вернуться в каталог
      </Link>

      <RequestState status={status} />

      {status === "ready" &&
        (product ? (
          <article className="rounded-lg border border-slate-200 p-6">
            <h1 className="text-2xl font-bold">{product.title}</h1>

            <p className="mt-4 text-slate-500">{product.category}</p>

            <p className="mt-4 text-2xl font-bold">{product.price}</p>

            <div className="mt-6">
              <FavoriteButton
                isFavorite={favoriteIds.includes(product.id)}
                onToggle={() => onToggleFavorite(product.id)}
              />
            </div>
          </article>
        ) : (
          <h1 className="text-2xl font-bold">Товар не найден</h1>
        ))}
    </>
  );
}
