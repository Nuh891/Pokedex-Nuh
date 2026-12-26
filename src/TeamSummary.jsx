import { TEAM_LIMIT } from "./useTeam.js";
import ClearTeam from "./ClearTeam.jsx";

const buttonStyle =
  "rounded-lg px-3 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:cursor-not-allowed disabled:opacity-50";

export default function TeamSummary({
  members,
  captainId,
  onRemove,
  onClear,
  onMakeCaptain,
  onMove,
}) {
  return (
    <section
      className="team-summary space-y-3 rounded-xl border-2 border-member bg-surface p-4"
      aria-label="Your team"
    >
      <h2 className="text-2xl font-bold">
        Your team
      </h2>

      <p role="status" className="font-semibold">
        Team count: {members.length} of {TEAM_LIMIT}
      </p>

      {members.length === 0 && (
        <p className="text-muted">
          Your team is empty.
        </p>
      )}

      {/* <ol className="space-y-2"> */}
      <details>
        <summary className="cursor-pointer font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
          Manage team
        </summary>

      <ol className="mt-3 space-y-2">
        {members.map((pokemon, index) => {
          const isCaptain = pokemon.id === captainId;

          return (
            <li
              key={pokemon.id}
              className="flex flex-wrap items-center gap-2 rounded-lg bg-member p-2"
            >
              <span className="font-semibold">
                {index + 1}. {pokemon.name}
              </span>

              {isCaptain && (
                <span className="rounded-full bg-amber-400 px-2 py-1 text-xs font-bold text-slate-900">
                  Captain
                </span>
              )}

              <span className="ml-auto flex flex-wrap gap-1">
                <button
                  type="button"
                  onClick={() => onMakeCaptain(pokemon.id)}
                  disabled={isCaptain}
                  aria-pressed={isCaptain}
                  className={`${buttonStyle} bg-surface hover:bg-tile`}
                >
                  Make captain
                </button>

                <button
                  type="button"
                  onClick={() => onMove(pokemon.id, -1)}
                  disabled={index === 0}
                  aria-label={`Move ${pokemon.name} up`}
                  className={`${buttonStyle} bg-surface hover:bg-tile`}
                >
                  Move up
                </button>

                <button
                  type="button"
                  onClick={() => onMove(pokemon.id, 1)}
                  disabled={index === members.length - 1}
                  aria-label={`Move ${pokemon.name} down`}
                  className={`${buttonStyle} bg-surface hover:bg-tile`}
                >
                  Move down
                </button>

                <button
                  type="button"
                  onClick={() => onRemove(pokemon.id)}
                  className={`${buttonStyle} bg-surface text-danger hover:bg-tile`}
                >
                  Remove {pokemon.name}
                </button>
              </span>
            </li>
          );
        })}
      </ol>
      </details>

      <ClearTeam isEmpty={members.length === 0} onClear={onClear} />
    </section>
  );
}