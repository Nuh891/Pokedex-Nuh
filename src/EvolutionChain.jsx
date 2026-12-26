import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getEvolutionStages } from "./pokeApi.js";
import PokemonImage from "./PokemonImage.jsx";
import { buttonLink } from "./linkStyles.js";

export default function EvolutionChain({ pokemonId, pokemonList }) {
  const [stages, setStages] = useState(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(1);

  useEffect(() => {
    let ignore = false;

    async function loadStages() {
      try {
        const result = await getEvolutionStages(pokemonId);

        if (!ignore) {
          setStages(result);
        }
      } catch {
        if (!ignore) {
          setError("Could not load the evolution chain.");
        }
      }
    }

    loadStages();

    return () => {
      ignore = true;
    };
  }, [pokemonId, attempt]);

  function retry() {
    setError("");
    setAttempt((previous) => previous + 1);
  }

  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold">Evolution chain</h2>

      {error && (
        <div className="space-y-3">
          <p role="alert" className="font-semibold text-red-700">
            {error}
          </p>

          <button type="button" onClick={retry} className={buttonLink}>
            Try again
          </button>
        </div>
      )}

      {!error && !stages && (
        <p role="status" className="text-slate-600">
          Loading evolution chain…
        </p>
      )}

      {stages?.length === 1 && (
        <p className="text-slate-600">
          No other evolutions in Gen 1 or Gen 2.
        </p>
      )}

      {stages?.length > 1 && (
        <ol className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          {stages.map((stage, index) => (
            <li
              key={stage[0]}
              className="flex flex-col items-center gap-3 sm:flex-row"
            >
              {index > 0 && (
                <span aria-hidden="true" className="rotate-90 text-2xl sm:rotate-0">
                  →
                </span>
              )}

              <ul className="flex flex-wrap justify-center gap-3">
                {stage.map((id) => {
                  const pokemon = pokemonList.find((item) => item.id === id);
                  const isCurrent = id === pokemonId;

                  return (
                    <li key={id}>
                      <Link
                        to={`/pokemon/${id}`}
                        aria-current={isCurrent ? "page" : undefined}
                        className={`block rounded-xl border-2 p-3 text-center font-semibold hover:border-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${isCurrent ? "border-emerald-700 bg-emerald-50" : "border-slate-300 bg-white"}`}
                      >
                        <PokemonImage pokemon={pokemon} alt="" className="mx-auto h-24 w-24" />
                        {pokemon.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}