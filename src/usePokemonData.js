import { useCallback } from "react";
import { useApp } from "./AppContext.js";
import { loadPokemon } from "./pokemonData.js";
import useRequest from "./useRequest.js";

export default function usePokemonData(id) {
  const { source } = useApp().pokedex;

  const request = useCallback(
    async (signal) => (id === null ? null : loadPokemon(id, source, signal)),
    [id, source]
  );

  return useRequest(request);
}
