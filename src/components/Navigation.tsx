import { NavLink } from "react-router-dom";

export default function Navigation() {
  return (
    <nav className="mb-6 flex flex-wrap gap-4 border-b border-slate-200 pb-4">
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          isActive
            ? "font-semibold text-slate-900 underline"
            : "text-slate-500 hover:text-slate-900"
        }
      >
        Каталог
      </NavLink>

      <NavLink
        to="/favorites"
        className={({ isActive }) =>
          isActive
            ? "font-semibold text-slate-900 underline"
            : "text-slate-500 hover:text-slate-900"
        }
      >
        Избранное
      </NavLink>
    </nav>
  );
}
