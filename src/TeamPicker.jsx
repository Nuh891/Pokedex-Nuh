import { useState } from "react";
import { filterRoster } from "./filterRoster.mjs";
import PokemonImage from "./PokemonImage.jsx";
import TypeBadge from "./TypeBadge.jsx";

const RESULT_LIMIT = 8;

export default function TeamPicker({ pokemonList, team }) {
  const [query, setQuery] = useState("");

  const matches = filterRoster(pokemonList, query, "All");
  const visibleMatches = matches.slice(0, RESULT_LIMIT);

  return (
    <section className="space-y-4 rounded-xl border border-line p-4">
      <h2 className="text-2xl font-bold">Add Pokémon</h2>

      <div>
        <label htmlFor="team-picker" className="block font-semibold">
          Search by name or number
        </label>

        <input
          id="team-picker"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="mt-1 w-full scroll-mt-24 rounded-lg border border-strong bg-surface px-3 py-2"
        />
      </div>

      {team.isFull && (
        <p className="font-semibold">
          Your team is full. Remove a member before adding another Pokémon.
        </p>
      )}

      <p role="status" className="text-sm text-muted">
        Showing {visibleMatches.length} of {matches.length} Pokémon
      </p>

      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {visibleMatches.map((pokemon) => {
          const isMember = team.memberIds.includes(pokemon.id);

          return (
            <li key={pokemon.id} className="flex items-center gap-3 rounded-lg border border-line p-3">
              <PokemonImage pokemon={pokemon} alt="" className="h-16 w-16 shrink-0" />

              <div className="min-w-0 grow">
                <p className="font-semibold">{pokemon.name}</p>
                <p className="text-sm text-muted">No. {pokemon.id}</p>

                <div className="mt-1 flex flex-wrap gap-1">
                  {pokemon.types.map((type) => (
                    <TypeBadge key={type} type={type} />
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => team.toggleMember(pokemon.id)}
                disabled={isMember || team.isFull}
                aria-label={isMember ? `${pokemon.name} is on your team` : `Add ${pokemon.name} to team`}
                className="rounded-lg bg-emerald-700 px-3 py-2 text-sm font-semibold text-white enabled:hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600"
              >
                {isMember ? "✓ Added" : "Add"}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
