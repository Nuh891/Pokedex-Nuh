import { useEffect, useState } from "react";
import { getPokemonList } from "./pokeApi.js";

export default function usePokemonList() {
  const [pokemonList, setPokemonList] = useState([]);
  const [status, setStatus] = useState("loading");
  const [attempt, setAttempt] = useState(1);

  useEffect(() => {
    let ignore = false;

    async function loadList() {
      try {
        const list = await getPokemonList();

        if (!ignore) {
          setPokemonList(list);
          setStatus("ready");
        }
      } catch {
        if (!ignore) {
          setStatus("error");
        }
      }
    }

    loadList();

    return () => {
      ignore = true;
    };
  }, [attempt]);

  function retry() {
    setStatus("loading");
    setAttempt((previous) => previous + 1);
  }

  return { pokemonList, status, retry };
}