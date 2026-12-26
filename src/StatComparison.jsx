import { useEffect, useState } from "react";
import { getPokemon } from "./pokeApi.js";
import { buttonLink } from "./linkStyles.js";

function StatCell({ value, isHigher }) {
  return (
    <td className={`p-2 text-center ${isHigher ? "bg-emerald-100 font-bold text-emerald-900" : ""}`}>
      {value}
      {isHigher && <span className="block text-xs">Higher</span>}
    </td>
  );
}

export default function StatComparison({ first, second }) {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(1);

  useEffect(() => {
    let ignore = false;

    async function loadStats() {
      try {
        const [firstFacts, secondFacts] = await Promise.all([
          getPokemon(first.id),
          getPokemon(second.id),
        ]);

        const rows = firstFacts.stats.map((stat, index) => ({
          name: stat.name,
          firstValue: stat.value,
          secondValue: secondFacts.stats[index].value,
        }));

        if (!ignore) {
          setStats(rows);
        }
      } catch {
        if (!ignore) {
          setError("Could not load the stats.");
        }
      }
    }

    loadStats();

    return () => {
      ignore = true;
    };
  }, [first.id, second.id, attempt]);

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

  if (!stats) {
    return (
      <p role="status" className="text-slate-600">
        Loading stats…
      </p>
    );
  }

  const firstWins = stats.filter((stat) => stat.firstValue > stat.secondValue).length;
  const secondWins = stats.filter((stat) => stat.secondValue > stat.firstValue).length;
  const ties = stats.length - firstWins - secondWins;

  return (
    <section className="space-y-4 rounded-xl border border-slate-300 bg-white p-4">
      <h2 className="text-2xl font-bold">Base stats</h2>

      <table className="w-full table-fixed">
        <thead>
          <tr className="border-b border-slate-400">
            <th scope="col" className="p-2 text-left">Stat</th>
            <th scope="col" className="break-words p-2">{first.name}</th>
            <th scope="col" className="break-words p-2">{second.name}</th>
          </tr>
        </thead>

        <tbody>
          {stats.map((stat) => (
            <tr key={stat.name} className="border-b border-slate-200">
              <th scope="row" className="p-2 text-left font-normal">
                {stat.name}
                {stat.firstValue === stat.secondValue && (
                  <span className="block text-xs font-semibold text-slate-600">Tie</span>
                )}
              </th>

              <StatCell value={stat.firstValue} isHigher={stat.firstValue > stat.secondValue} />
              <StatCell value={stat.secondValue} isHigher={stat.secondValue > stat.firstValue} />
            </tr>
          ))}
        </tbody>
      </table>

      <p className="font-semibold">
        Higher stats: {first.name} {firstWins}, {second.name} {secondWins}. Ties: {ties}.
      </p>
    </section>
  );
}