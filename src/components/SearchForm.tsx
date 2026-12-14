import { useState } from "react";
import type { FormEvent } from "react";

interface SearchFormProps {
  onSearch: (query: string) => void;
}

export default function SearchForm({ onSearch }: SearchFormProps) {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const query = input.trim();

    if (query.length === 0) {
      setError("Введите название товара");
      return;
    }

    if (query.length === 1) {
      setError("Введите минимум 2 символа");
      return;
    }

    setError("");
    onSearch(query);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Название товара"
          aria-label="Название товара"
          aria-invalid={Boolean(error)}
          className="min-w-0 flex-1 rounded-lg border border-slate-300 px-4 py-2"
        />

        <button
          type="submit"
          className="rounded-lg bg-slate-900 px-6 py-2 font-medium text-white hover:bg-slate-700"
        >
          Найти
        </button>
      </div>

      {error && (
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
