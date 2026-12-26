import { TEAM_LIMIT } from "./useTeam.js";
import ReplaceMember from "./ReplaceMember.jsx";

const buttonStyle =
  "rounded-lg px-3 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:opacity-50";

export default function TeamSummary({
  members,
  captainId,
  pending,
  onRemove,
  onClear,
  onMakeCaptain,
  onMove,
  onReplace,
  onCancel,
}) {
  const isChoosing = pending !== null;

  return (
    <section
      className="team-summary space-y-3 rounded-xl border-2 border-emerald-700 bg-white p-4"
      aria-label="Your team"
    >
      <h2 className="text-2xl font-bold">
        Your team
      </h2>

      <p role="status" className="font-semibold">
        Team count: {members.length} of {TEAM_LIMIT}
      </p>

      {members.length === 0 && (
        <p className="text-slate-600">
          Your team is empty.
        </p>
      )}

      {isChoosing && (
        <ReplaceMember
          pending={pending}
          members={members}
          onReplace={onReplace}
          onCancel={onCancel}
        />
      )}

      {/* <ol className="space-y-2"> */}
      <details>
        <summary className="cursor-pointer font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">
          Manage team
        </summary>

      <ol className="mt-3 space-y-2">
        {members.map((pokemon, index) => {
          const isCaptain = pokemon.id === captainId;

          return (
            <li
              key={pokemon.id}
              className="flex flex-wrap items-center gap-2 rounded-lg bg-emerald-50 p-2"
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
                  disabled={isChoosing || isCaptain}
                  aria-pressed={isCaptain}
                  className={`${buttonStyle} bg-white hover:bg-amber-50`}
                >
                  Make captain
                </button>

                <button
                  type="button"
                  onClick={() => onMove(pokemon.id, -1)}
                  disabled={isChoosing || index === 0}
                  aria-label={`Move ${pokemon.name} up`}
                  className={`${buttonStyle} bg-white hover:bg-slate-100`}
                >
                  Move up
                </button>

                <button
                  type="button"
                  onClick={() => onMove(pokemon.id, 1)}
                  disabled={isChoosing || index === members.length - 1}
                  aria-label={`Move ${pokemon.name} down`}
                  className={`${buttonStyle} bg-white hover:bg-slate-100`}
                >
                  Move down
                </button>

                <button
                  type="button"
                  onClick={() => onRemove(pokemon.id)}
                  disabled={isChoosing}
                  className={`${buttonStyle} bg-white text-red-700 hover:bg-red-50`}
                >
                  Remove {pokemon.name}
                </button>
              </span>
            </li>
          );
        })}
      </ol>
      </details>

      <button
        type="button"
        onClick={onClear}
        disabled={isChoosing || members.length === 0}
        className={`${buttonStyle} bg-slate-600 text-white hover:bg-slate-800`}
      >
        Clear team
      </button>
    </section>
  );
}