import { NavLink } from "react-router";

function linkStyle({ isActive }) {
  const base =
    "rounded-lg px-3 py-2 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700";

  return isActive
    ? `${base} bg-slate-900 text-white`
    : `${base} text-slate-900 hover:bg-yellow-200`;
}

export default function NavBar({ teamCount }) {
  return (
    <nav
      aria-label="Site"
      className="border-b border-yellow-300 bg-yellow-50"
    >
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 px-4 py-3">
        <span className="mr-auto font-bold">
          Pokédex
        </span>

        <NavLink to="/" end className={linkStyle}>
         Field Guide
        </NavLink>

        {/* <NavLink to="/pokemon" end className={linkStyle}>
          Pokémon list
        </NavLink> */}

        <NavLink to="/team" className={linkStyle}>
          Team ({teamCount})
        </NavLink>

        <NavLink to="/compare" className={linkStyle}>
          Compare
        </NavLink>

        <NavLink to="/quiz" className={linkStyle}>
          Quiz
        </NavLink>

        <NavLink to="/about" className={linkStyle}>
          About
        </NavLink>
      </div>
    </nav>
  );
}