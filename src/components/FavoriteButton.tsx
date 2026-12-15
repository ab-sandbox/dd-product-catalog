interface FavoriteButtonProps {
  isFavorite: boolean;
  onToggle: () => void;
}

export default function FavoriteButton({
  isFavorite,
  onToggle,
}: FavoriteButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={isFavorite}
      onClick={onToggle}
      className={
        isFavorite
          ? "rounded-lg border border-red-300 bg-red-50 px-4 py-2 text-sm text-red-700 hover:bg-red-100"
          : "rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
      }
    >
      {isFavorite ? "Удалить из избранного" : "В избранное"}
    </button>
  );
}
