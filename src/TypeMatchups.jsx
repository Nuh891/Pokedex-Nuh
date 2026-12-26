import TypeBadge from "./TypeBadge.jsx";
import { getTypeMatchups } from "./typeEffectiveness.js";

const multiplierText = {
  0: "0×",
  0.25: "¼×",
  0.5: "½×",
  2: "2×",
  4: "4×",
};

function MatchupGroup({ title, matchups }) {
  return (
    <div className="space-y-2">
      <h3 className="font-semibold">{title}</h3>

      {matchups.length === 0 ? (
        <p className="text-muted">None</p>
      ) : (
        <ul className="flex flex-wrap gap-3">
          {matchups.map((matchup) => (
            <li key={matchup.type} className="flex items-center gap-1">
              <TypeBadge type={matchup.type} />
              <span className="text-sm font-semibold">{multiplierText[matchup.multiplier]}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function TypeMatchups({ types, title = "Type matchups" }) {
  const matchups = getTypeMatchups(types);

  const weaknesses = matchups.filter((item) => item.multiplier > 1);
  const resistances = matchups.filter((item) => item.multiplier > 0 && item.multiplier < 1);
  const immunities = matchups.filter((item) => item.multiplier === 0);

  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold">{title}</h2>

      <MatchupGroup title="Weak to" matchups={weaknesses} />
      <MatchupGroup title="Resistant to" matchups={resistances} />
      <MatchupGroup title="Immune to" matchups={immunities} />
    </section>
  );
}
