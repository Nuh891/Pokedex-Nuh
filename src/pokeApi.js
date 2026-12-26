const API_URL = "https://pokeapi.co/api/v2";



export const POKEMON_COUNT = 251;
// export the variable pokemon count so other files can use it

export const TYPE_NAMES = [
  "Normal", "Fire", "Water", "Electric", "Grass", "Ice",
  "Fighting", "Poison", "Ground", "Flying", "Psychic", "Bug",
  "Rock", "Ghost", "Dragon", "Dark", "Steel", "Fairy",
];

const specialNames = {
  "nidoran-f": "Nidoran♀",
  "nidoran-m": "Nidoran♂",
  "mr-mime": "Mr. Mime",
  "farfetchd": "Farfetch'd",
  "ho-oh": "Ho-Oh",
};

const savedResponses = {};

async function getJson(path) {
  if (savedResponses[path]) {
    return savedResponses[path];
  }

  const response = await fetch(`${API_URL}${path}`);

  if (!response.ok) {
    throw new Error(`PokéAPI request failed: ${response.status}`);
  }

  const data = await response.json();
  savedResponses[path] = data;
  return data;
}

function getIdFromUrl(url) {
  return Number(url.split("/").at(-2));
}

function formatName(name) {
  return specialNames[name] ?? name[0].toUpperCase() + name.slice(1);
}

export function getType(typeName) {
  return getJson(`/type/${typeName.toLowerCase()}/`);
}

export async function getPokemonList() {
  const list = await getJson(`/pokemon?limit=${POKEMON_COUNT}`);
  const typeResponses = await Promise.all(TYPE_NAMES.map(getType));

  const pokemonList = list.results.map((item) => ({
    id: getIdFromUrl(item.url),
    name: formatName(item.name),
    types: [],
  }));

  typeResponses.forEach((typeData) => {
    typeData.pokemon.forEach((entry) => {
      const id = getIdFromUrl(entry.pokemon.url);
      const pokemon = pokemonList.find((item) => item.id === id);

      if (pokemon) {
        pokemon.types[entry.slot - 1] = formatName(typeData.name);
      }
    });
  });

  return pokemonList;
}


const statNames = {
  "hp": "HP",
  "attack": "Attack",
  "defense": "Defense",
  "special-attack": "Special Attack",
  "special-defense": "Special Defense",
  "speed": "Speed",
};

function formatWords(text) {
  return text.split("-").map(formatName).join(" ");
}

export async function getPokemon(id) {
  const data = await getJson(`/pokemon/${id}/`);

  return {
    height: data.height / 10,
    weight: data.weight / 10,
    baseExperience: data.base_experience,
    abilities: data.abilities.map((entry) => ({
      name: formatWords(entry.ability.name),
      isHidden: entry.is_hidden,
    })),
    stats: data.stats.map((entry) => ({
      name: statNames[entry.stat.name],
      value: entry.base_stat,
    })),
  };
}


// The species tells us which evolution chain the Pokémon belongs to, and then we ask for that chain eveeeelution
export async function getEvolutionStages(id) {
  const species = await getJson(`/pokemon-species/${id}/`);
  const chainId = getIdFromUrl(species.evolution_chain.url);
  const evolution = await getJson(`/evolution-chain/${chainId}/`);

  const stages = [];
  let currentStage = [evolution.chain];

  while (currentStage.length > 0) {
    const ids = currentStage.map((item) => getIdFromUrl(item.species.url));
    stages.push(ids.filter((pokemonId) => pokemonId <= POKEMON_COUNT));
    currentStage = currentStage.flatMap((item) => item.evolves_to);
  }

  return stages.filter((stage) => stage.length > 0);
}