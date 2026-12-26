import { useEffect, useState } from "react";

const ENDPOINT = "https://pokeapi.co/api/v2/pokemon";


function factsKey(id) {
  return `pokedex-facts-${id}`;
}

function isValidFacts(facts) {
  return (
    facts !== null &&
    typeof facts === "object" &&
    typeof facts.height === "number" &&
    typeof facts.weight === "number" &&
    typeof facts.type === "string" &&
    typeof facts.fetchedAt === "string"
  );
}


function loadFacts(id) {
  try {
    const stored = localStorage.getItem(factsKey(id));
    if (!stored) return null;
    const parsed = JSON.parse(stored);
    return isValidFacts(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function saveFacts(id, facts) {
  try {
    localStorage.setItem(factsKey(id), JSON.stringify(facts));
  } catch {

  }
}

function clearFacts(id) {
  try {
    localStorage.removeItem(factsKey(id));
  } catch {

  }
}


const smallButton =
  "rounded-lg px-3 py-2 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600";

export default function PokemonDetails({ id }) {

  const [facts, setFacts] = useState(() => loadFacts(id));
  const [source, setSource] = useState("Saved copy");
  const [error, setError] = useState("");
  // attempt 0 = no request yet. With no saved copy, start at 1 so the first request runs.
  const [attempt, setAttempt] = useState(() => (loadFacts(id) ? 0 : 1));
  const [loading, setLoading] = useState(() => loadFacts(id) === null);

  useEffect(() => {
    if (attempt === 0) return;
    let ignore = false;

    async function loadDetails() {
      try {

        const response = await fetch(`${ENDPOINT}/${id}/`);
        if (!response.ok) {

          throw new Error(`HTTP ${response.status}`);
        }


        const result = await response.json();
        const newFacts = {

          height: result.height / 10,
          weight: result.weight / 10,
          type: result.types[0].type.name,
          fetchedAt: new Date().toISOString(),
        };


        if (!ignore) {
          saveFacts(id, newFacts);
          setFacts(newFacts);
          setSource("Live");
          setError("");
        }


      } catch {
        if (!ignore) setError("Could not load Pokémon details.");
      } finally {
        if (!ignore) setLoading(false);
      }

    }

    loadDetails();

    // Cleanup: a late response from this run must not change the panel
    return () => { ignore = true; };
  }, [id, attempt]);

  function requestFacts() {
    setError("");
    setLoading(true);
    setAttempt(previous => previous + 1);
  }

  function clearSavedFacts() {

    clearFacts(id);
    setFacts(null);
    requestFacts();
  }


  if (!facts) {
    if (loading) {
      return <p role="status" className="mt-3 text-slate-600">Loading Pokémon details…</p>;
    }

    return (
      <div className="mt-3 space-y-2">
        <p role="alert" className="font-semibold text-red-700">{error}</p>
        <button type="button" onClick={requestFacts}
          className={`${smallButton} bg-red-600 hover:bg-red-800`}>
          Try again
        </button>
      </div>
    );
  }


  return (

    <div className="mt-3 space-y-2">
      <dl className="grid grid-cols-3 gap-2 text-center">
        <div className="rounded-lg bg-slate-100 p-2">
          <dt className="text-xs text-slate-600">Height</dt>
          <dd className="font-semibold">{facts.height} m</dd>
        </div>

        <div className="rounded-lg bg-slate-100 p-2">
          <dt className="text-xs text-slate-600">Weight</dt>
          <dd className="font-semibold">{facts.weight} kg</dd>
        </div>

        <div className="rounded-lg bg-slate-100 p-2">
          <dt className="text-xs text-slate-600">Primary type</dt>
          <dd className="font-semibold capitalize">{facts.type}</dd>
        </div>
        
      </dl>

      <p className="text-xs text-slate-600">
        <span className="font-semibold">Source: {source}</span>
        {" · "}Last fetched {new Date(facts.fetchedAt).toLocaleString()}
      </p>

      {error && (
        <p role="alert" className="text-sm font-semibold text-red-700">
          Could not refresh. Showing the previous facts.
        </p>
      )}
      {loading && <p role="status" className="text-sm text-slate-600">Refreshing…</p>}

      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={requestFacts} disabled={loading}
          className={`${smallButton} bg-blue-700 enabled:hover:bg-blue-900`}>
          {error ? "Try again" : "Refresh facts"}
        </button>
        <button type="button" onClick={clearSavedFacts} disabled={loading}
          className={`${smallButton} bg-slate-600 enabled:hover:bg-slate-800`}>
          Clear saved facts
        </button>
      </div>
    </div>
  );
}
