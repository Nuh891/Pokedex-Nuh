import { NavLink } from "react-router";

function linkStyle({ isActive }) {
  const base =
    "inline-flex min-h-11 items-center rounded-lg px-3 py-2 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

  return isActive
    ? `${base} bg-gold text-slate-900`
    : `${base} text-white hover:bg-white/20`;
}

export default function NavBar({ teamCount, theme, onToggleTheme }) {
  return (
    <header className="border-b-4 border-gold bg-screen">
      <nav
        aria-label="Site"
        className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 px-4 py-3"
      >
        <span className="mr-auto flex items-center gap-2 font-bold text-white">
          <span
            aria-hidden="true"
            className="h-6 w-6 rounded-full border-2 border-white bg-lens"
          />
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

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          className="rounded-lg border border-white px-3 py-2 font-semibold text-white hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          {theme === "dark" ? "☀ Light" : "☾ Dark"}
        </button>
      </nav>
    </header>
  );
}