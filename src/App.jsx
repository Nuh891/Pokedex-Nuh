import { useOutletContext } from "react-router";
import Header from "./header.jsx";
import Footer from "./footer.jsx";
import Section from "./Section.jsx";
import PokemonCard from "./PokemonCard.jsx";
import { filterRoster, sortRoster } from "./filterRoster.mjs";
import TrainerNote from "./TrainerNote.jsx";
import TeamSummary from "./TeamSummary.jsx";
// import { roster } from "./pokemon.js";
import PageShell from "./PageShell.jsx";
import PokedexStatus from "./PokedexStatus.jsx";
import { TYPE_NAMES } from "./pokeApi.js";
import Pagination from "./Pagination.jsx";

// const types = [...new Set(roster.map(pokemon => pokemon.type))];
// commentee

const PAGE_SIZE = 12;

const controlStyle =
  "mt-1 rounded-lg border border-slate-400 bg-white px-3 py-2 font-normal";

export default function App() {
  const {
    team,
    pokedex,
    notes,
    setNotes,
    query,
    setQuery,
    type,
    setType,
    sortBy,
    setSortBy,
    page,
    setPage,
  } = useOutletContext();



// Until the list is ready, the function stops here, so the code below not search an empty list.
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

  const pending =
    pokemonList.find((pokemon) => pokemon.id === team.pendingId) ?? null;

  function countNotes(pokemonId) {
    return notes.filter(note => note.pokemonId === pokemonId).length;
  }

  // function clearFilters() {
  //   setQuery("");
  //   setType("All");
  //   setSortBy("number");
  // }

    function clearFilters() {
    setQuery("");
    setType("All");
    setSortBy("number");
    setPage(1);
  }

  function changePage(newPage) {
    setPage(newPage);
    document.getElementById("results").scrollIntoView();
  }

  const matches = filterRoster(pokemonList, query, type);
  const sortedMatches = sortRoster(matches, sortBy);
    const pageCount = Math.ceil(sortedMatches.length / PAGE_SIZE);
  const start = (page - 1) * PAGE_SIZE;
  const visiblePokemon = sortedMatches.slice(start, start + PAGE_SIZE);



  return (
    <div>
      <div className="mx-auto max-w-5xl px-4">

        <Header />

        <main className="space-y-12">

          <div id="starters" className="scroll-mt-16 space-y-4">

            <TeamSummary
              members={members}
              captainId={team.captainId}
              pending={pending}
              onRemove={team.toggleMember}
              onClear={team.clearTeam}
              onMakeCaptain={team.makeCaptain}
              onMove={team.moveMember}
              onReplace={team.replaceMember}
              onCancel={team.cancelReplacement}
            />

            <div className="flex flex-wrap items-end gap-4">

              <label className="flex flex-col text-sm font-semibold">
                Search Pokémon

                <input
                  value={query}
                  onChange={e => {
                    setQuery(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Name or number"
                  className={controlStyle}
                />
              </label>

              <label className="flex flex-col text-sm font-semibold">
                Type

                <select
                  value={type}
                  onChange={e => {
                    setType(e.target.value);
                    setPage(1);
                  }}
                  className={controlStyle}
                >
                  <option value="All">All types</option>

                  {TYPE_NAMES.map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col text-sm font-semibold">
                Sort by

                <select
                  value={sortBy}
                  onChange={e => {
                    setSortBy(e.target.value);
                    setPage(1);
                  }}
                  className={controlStyle}
                >
                  <option value="number">Number: low to high</option>
                  <option value="number-desc">Number: high to low</option>
                  <option value="name">Name: A–Z</option>
                  <option value="name-desc">Name: Z–A</option>
                </select>
              </label>

              <button
                type="button"
                onClick={clearFilters}
                className="rounded-lg bg-slate-600 px-4 py-2 font-semibold text-white hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                Clear filters
              </button>

            </div>

            <div aria-live="polite">

              <p className="font-semibold">
                Found {matches.length} of {pokemonList.length} Pokémon
              </p>

              {matches.length === 0 && (
                <p className="mt-1 text-slate-600">
                  No Pokémon match these filters.
                </p>
              )}

            </div>

          </div>

          {/* {visibleStarters.length > 0 && (
            <Section title="Kanto Starters">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {visibleStarters.map(pokemon => (
                  <PokemonCard
                    key={pokemon.id}
                    pokemon={pokemon}
                    noteCount={countNotes(pokemon.id)}
                    selected={team.memberIds.includes(pokemon.id)}
                    isCaptain={team.captainId === pokemon.id}
                    isWaiting={team.pendingId === pokemon.id}
                    teamLocked={team.isChoosing}
                    onTeamToggle={team.toggleMember}
                  />
                ))}
              </div>
            </Section>
          )}

          {visibleOthers.length > 0 && (
            <Section title="Other Kanto Pokémon">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {visibleOthers.map(pokemon => (
                  <PokemonCard
                    key={pokemon.id}
                    pokemon={pokemon}
                    noteCount={countNotes(pokemon.id)}
                    selected={team.memberIds.includes(pokemon.id)}
                    isCaptain={team.captainId === pokemon.id}
                    isWaiting={team.pendingId === pokemon.id}
                    teamLocked={team.isChoosing}
                    onTeamToggle={team.toggleMember}
                  />
                ))}
              </div>
            </Section>
          )} */}
                      {/* // change the previous format of two section only */}
          {sortedMatches.length > 0 && (
            <div id="results" className="scroll-mt-4">
              <Section title="Pokémon">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {visiblePokemon.map(pokemon => (
                    <PokemonCard
                      key={pokemon.id}
                      pokemon={pokemon}
                      noteCount={countNotes(pokemon.id)}
                      selected={team.memberIds.includes(pokemon.id)}
                      isCaptain={team.captainId === pokemon.id}
                      isWaiting={team.pendingId === pokemon.id}
                      teamLocked={team.isChoosing}
                      onTeamToggle={team.toggleMember}
                    />
                  ))}
                </div>

                <Pagination page={page} pageCount={pageCount} onPageChange={changePage} />
              </Section>
            </div>
          )}

          <Section title="Field Notebook">
            <TrainerNote roster={pokemonList} notes={notes} setNotes={setNotes} />
          </Section>

          <div className="text-center">
            <Section title="Trainer’s Guide">

              <p>
                Welcome, trainer! Here are some tips and tricks for taking
                care of your Pokémon: three steps to becoming the best
                trainer ever.
              </p>

              <ul className="list-inside list-disc space-y-2">
                <li>Every Pokémon has its own elemental strengths and weaknesses.</li>
                <li>Level up and evolve your Pokémon to make them stronger.</li>
                <li>If your Pokémon is injured, take it to the Pokémon Center to heal.</li>
              </ul>

            </Section>
          </div>

        </main>

        <Footer />

      </div>
    </div>
  );
}