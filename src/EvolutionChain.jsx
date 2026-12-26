import { useCallback } from "react";
import { Link } from "react-router";
import { useApp } from "./AppContext.js";
import { loadEvolutionStages } from "./pokemonData.js";
import PokemonImage from "./PokemonImage.jsx";
import RequestError from "./RequestError.jsx";
import useRequest from "./useRequest.js";

export default function EvolutionChain({ pokemonId }) {
  const { source } = useApp().pokedex;

  const request = useCallback(
    (signal) => loadEvolutionStages(pokemonId, source, signal),
    [pokemonId, source]
  );

  const { data: stages, error, retry } = useRequest(request);

  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold">Evolution chain</h2>

      {error && <RequestError message="Could not load the evolution chain." onRetry={retry} />}

      {!error && !stages && (
        <p role="status" className="text-muted">
          Loading evolution chain…
        </p>
      )}

      {stages?.length === 1 && (
        <p className="text-muted">
          This Pokémon does not evolve.
        </p>
      )}

      {stages?.length > 1 && (
        <ol className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          {stages.map((stage, index) => (
            <li
              key={stage[0].id}
              className="flex flex-col items-center gap-3 sm:flex-row"
            >
              {index > 0 && (
                <span aria-hidden="true" className="rotate-90 text-2xl sm:rotate-0">
                  →
                </span>
              )}

              <ul className="flex flex-wrap justify-center gap-3">
                {stage.map((pokemon) => {
                  const isCurrent = pokemon.id === pokemonId;

                  return (
                    <li key={pokemon.id}>
                      <Link
                        to={`/pokemon/${pokemon.id}`}
                        aria-current={isCurrent ? "page" : undefined}
                        className={`block w-36 rounded-xl border-2 p-3 text-center font-semibold hover:border-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${isCurrent ? "border-member bg-member" : "border-line bg-surface"}`}
                      >
                        <PokemonImage pokemon={pokemon} alt="" className="mx-auto h-24 w-24" />
                        {pokemon.name}

                        {isCurrent && (
                          <span className="block text-xs">Viewing now</span>
                        )}

                        {pokemon.requirement && (
                          <span className="mt-1 block text-xs font-normal text-muted">
                            {pokemon.requirement}
                          </span>
                        )}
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
