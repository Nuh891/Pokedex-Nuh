import usePokemonData from "./usePokemonData.js";

export default function StatTotal({ id }) {
  const { data, error } = usePokemonData(id);

  return (
    <p className="text-sm text-muted">
      Base stat total:{" "}
      <span className="font-semibold text-main">
        {data?.statTotal ?? (error ? "unavailable" : "…")}
      </span>
    </p>
  );
}
