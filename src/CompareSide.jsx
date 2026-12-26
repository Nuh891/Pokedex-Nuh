import PokemonImage from "./PokemonImage.jsx";
import RequestError from "./RequestError.jsx";
import TypeBadge from "./TypeBadge.jsx";
import TypeMatchups from "./TypeMatchups.jsx";

export default function CompareSide({ label, options, selectedId, otherId, onSelect, request }) {
  const selectId = `${label.toLowerCase().replace(" ", "-")}-select`;
  const { data: pokemon, error, retry } = request;

  return (
    <section
      aria-label={label}
      className="min-w-0 space-y-4 rounded-xl border border-line p-4"
    >
      <div>
        <label htmlFor={selectId} className="block font-semibold">
          {label}
        </label>

        <select
          id={selectId}
          value={selectedId ?? ""}
          onChange={(event) => onSelect(event.target.value)}
          className="mt-1 w-full rounded-lg border border-strong bg-surface px-3 py-2"
        >
          <option value="">Choose a Pokémon</option>

          {options.map((option) => (
            <option key={option.id} value={option.id} disabled={option.id === otherId}>
              {option.name}
            </option>
          ))}
        </select>
      </div>

      {error && <RequestError message="Could not load this Pokémon." onRetry={retry} />}

      {selectedId && !pokemon && !error && (
        <p role="status" className="text-muted">Loading Pokémon…</p>
      )}

      {pokemon && (
        <>
          <div className="space-y-2 text-center">
            <PokemonImage key={pokemon.id} pokemon={pokemon} className="mx-auto h-40 w-full" />

            <p className="text-sm text-muted">No. {pokemon.id}</p>
            <p className="text-lg font-bold">{pokemon.name}</p>

            <div className="flex flex-wrap justify-center gap-1">
              {pokemon.types.map((type) => (
                <TypeBadge key={type} type={type} />
              ))}
            </div>

            <p>Base stat total: <strong>{pokemon.statTotal}</strong></p>
          </div>

          <TypeMatchups types={pokemon.types} title={`${pokemon.name} matchups`} />
        </>
      )}
    </section>
  );
}
