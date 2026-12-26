import { useState } from "react";
import { useOutletContext } from "react-router";
import PageShell from "./PageShell.jsx";
import PokedexStatus from "./PokedexStatus.jsx";
import PokemonPicker from "./PokemonPicker.jsx";
import StatComparison from "./StatComparison.jsx";

function findPokemon(pokemonList, text) {
  const search = text.trim().toLowerCase();

  return pokemonList.find(
    (pokemon) => pokemon.name.toLowerCase() === search || String(pokemon.id) === search
  );
}

export default function ComparePage() {
  const { pokedex } = useOutletContext();
  const { pokemonList, status, retry } = pokedex;

  const [firstText, setFirstText] = useState("");
  const [secondText, setSecondText] = useState("");

  const first = findPokemon(pokemonList, firstText);
  const second = findPokemon(pokemonList, secondText);

  function swapPokemon() {
    setFirstText(secondText);
    setSecondText(firstText);
  }

  return (
    <PageShell>
      <h1 className="text-4xl font-bold">
        Compare Pokémon
      </h1>

      <PokedexStatus status={status} retry={retry} />

      {status === "ready" && (
        <>
          <datalist id="pokemon-names">
            {pokemonList.map((pokemon) => (
              <option key={pokemon.id} value={pokemon.name} />
            ))}
          </datalist>

          <div className="grid grid-cols-2 gap-3 sm:gap-6">
            <PokemonPicker
              id="first-pokemon"
              label="First Pokémon"
              text={firstText}
              onTextChange={setFirstText}
              pokemon={first}
            />

            <PokemonPicker
              id="second-pokemon"
              label="Second Pokémon"
              text={secondText}
              onTextChange={setSecondText}
              pokemon={second}
            />
          </div>

          <div className="text-center">
            <button
              type="button"
              onClick={swapPokemon}
              disabled={firstText === "" && secondText === ""}
              className="rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white enabled:hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600"
            >
              Swap positions
            </button>
          </div>

          {first && second ? (
            <StatComparison
              key={`${first.id}-${second.id}`}
              first={first}
              second={second}
            />
          ) : (
            <p className="text-center text-slate-600">
              Choose two Pokémon to compare their stats.
            </p>
          )}
        </>
      )}
    </PageShell>
  );
}