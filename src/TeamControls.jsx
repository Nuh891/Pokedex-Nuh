import { Link } from "react-router";
import { TEAM_LIMIT } from "./useTeam.js";
import { buttonLink } from "./linkStyles.js";

export default function TeamControls({ pokemon, team }) {
  const isMember = team.memberIds.includes(pokemon.id);
  const cannotAdd = team.isFull && !isMember;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => team.toggleMember(pokemon.id)}
          disabled={cannotAdd}
          className={`rounded-lg px-4 py-2 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600 ${isMember ? "bg-red-600 enabled:hover:bg-red-800" : "bg-emerald-700 enabled:hover:bg-emerald-900"}`}
        >
          {isMember ? "Remove from team" : "Add to team"}
        </button>

        <Link to={`/compare?left=${pokemon.id}`} className={buttonLink}>
          Compare
        </Link>
      </div>

      <p role="status" className="text-sm font-semibold">
        {isMember && `${pokemon.name} is on your team`}
        {cannotAdd && "Your team is full. Remove a member first"}
        {!isMember && !cannotAdd && `${pokemon.name} is not on your team`}
        {" "}({team.memberIds.length} of {TEAM_LIMIT})
      </p>
    </div>
  );
}
