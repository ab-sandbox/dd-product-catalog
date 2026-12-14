import type { Product } from "../types";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="rounded-lg border border-slate-200 p-4">
      <h2 className="text-lg font-semibold">{product.title}</h2>

      <p className="mt-2 text-sm text-slate-500">{product.category}</p>

      <p className="mt-3 text-xl font-bold">{product.price}</p>
    </article>
  );
}
