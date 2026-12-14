import type { RequestStatus } from "../types";

interface RequestStateProps {
  status: RequestStatus;
}

export default function RequestState({ status }: RequestStateProps) {
  if (status === "loading") {
    return <p>Загрузка товаров...</p>;
  }

  if (status === "error") {
    return <p className="text-red-600">Не удалось загрузить товары</p>;
  }

  return null;
}
