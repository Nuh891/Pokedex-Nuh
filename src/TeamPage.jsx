import { Link } from "react-router";
import { useApp } from "./AppContext.js";
import ClearTeam from "./ClearTeam.jsx";
import PageShell from "./PageShell.jsx";
import TeamSlot from "./TeamSlot.jsx";
import { textLink } from "./linkStyles.js";
import { TEAM_LIMIT } from "./useTeam.js";
import TeamAnalysis from "./TeamAnalysis.jsx";
import TeamPicker from "./TeamPicker.jsx";
import useDocumentTitle from "./useDocumentTitle.js";

function focusPicker() {
  document.getElementById("team-picker").focus();
}

export default function TeamPage() {
  const { team, pokedex } = useApp();

  useDocumentTitle("Team Builder");

  const members = team.memberIds.map(pokedex.findPokemon);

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

        <ClearTeam isEmpty={members.length === 0} onClear={team.clearTeam} />
      </div>

      <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {slots.map((pokemon, index) => (
          <TeamSlot
            key={pokemon ? pokemon.id : `empty-${index}`}
            pokemon={pokemon}
            slotNumber={index + 1}
            team={team}
            onAdd={focusPicker}
          />
        ))}
      </ol>
{/* section stays hidden until user add someone */}
      {members.length > 0 && <TeamAnalysis memberIds={team.memberIds} />}

      <TeamPicker pokemonList={pokedex.pokemonList} team={team} />

      <Link to="/" className={textLink}>
        Back to Field Guide
      </Link>
    </PageShell>
  );
}