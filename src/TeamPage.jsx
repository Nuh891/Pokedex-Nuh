import { Link, useOutletContext } from "react-router";
import PageShell from "./PageShell.jsx";
import PokedexStatus from "./PokedexStatus.jsx";
import ReplaceMember from "./ReplaceMember.jsx";
import TeamSlot from "./TeamSlot.jsx";
import { textLink } from "./linkStyles.js";
import { TEAM_LIMIT } from "./useTeam.js";
import TeamAnalysis from "./TeamAnalysis.jsx";

export default function TeamPage() {
  const { team, pokedex } = useOutletContext();
  const { pokemonList, status, retry } = pokedex;

  if (status !== "ready") {
    return (
      <PageShell>
        <PokedexStatus status={status} retry={retry} />
      </PageShell>
    );
  }

  const members = team.memberIds.map((id) =>
    pokemonList.find((pokemon) => pokemon.id === id)
  );

  const pending = pokemonList.find((pokemon) => pokemon.id === team.pendingId);

  const slots = Array.from({ length: TEAM_LIMIT }, (_, index) => members[index]);

  return (
    <PageShell>
      <h1 className="text-4xl font-bold">
        Team Builder
      </h1>

      <div className="flex flex-wrap items-center gap-4">
        <p role="status" className="font-semibold">
          Team count: {members.length} of {TEAM_LIMIT}
        </p>

        <button
          type="button"
          onClick={team.clearTeam}
          disabled={team.isChoosing || members.length === 0}
          className="rounded-lg bg-slate-600 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Clear team
        </button>
      </div>

      {pending && (
        <ReplaceMember
          pending={pending}
          members={members}
          onReplace={team.replaceMember}
          onCancel={team.cancelReplacement}
        />
      )}

      <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {slots.map((pokemon, index) => (
          <TeamSlot
            key={pokemon ? pokemon.id : `empty-${index}`}
            pokemon={pokemon}
            slotNumber={index + 1}
            team={team}
          />
        ))}
      </ol>
{/* section stays hidden until user add someone */}
      {members.length > 0 && <TeamAnalysis members={members} />}

      <Link to="/" className={textLink}>
        Back to Field Guide
      </Link>
    </PageShell>
  );
}