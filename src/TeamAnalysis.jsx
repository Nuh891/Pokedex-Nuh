import { useEffect, useState } from "react";
import TypeBadge from "./TypeBadge.jsx";
import { getTeamAnalysis } from "./typeEffectiveness.js";

function TypeGroup({ title, explanation, results }) {
  return (
    <div className="space-y-2">
      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm text-slate-600">{explanation}</p>

      {results.length === 0 ? (
        <p>None</p>
      ) : (
        <ul className="flex flex-wrap gap-2">
          {results.map((result) => (
            <li key={result.type}>
              <TypeBadge type={result.type} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function TeamAnalysis({ members }) {
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function loadAnalysis() {
      try {
        const analysis = await getTeamAnalysis(members);

        if (!ignore) {
          setResults(analysis);
          setError("");
        }
      } catch {
        if (!ignore) {
          setError("Could not analyse your team.");
        }
      }
    }

    loadAnalysis();

    return () => {
      ignore = true;
    };
  }, [members]);

  if (error) {
    return (
      <p role="alert" className="font-semibold text-red-700">
        {error}
      </p>
    );
  }

  if (!results) {
    return (
      <p role="status" className="text-slate-600">
        Analysing your team…
      </p>
    );
  }

  const weakAgainst = results.filter((item) => item.weakCount > item.resistCount);
  const resists = results.filter((item) => item.resistCount > item.weakCount);
  const covered = results.filter((item) => item.isCovered);
  const notCovered = results.filter((item) => !item.isCovered);

  return (
    <section className="space-y-6 rounded-xl border border-slate-300 bg-white p-6">
      <h2 className="text-2xl font-bold">Team analysis</h2>

      <TypeGroup
        title="Weak against"
        explanation="More members are weak to these attacks than resist them."
        results={weakAgainst}
      />

      <TypeGroup
        title="Resists"
        explanation="More members resist these attacks than are weak to them."
        results={resists}
      />

      <TypeGroup
        title="Strong against"
        explanation="At least one of your team's types does double damage to these."
        results={covered}
      />

      <TypeGroup
        title="Missing coverage"
        explanation="None of your team's types do double damage to these."
        results={notCovered}
      />

      <details>
        <summary className="cursor-pointer font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">
          Show the numbers
        </summary>

        <table className="mt-3 w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-400">
              <th scope="col" className="py-2">Attack type</th>
              <th scope="col" className="py-2">Members weak</th>
              <th scope="col" className="py-2">Members resist</th>
            </tr>
          </thead>

          <tbody>
            {results.map((item) => (
              <tr key={item.type} className="border-b border-slate-200">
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