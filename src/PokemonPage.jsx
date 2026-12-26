import { Link, useLocation, useOutletContext, useParams } from "react-router";
import PageShell from "./PageShell.jsx";
import PokedexStatus from "./PokedexStatus.jsx";
import PokemonFacts from "./PokemonFacts.jsx";
import TeamControls from "./TeamControls.jsx";
import TypeBadge from "./TypeBadge.jsx";
import TypeMatchups from "./TypeMatchups.jsx";
import { roster } from "./pokemon.js";
import { textLink } from "./linkStyles.js";
import PokemonImage from "./PokemonImage.jsx";
import EvolutionChain from "./EvolutionChain.jsx";

export default function PokemonPage() {
  const { id } = useParams();

  const location = useLocation();

  const { team, pokedex } = useOutletContext();
  const { pokemonList, status, retry } = pokedex;

  const cameFromTeam = location.state?.from === "team";

  if (status !== "ready") {
    return (
      <PageShell>
        <PokedexStatus status={status} retry={retry} />
      </PageShell>
    );
  }

  const index = pokemonList.findIndex((item) => String(item.id) === id);

  if (index === -1) {
    return (
      <PageShell>
        <h1 className="text-4xl font-bold">
          Pokémon not found
        </h1>

        <p>
          No Pokémon in this Pokédex has the number {id}.
        </p>

        <Link to="/" className={textLink}>
          Back to Field Guide
        </Link>
      </PageShell>
    );
  }

  const pokemon = pokemonList[index];

  const previous = index > 0 ? pokemonList[index - 1] : null;

  const next = index < pokemonList.length - 1 ? pokemonList[index + 1] : null;

  const description = roster.find((item) => item.id === pokemon.id)?.description;

  return (
    <PageShell>
      <article className="space-y-4 rounded-xl border border-slate-300 bg-white p-6">
        {/* call the img jsx */}
        <PokemonImage key={`image-${id}`} pokemon={pokemon} className="mx-auto h-48 w-48" />
        <h1 className="text-4xl font-bold">
          {pokemon.name}
        </h1>

        <p className="text-slate-600">
          No. {pokemon.id}
        </p>

        <div className="flex flex-wrap gap-1">
          {pokemon.types.map((type) => (
            <TypeBadge key={type} type={type} />
          ))}
        </div>

        {description && (
          <p>
            {description}
          </p>
        )}


        <TeamControls pokemon={pokemon} team={team} pokemonList={pokemonList} />
        <PokemonFacts key={id} id={id} />

        <TypeMatchups key={`matchups-${id}`} types={pokemon.types} />

        <EvolutionChain
          key={`evolution-${id}`}
          pokemonId={pokemon.id}
          pokemonList={pokemonList}
        />

      </article>

      <nav
        aria-label="Nearby Pokémon"
        className="flex flex-wrap justify-between gap-4"
      >
        {previous ? (
          <Link
            to={`/pokemon/${previous.id}`}
            state={location.state}
            className={textLink}
          >
            ← Previous Pokémon: {previous.name}
          </Link>
        ) : (
          <span />
        )}

        {next && (
          <Link
            to={`/pokemon/${next.id}`}
            state={location.state}
            className={textLink}
          >
            Next Pokémon: {next.name} →
          </Link>
        )}
      </nav>

      <div className="flex flex-wrap gap-4">
        <Link to="/" className={textLink}>
          Back to Field Guide
        </Link>

        {cameFromTeam && (
          <Link to="/team" className={textLink}>
            Back to team
          </Link>
        )}
      </div>
    </PageShell>
  );
}