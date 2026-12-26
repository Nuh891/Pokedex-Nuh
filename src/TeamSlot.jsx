import { Link } from "react-router";
import PokemonImage from "./PokemonImage.jsx";
import TypeBadge from "./TypeBadge.jsx";

const buttonStyle =
  "rounded-lg px-3 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:opacity-50";

export default function TeamSlot({ pokemon, slotNumber, team }) {
  if (!pokemon) {
    return (
      <li className="flex min-h-48 flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-400 p-4 text-center">
        <p className="font-semibold text-slate-600">
          Slot {slotNumber} is empty
        </p>

        <Link
          to="/"
          aria-label={`Add a Pokémon to slot ${slotNumber}`}
          className={`${buttonStyle} bg-emerald-700 text-white hover:bg-emerald-900`}
        >
          Add a Pokémon
        </Link>
      </li>
    );
  }

  const isCaptain = team.captainId === pokemon.id;
  const isFirst = slotNumber === 1;
  const isLast = slotNumber === team.memberIds.length;

  return (
    <li className="space-y-3 rounded-xl border-2 border-emerald-700 bg-white p-4">
      <PokemonImage pokemon={pokemon} className="mx-auto h-32 w-32" />

      <div>
        <p className="text-sm text-slate-600">No. {pokemon.id}</p>
        <h2 className="text-lg font-bold">{pokemon.name}</h2>
      </div>

      <div className="flex flex-wrap gap-1">
        {pokemon.types.map((type) => (
          <TypeBadge key={type} type={type} />
        ))}

        {isCaptain && (
          <span className="rounded-full bg-amber-400 px-2 py-1 text-xs font-bold">
            Captain
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        <Link
          to={`/pokemon/${pokemon.id}`}
          state={{ from: "team" }}
          aria-label={`View ${pokemon.name}`}
          className={`${buttonStyle} bg-blue-700 text-white hover:bg-blue-900`}
        >
          View
        </Link>

        <button
          type="button"
          onClick={() => team.toggleMember(pokemon.id)}
          disabled={team.isChoosing}
          aria-label={`Remove ${pokemon.name}`}
          className={`${buttonStyle} bg-white text-red-700 ring-1 ring-red-300 hover:bg-red-50`}
        >
          Remove
        </button>

        <button
          type="button"
          onClick={() => team.makeCaptain(pokemon.id)}
          disabled={team.isChoosing || isCaptain}
          aria-label={`Make ${pokemon.name} captain`}
          className={`${buttonStyle} bg-amber-100 hover:bg-amber-200`}
        >
          Make captain
        </button>

        <button
          type="button"
          onClick={() => team.moveMember(pokemon.id, -1)}
          disabled={team.isChoosing || isFirst}
          aria-label={`Move ${pokemon.name} earlier`}
          className={`${buttonStyle} bg-slate-200 hover:bg-slate-300`}
        >
          ←
        </button>

        <button
          type="button"
          onClick={() => team.moveMember(pokemon.id, 1)}
          disabled={team.isChoosing || isLast}
          aria-label={`Move ${pokemon.name} later`}
          className={`${buttonStyle} bg-slate-200 hover:bg-slate-300`}
        >
          →
        </button>
      </div>
    </li>
  );
}