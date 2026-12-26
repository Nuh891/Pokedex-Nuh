import { Link, useOutletContext } from "react-router";
import PageShell from "./PageShell.jsx";
// import { buttonLink, textLink } from "./linkStyles.js";
import PokedexStatus from "./PokedexStatus.jsx";
import { textLink } from "./linkStyles.js";

export default function Roster() {
  const { pokedex } = useOutletContext();
  const { pokemonList, status, retry } = pokedex;

  return (
    <PageShell>
      <h1 className="text-4xl font-bold">
        Pokémon roster
      </h1>

      {/* {status === "loading" && (
        <p role="status" className="text-slate-600">
          Loading Pokémon…
        </p>
      )}

      {status === "error" && (
        <div className="space-y-3">
          <p role="alert" className="font-semibold text-red-700">
            Could not load the Pokémon list.
          </p>

          <button type="button" onClick={retry} className={buttonLink}>
            Try again
          </button>
        </div>
      )} */}

      {/* call the pokedexStatus */}
            <PokedexStatus status={status} retry={retry} />

      {status === "ready" && (
        <p role="status" className="font-semibold">
          {pokemonList.length} Pokémon
        </p>
      )}

      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {pokemonList.map((pokemon) => (
          <li key={pokemon.id}>
            <Link
              to={`/pokemon/${pokemon.id}`}
              className="block rounded-xl border border-slate-300 bg-white p-4 font-semibold hover:border-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              <span className="block text-sm font-normal text-slate-600">
                No. {pokemon.id}
              </span>
              {pokemon.name}
              <span className="block text-sm font-normal text-slate-600">
                {pokemon.types.join(" / ")}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <Link to="/" className={textLink}>
        Back to home
      </Link>
    </PageShell>
  );
}