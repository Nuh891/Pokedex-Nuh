import { useEffect, useState } from "react";
import { getPokemonList } from "./pokeApi.js";
import { CLASSROOM_POKEMON, findClassroomPokemon } from "./pokemonData.js";

export default function usePokemonList() {
  const [liveList, setLiveList] = useState(null);
  const [liveFailed, setLiveFailed] = useState(false);
  const [choice, setChoice] = useState("live");
  const [attempt, setAttempt] = useState(1);

  useEffect(() => {
    const controller = new AbortController();

    async function loadList() {
      try {
        const list = await getPokemonList(controller.signal);

        if (!controller.signal.aborted) {
          setLiveList(list);
        }
      } catch {
        if (!controller.signal.aborted) {
          setLiveFailed(true);
        }
      }
    }

    loadList();

    return () => controller.abort();
  }, [attempt]);

  const source = choice === "sample" || liveFailed ? "sample" : "live";
  const pokemonList = source === "sample" ? CLASSROOM_POKEMON : liveList ?? [];
  const status = source === "live" && !liveList ? "loading" : "ready";

  function chooseSource(nextSource) {
    setChoice(nextSource);

    if (nextSource === "live" && liveFailed) {
      setLiveFailed(false);
      setAttempt((previous) => previous + 1);
    }
  }

  function findPokemon(id) {
    return (
      liveList?.[id - 1] ??
      findClassroomPokemon(id) ?? { id, name: `Pokémon ${id}`, types: [] }
    );
  }

  return {
    pokemonList,
    allPokemon: liveList ?? CLASSROOM_POKEMON,
    status,
    source,
    isFallback: liveFailed && choice === "live",
    chooseSource,
    findPokemon,
  };
}
