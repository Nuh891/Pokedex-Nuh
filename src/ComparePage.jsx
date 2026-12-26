import { useSearchParams } from "react-router";
import { useApp } from "./AppContext.js";
import CompareSide from "./CompareSide.jsx";
import PageShell from "./PageShell.jsx";
import StatComparison from "./StatComparison.jsx";
import { POKEMON_COUNT } from "./pokeApi.js";
import { CLASSROOM_POKEMON } from "./pokemonData.js";
import useDocumentTitle from "./useDocumentTitle.js";
import usePokemonData from "./usePokemonData.js";

function readId(text) {
  const id = Number(text);
  return Number.isInteger(id) && id >= 1 && id <= POKEMON_COUNT ? id : null;
}

export default function ComparePage() {
  const { team, pokedex } = useApp();
  const [params, setParams] = useSearchParams();

  useDocumentTitle("Compare");

  const leftId = readId(params.get("left"));
  const requestedRightId = readId(params.get("right"));
  const isSamePokemon = leftId !== null && leftId === requestedRightId;
  const rightId = isSamePokemon ? null : requestedRightId;

  const left = usePokemonData(leftId);
  const right = usePokemonData(rightId);

  const optionIds = new Set([
    ...CLASSROOM_POKEMON.map((pokemon) => pokemon.id),
    ...team.memberIds,
    ...[leftId, rightId].filter((id) => id !== null),
  ]);

  const options = [...optionIds].sort((a, b) => a - b).map(pokedex.findPokemon);

  function updatePair(newLeft, newRight) {
    const next = new URLSearchParams();

    if (newLeft) next.set("left", newLeft);
    if (newRight) next.set("right", newRight);

    setParams(next, { preventScrollReset: true });
  }

  return (
    <PageShell>
      <h1 className="text-4xl font-bold">
        Compare Pokémon
      </h1>

      <p className="text-muted">
        Choose any two Pokémon from the classroom sample or your team.
      </p>

      {isSamePokemon && (
        <p role="alert" className="font-semibold text-danger">
          Choose two different Pokémon to compare.
        </p>
      )}

      <div className="text-center">
        <button
          type="button"
          onClick={() => updatePair(rightId, leftId)}
          disabled={leftId === null && rightId === null}
          className="rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white enabled:hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600"
        >
          Swap sides
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <CompareSide
          label="First Pokémon"
          options={options}
          selectedId={leftId}
          otherId={rightId}
          onSelect={(id) => updatePair(id, rightId)}
          request={left}
        />

        <CompareSide
          label="Second Pokémon"
          options={options}
          selectedId={rightId}
          otherId={leftId}
          onSelect={(id) => updatePair(leftId, id)}
          request={right}
        />
      </div>

      {left.data && right.data && <StatComparison first={left.data} second={right.data} />}

      {(leftId === null || rightId === null) && (
        <p className="text-center text-muted">
          Choose two Pokémon to compare their stats.
        </p>
      )}
    </PageShell>
  );
}
