import { useCallback } from "react";
import { useApp } from "./AppContext.js";
import FactList from "./FactList.jsx";
import { loadPokemon } from "./pokemonData.js";
import RequestError from "./RequestError.jsx";
import StatBars from "./StatBars.jsx";
import TypeBadge from "./TypeBadge.jsx";
import { getTeamAnalysis } from "./typeEffectiveness.js";
import { TEAM_LIMIT } from "./useTeam.js";
import useRequest from "./useRequest.js";

function getAverage(numbers) {
  const total = numbers.reduce((sum, number) => sum + number, 0);
  return Math.round(total / numbers.length);
}

function getAverageStats(members) {
  return members[0].stats.map((stat, index) => ({
    name: stat.name,
    value: getAverage(members.map((pokemon) => pokemon.stats[index].value)),
  }));
}

function TypeGroup({ title, explanation, results, getNote }) {
  return (
    <div className="space-y-2">
      <h3 className="font-semibold">{title} ({results.length})</h3>
      <p className="text-sm text-muted">{explanation}</p>

      {results.length === 0 ? (
        <p>None</p>
      ) : (
        <ul className="flex flex-wrap gap-2">
          {results.map((result) => (
            <li key={result.type} className="flex items-center gap-1">
              <TypeBadge type={result.type} />
              {getNote && <span className="text-sm">{getNote(result)}</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function TeamAnalysis({ memberIds }) {
  const { source } = useApp().pokedex;

  const request = useCallback(
    (signal) => Promise.all(memberIds.map((id) => loadPokemon(id, source, signal))),
    [memberIds, source]
  );

  const { data: members, error, retry } = useRequest(request);

  if (error) {
    return <RequestError message="Could not analyse your team." onRetry={retry} />;
  }

  if (!members) {
    return (
      <p role="status" className="text-muted">
        Analysing your team…
      </p>
    );
  }

  const results = getTeamAnalysis(members);
  const sharedWeaknesses = results.filter((item) => item.weakCount >= 2);
  const resists = results.filter((item) => item.resistCount > item.weakCount);
  const covered = results.filter((item) => item.isCovered);
  const notCovered = results.filter((item) => !item.isCovered);

  return (
    <section className="space-y-6 rounded-xl border border-line p-6">
      <h2 className="text-2xl font-bold">Team analysis</h2>

      <FactList
        facts={[
          { label: "Members", value: `${members.length} of ${TEAM_LIMIT}` },
          { label: "Average base stat total", value: getAverage(members.map((pokemon) => pokemon.statTotal)) },
          { label: "Super-effective coverage", value: `${covered.length} of ${results.length} types` },
          { label: "Shared weaknesses", value: sharedWeaknesses.length },
        ]}
      />

      <div className="space-y-2">
        <h3 className="font-semibold">Average base stats</h3>
        <StatBars stats={getAverageStats(members)} />
      </div>

      <TypeGroup
        title="Shared weaknesses"
        explanation="These attacks do extra damage to two or more members."
        results={sharedWeaknesses}
        getNote={(result) => `${result.weakCount} members`}
      />

      <TypeGroup
        title="Resists"
        explanation="More members resist these attacks than are weak to them."
        results={resists}
      />

      <TypeGroup
        title="Covered"
        explanation="At least one of your team's types does double damage to these."
        results={covered}
        getNote={() => "✓"}
      />

      <TypeGroup
        title="Not covered"
        explanation="None of your team's types do double damage to these."
        results={notCovered}
        getNote={() => "✗"}
      />

      <details>
        <summary className="cursor-pointer font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
          Show the numbers
        </summary>

        <table className="mt-3 w-full text-left text-sm">
          <thead>
            <tr className="border-b border-strong">
              <th scope="col" className="py-2">Attack type</th>
              <th scope="col" className="py-2">Members weak</th>
              <th scope="col" className="py-2">Members resist</th>
            </tr>
          </thead>

          <tbody>
            {results.map((item) => (
              <tr key={item.type} className="border-b border-line">
                <th scope="row" className="py-2">
                  <TypeBadge type={item.type} />
                </th>
                <td>{item.weakCount}</td>
                <td>{item.resistCount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </section>
  );
}
