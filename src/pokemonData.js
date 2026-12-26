import { getEvolutionStages, getPokemon, getSpeciesFacts } from "./pokeApi.js";
import classroomPokemon from "./classroom-pokemon.json";

export const CLASSROOM_POKEMON = classroomPokemon;

export function findClassroomPokemon(id) {
  return CLASSROOM_POKEMON.find((pokemon) => pokemon.id === id);
}

async function loadWithClassroomCopy(id, source, signal, requestLive) {
  const classroomCopy = findClassroomPokemon(id);

  if (classroomCopy && source === "sample") {
    return classroomCopy;
  }

  try {
    return await requestLive(id, signal);
  } catch (error) {
    if (classroomCopy && !signal.aborted) {
      return classroomCopy;
    }

    throw error;
  }
}

export function loadPokemon(id, source, signal) {
  return loadWithClassroomCopy(id, source, signal, getPokemon);
}

export function loadSpeciesFacts(id, source, signal) {
  return loadWithClassroomCopy(id, source, signal, getSpeciesFacts);
}

export async function loadEvolutionStages(id, source, signal) {
  const result = await loadWithClassroomCopy(id, source, signal, getEvolutionStages);
  return result.evolutionStages ?? result;
}
