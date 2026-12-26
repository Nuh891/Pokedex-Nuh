import { useCallback } from "react";
import { Link, useLocation, useParams } from "react-router";
import { useApp } from "./AppContext.js";
import PageShell from "./PageShell.jsx";
import PokemonFacts from "./PokemonFacts.jsx";
import TeamControls from "./TeamControls.jsx";
import TypeBadge from "./TypeBadge.jsx";
import TypeMatchups from "./TypeMatchups.jsx";
import { roster } from "./pokemon.js";
import { textLink } from "./linkStyles.js";
import PokemonImage from "./PokemonImage.jsx";
import EvolutionChain from "./EvolutionChain.jsx";
import RequestError from "./RequestError.jsx";
import TrainingFacts from "./TrainingFacts.jsx";
import { POKEMON_COUNT } from "./pokeApi.js";
import { loadSpeciesFacts } from "./pokemonData.js";
import useDocumentTitle from "./useDocumentTitle.js";
import usePokemonData from "./usePokemonData.js";
import useRequest from "./useRequest.js";

function PokemonNotFound({ id }) {
  useDocumentTitle("Pokémon not found");

  return (
    <PageShell>
      <h1 className="text-4xl font-bold">
        Pokémon not found
      </h1>

      <p>
        No Pokémon in this Pokédex has the number {id}. Try a number from 1 to {POKEMON_COUNT}.
      </p>

      <Link to="/" className={textLink}>
        Back to Field Guide
      </Link>
    </PageShell>
  );
}

function PokemonDetail({ pokemonId }) {
  const location = useLocation();

  const { team, pokedex } = useApp();
  const { source, findPokemon } = pokedex;

  const { data: pokemon, error, retry } = usePokemonData(pokemonId);

  const requestSpecies = useCallback(
    (signal) => loadSpeciesFacts(pokemonId, source, signal),
    [pokemonId, source]
  );

  const species = useRequest(requestSpecies);

  const name = pokemon?.name ?? findPokemon(pokemonId).name;

  useDocumentTitle(name);

  const cameFromTeam = location.state?.from === "team";

  if (!pokemon) {
    return (
      <PageShell>
        <h1 className="text-4xl font-bold">
          {name}
        </h1>

        {error ? (
          <RequestError
            message="Could not load this Pokémon. Check your internet connection."
            onRetry={retry}
          />
        ) : (
          <>
            <p role="status">Loading Pokémon…</p>

            <div aria-hidden="true" className="animate-pulse space-y-4 rounded-xl border border-line p-6">
              <div className="mx-auto h-48 w-48 rounded-full bg-tile" />
              <div className="h-11 rounded bg-tile" />
              <div className="h-48 rounded bg-tile" />
            </div>
          </>
        )}

        <Link to="/" className={textLink}>
          Back to Field Guide
        </Link>
      </PageShell>
    );
  }

  const previous = pokemonId > 1 ? findPokemon(pokemonId - 1) : null;

  const next = pokemonId < POKEMON_COUNT ? findPokemon(pokemonId + 1) : null;

  const trainerNote = roster.find((item) => item.id === pokemonId)?.description;

  return (
    <PageShell>
      <article className="space-y-4 rounded-xl border border-line bg-surface p-6">
        {/* call the img jsx */}
        <PokemonImage key={pokemonId} pokemon={pokemon} className="mx-auto h-48 w-48" />
        <h1 className="text-4xl font-bold">
          {pokemon.name}
        </h1>

        <p className="text-muted">
          No. {pokemon.id}
        </p>

        <div className="flex flex-wrap gap-1">
          {pokemon.types.map((type) => (
            <TypeBadge key={type} type={type} />
          ))}
        </div>

        {species.data && <p>{species.data.description}</p>}

        {trainerNote && (
          <p className="text-muted">
            Trainer’s comment: {trainerNote}
          </p>
        )}


        <TeamControls pokemon={pokemon} team={team} />
        <PokemonFacts pokemon={pokemon} habitat={species.data?.habitat ?? "…"} />

        <TypeMatchups types={pokemon.types} />

        <EvolutionChain pokemonId={pokemonId} />

        {species.data && <TrainingFacts species={species.data} />}

        {species.error && (
          <RequestError
            message="Could not load the description and training facts."
            onRetry={species.retry}
          />
        )}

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

export default function PokemonPage() {
  const { id } = useParams();
  const pokemonId = Number(id);

  const isValid = /^\d+$/.test(id) && pokemonId >= 1 && pokemonId <= POKEMON_COUNT;

  if (!isValid) {
    return <PokemonNotFound id={id} />;
  }

  return <PokemonDetail pokemonId={pokemonId} />;
}
