import { useEffect, useState } from "react";
import { getPokemon } from "./pokeApi.js";
import StatBars from "./StatBars.jsx";
import { buttonLink } from "./linkStyles.js";

export default function PokemonFacts({ id }) {
  const [facts, setFacts] = useState(null);

  const [error, setError] = useState("");

  const [attempt, setAttempt] = useState(1);

  useEffect(() => {
    let ignore = false;

    async function loadFacts() {
      try {
        const data = await getPokemon(id);

        if (!ignore) {
          setFacts(data);
        }
      } catch {
        if (!ignore) {
          setError("Could not load Pokémon facts.");
        }
      }
    }

    loadFacts();

    return () => {
      ignore = true;
    };
  }, [id, attempt]);

  function retry() {
    setError("");
    setAttempt((previous) => previous + 1);
  }

  if (error) {
    return (
      <div className="space-y-3">
        <p role="alert" className="font-semibold text-red-700">
          {error}
        </p>

        <button type="button" onClick={retry} className={buttonLink}>
          Try again
        </button>
      </div>
    );
  }

  if (!facts) {
    return (
      <p role="status" className="text-slate-600">
        Loading Pokémon facts…
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <dl className="grid grid-cols-1 gap-2 text-center sm:grid-cols-3">
        <div className="rounded-lg bg-slate-100 p-3">
          <dt className="text-sm text-slate-600">Height</dt>
          <dd className="text-lg font-semibold">{facts.height} m</dd>
        </div>

        <div className="rounded-lg bg-slate-100 p-3">
          <dt className="text-sm text-slate-600">Weight</dt>
          <dd className="text-lg font-semibold">{facts.weight} kg</dd>
        </div>

        <div className="rounded-lg bg-slate-100 p-3">
          <dt className="text-sm text-slate-600">Base experience</dt>
          <dd className="text-lg font-semibold">{facts.baseExperience ?? "Unknown"}</dd>
        </div>
      </dl>

      <section className="space-y-2">
        <h2 className="text-2xl font-bold">Abilities</h2>

        <ul className="list-inside list-disc">
          {facts.abilities.map((ability) => (
            <li key={ability.name}>
              {ability.name}
              {ability.isHidden && " (hidden ability)"}
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-2xl font-bold">Base stats</h2>

        <StatBars stats={facts.stats} />
      </section>
    </div>
  );
}