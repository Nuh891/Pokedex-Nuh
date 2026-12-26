import { useApp } from "./AppContext.js";
import Header from "./header.jsx";
import Section from "./Section.jsx";
import PokemonCard from "./PokemonCard.jsx";
import { filterRoster, sortRoster } from "./filterRoster.mjs";
import TrainerNote from "./TrainerNote.jsx";
import TeamSummary from "./TeamSummary.jsx";
// import { roster } from "./pokemon.js";
import { TYPE_NAMES } from "./pokeApi.js";
import Pagination from "./Pagination.jsx";
import CardSkeletons from "./CardSkeletons.jsx";
import DataSource from "./DataSource.jsx";
import SearchBox from "./SearchBox.jsx";
import useDocumentTitle from "./useDocumentTitle.js";
import useFilters from "./useFilters.js";

// const types = [...new Set(roster.map(pokemon => pokemon.type))];
// commentee

const PAGE_SIZE = 12;

const controlStyle =
  "mt-1 rounded-lg border border-strong bg-surface px-3 py-2 font-normal";

const viewButtonStyle =
  "rounded-lg border-2 px-3 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

export default function App() {
  const { team, pokedex, notes, setNotes } = useApp();
  const { query, type, sortBy, page, view, updateFilters, clearFilters } = useFilters();

  useDocumentTitle("Field Guide");

// While the live list is loading, the page shows skeleton cards, so the code below not search an empty list.
const { pokemonList, status } = pokedex;

  const members = team.memberIds.map(pokedex.findPokemon);

  function countNotes(pokemonId) {
    return notes.filter(note => note.pokemonId === pokemonId).length;
  }

  // function clearFilters() {
  //   setQuery("");
  //   setType("All");
  //   setSortBy("number");
  // }

  function searchPokemon(text) {
    updateFilters({ q: text }, true);
  }

  function changePage(newPage) {
    updateFilters({ page: newPage });
    document.getElementById("results").scrollIntoView();
  }

  const matches = filterRoster(pokemonList, query, type);
  const sortedMatches = sortRoster(matches, sortBy);
    const pageCount = Math.ceil(sortedMatches.length / PAGE_SIZE);
  const currentPage = Math.min(page, Math.max(pageCount, 1));
  const start = (currentPage - 1) * PAGE_SIZE;
  const visiblePokemon = sortedMatches.slice(start, start + PAGE_SIZE);



  return (
    <div>
      <div className="mx-auto max-w-5xl px-4">

        <main className="space-y-12">

          <Header />

          <div id="starters" className="scroll-mt-16 space-y-4">

            <TeamSummary
              members={members}
              captainId={team.captainId}
              onRemove={team.toggleMember}
              onClear={team.clearTeam}
              onMakeCaptain={team.makeCaptain}
              onMove={team.moveMember}
            />

            <DataSource
              source={pokedex.source}
              isFallback={pokedex.isFallback}
              onChoose={pokedex.chooseSource}
            />

            <div className="flex flex-wrap items-end gap-4">

              <label className="flex flex-col text-sm font-semibold">
                Search Pokémon

                <SearchBox query={query} onSearch={searchPokemon} className={controlStyle} />
              </label>

              <label className="flex flex-col text-sm font-semibold">
                Type

                <select
                  value={type}
                  onChange={e => updateFilters({ type: e.target.value })}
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
                  onChange={e => updateFilters({ sort: e.target.value })}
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
                className="rounded-lg bg-slate-600 px-4 py-2 font-semibold text-white hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                Clear filters
              </button>

              <div role="group" aria-label="Layout" className="flex gap-2">
                {["grid", "list"].map(option => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={view === option}
                    onClick={() => updateFilters({ view: option })}
                    className={`${viewButtonStyle} ${view === option ? "border-member bg-member" : "border-line bg-surface hover:bg-tile"}`}
                  >
                    {view === option && "✓ "}{option === "grid" ? "Grid" : "List"}
                  </button>
                ))}
              </div>

            </div>

            {team.isFull && (
              <p className="font-semibold">
                Your team is full (6 of 6). Remove a member before adding another Pokémon.
              </p>
            )}

            {status === "ready" && (
              <div aria-live="polite">

                <p className="font-semibold">
                  Found {matches.length} of {pokemonList.length} Pokémon
                </p>

                {matches.length === 0 && (
                  <p className="mt-1 text-muted">
                    No Pokémon match these filters. Try another name, or clear the filters.
                  </p>
                )}

              </div>
            )}

          </div>

          {status === "loading" && <CardSkeletons count={PAGE_SIZE} />}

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
                <div className={view === "list" ? "space-y-3" : "grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"}>
                  {visiblePokemon.map(pokemon => (
                    <PokemonCard
                      key={pokemon.id}
                      pokemon={pokemon}
                      noteCount={countNotes(pokemon.id)}
                      selected={team.memberIds.includes(pokemon.id)}
                      isCaptain={team.captainId === pokemon.id}
                      teamFull={team.isFull}
                      view={view}
                      onTeamToggle={team.toggleMember}
                    />
                  ))}
                </div>

                {pageCount > 1 && (
                  <Pagination page={currentPage} pageCount={pageCount} onPageChange={changePage} />
                )}
              </Section>
            </div>
          )}

          <Section title="Field Notebook">
            <TrainerNote roster={pokedex.allPokemon} notes={notes} setNotes={setNotes} />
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

      </div>
    </div>
  );
}