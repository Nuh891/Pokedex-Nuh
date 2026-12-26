import RequestError from "./RequestError.jsx";
import usePokemonData from "./usePokemonData.js";

export default function PokemonDetails({ id }) {
  const { data, error, retry } = usePokemonData(id);

  if (error) {
    return <RequestError message="Could not load Pokémon details." onRetry={retry} />;
  }

  if (!data) {
    return <p role="status" className="mt-3 text-muted">Loading Pokémon details…</p>;
  }

  return (
    <dl className="mt-3 grid grid-cols-2 gap-2 text-center">
      <div className="rounded-lg bg-tile p-2">
        <dt className="text-xs text-muted">Height</dt>
        <dd className="font-semibold">{data.height} m</dd>
      </div>

      <div className="rounded-lg bg-tile p-2">
        <dt className="text-xs text-muted">Weight</dt>
        <dd className="font-semibold">{data.weight} kg</dd>
      </div>
    </dl>
  );
}
