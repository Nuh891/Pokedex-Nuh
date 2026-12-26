import { TEAM_LIMIT } from "./useTeam.js";
import ReplaceMember from "./ReplaceMember.jsx";

export default function TeamControls({ pokemon, team, pokemonList }) {
  const isMember = team.memberIds.includes(pokemon.id);

  const members = team.memberIds.map((id) =>
    pokemonList.find((item) => item.id === id)
  );

  const pending = pokemonList.find((item) => item.id === team.pendingId);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => team.toggleMember(pokemon.id)}
          disabled={team.isChoosing}
          className={`rounded-lg px-4 py-2 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600 ${isMember ? "bg-red-600 enabled:hover:bg-red-800" : "bg-emerald-700 enabled:hover:bg-emerald-900"}`}
        >
          {isMember ? "Remove from team" : "Add to team"}
        </button>

        <p role="status" className="text-sm font-semibold">
          {isMember
            ? `${pokemon.name} is on your team`
            : `${pokemon.name} is not on your team`}
          {" "}({members.length} of {TEAM_LIMIT})
        </p>
      </div>

      {pending && (
        <ReplaceMember
          pending={pending}
          members={members}
          onReplace={team.replaceMember}
          onCancel={team.cancelReplacement}
        />
      )}
    </div>
  );
}