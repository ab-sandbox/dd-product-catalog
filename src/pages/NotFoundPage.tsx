import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <>
      <h1 className="text-2xl font-bold">Маршрут не найден</h1>

      <Link to="/" className="mt-4 inline-block text-blue-600 underline">
        Вернуться в каталог
      </Link>
    </>
  );
}
