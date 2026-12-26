import { useEffect, useState } from "react";
import TypeBadge from "./TypeBadge.jsx";
import { getTypeMatchups } from "./typeEffectiveness.js";

function MatchupGroup({ title, matchups }) {
  return (
    <div className="space-y-2">
      <h3 className="font-semibold">{title}</h3>

      {matchups.length === 0 ? (
        <p className="text-slate-600">None</p>
      ) : (
        <ul className="flex flex-wrap gap-3">
          {matchups.map((matchup) => (
            <li key={matchup.type} className="flex items-center gap-1">
              <TypeBadge type={matchup.type} />
              <span className="text-sm font-semibold">×{matchup.multiplier}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function TypeMatchups({ types }) {
  const [matchups, setMatchups] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function loadMatchups() {
      try {
        const result = await getTypeMatchups(types);

        if (!ignore) {
          setMatchups(result);
        }
      } catch {
        if (!ignore) {
          setError("Could not load type matchups.");
        }
      }
    }

    loadMatchups();

    return () => {
      ignore = true;
    };
  }, [types]);

  if (error) {
    return (
      <p role="alert" className="font-semibold text-red-700">
        {error}
      </p>
    );
  }

  if (!matchups) {
    return (
      <p role="status" className="text-slate-600">
        Loading type matchups…
      </p>
    );
  }

  const weaknesses = matchups.filter((item) => item.multiplier > 1);
  const resistances = matchups.filter((item) => item.multiplier > 0 && item.multiplier < 1);
  const immunities = matchups.filter((item) => item.multiplier === 0);

  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold">Type matchups</h2>

      <MatchupGroup title="Weak to" matchups={weaknesses} />
      <MatchupGroup title="Resists" matchups={resistances} />
      <MatchupGroup title="Immune to" matchups={immunities} />
    </section>
  );
}