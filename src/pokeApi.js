import { describeEvolution } from "./evolutionText.js";

const API_URL = "https://pokeapi.co/api/v2";



export const POKEMON_COUNT = 1025;
// export the variable pokemon count so other files can use it

export const TYPE_NAMES = [
  "Normal", "Fire", "Water", "Electric", "Grass", "Ice",
  "Fighting", "Poison", "Ground", "Flying", "Psychic", "Bug",
  "Rock", "Ghost", "Dragon", "Dark", "Steel", "Fairy",
];

const REQUEST_TIMEOUT = 10000;

const specialNames = {
  "nidoran-f": "Nidoran♀",
  "nidoran-m": "Nidoran♂",
  "farfetchd": "Farfetch'd",
  "sirfetchd": "Sirfetch'd",
  "mr-mime": "Mr. Mime",
  "mime-jr": "Mime Jr.",
  "mr-rime": "Mr. Rime",
  "ho-oh": "Ho-Oh",
  "porygon-z": "Porygon-Z",
  "flabebe": "Flabébé",
  "type-null": "Type: Null",
  "jangmo-o": "Jangmo-o",
  "hakamo-o": "Hakamo-o",
  "kommo-o": "Kommo-o",
  "wo-chien": "Wo-Chien",
  "chien-pao": "Chien-Pao",
  "ting-lu": "Ting-Lu",
  "chi-yu": "Chi-Yu",
};

const savedResponses = {};

async function getJson(path, signal) {
  if (savedResponses[path]) {
    return savedResponses[path];
  }

  const response = await fetch(`${API_URL}${path}`, {
    signal: AbortSignal.any([signal, AbortSignal.timeout(REQUEST_TIMEOUT)]),
  });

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

function formatWords(text) {
  return text
    .split("-")
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}

function formatName(name) {
  return specialNames[name] ?? formatWords(name);
}

function getType(typeName, signal) {
  return getJson(`/type/${typeName.toLowerCase()}/`, signal);
}

export async function getPokemonList(signal) {
  const [list, ...typeResponses] = await Promise.all([
    getJson(`/pokemon-species?limit=${POKEMON_COUNT}`, signal),
    ...TYPE_NAMES.map((typeName) => getType(typeName, signal)),
  ]);

  const pokemonList = list.results.map((item) => ({
    id: getIdFromUrl(item.url),
    name: formatName(item.name),
    types: [],
  }));

  typeResponses.forEach((typeData) => {
    typeData.pokemon.forEach((entry) => {
      const pokemon = pokemonList[getIdFromUrl(entry.pokemon.url) - 1];

      if (pokemon) {
        pokemon.types[entry.slot - 1] = formatWords(typeData.name);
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

const shortStatNames = {
  "hp": "HP",
  "attack": "Attack",
  "defense": "Defense",
  "special-attack": "Sp. Atk",
  "special-defense": "Sp. Def",
  "speed": "Speed",
};

export async function getPokemon(id, signal) {
  const data = await getJson(`/pokemon/${id}/`, signal);

  const stats = data.stats.map((entry) => ({
    name: statNames[entry.stat.name],
    shortName: shortStatNames[entry.stat.name],
    value: entry.base_stat,
  }));

  return {
    id: data.id,
    name: formatName(data.species.name),
    types: data.types.map((entry) => formatWords(entry.type.name)),
    height: data.height / 10,
    weight: data.weight / 10,
    baseExperience: data.base_experience,
    abilities: data.abilities.map((entry) => ({
      name: formatWords(entry.ability.name),
      isHidden: entry.is_hidden,
    })),
    stats,
    statTotal: stats.reduce((total, stat) => total + stat.value, 0),
  };
}

// The species tells us which evolution chain the Pokémon belongs to, and then we ask for that chain eveeeelution
export async function getEvolutionStages(id, signal) {
  const species = await getJson(`/pokemon-species/${id}/`, signal);
  const chainId = getIdFromUrl(species.evolution_chain.url);
  const evolution = await getJson(`/evolution-chain/${chainId}/`, signal);

  const stages = [];
  let currentStage = [evolution.chain];

  while (currentStage.length > 0) {
    stages.push(
      currentStage.map((item) => ({
        id: getIdFromUrl(item.species.url),
        name: formatName(item.species.name),
        requirement: describeEvolution(item.evolution_details),
      }))
    );
    currentStage = currentStage.flatMap((item) => item.evolves_to);
  }

  return stages;
}

const eggGroupNames = {
  "ground": "Field",
  "plant": "Grass",
  "humanshape": "Human-Like",
  "indeterminate": "Amorphous",
  "no-eggs": "Undiscovered",
  "water1": "Water 1",
  "water2": "Water 2",
  "water3": "Water 3",
};

function getDescription(species) {
  const entry = species.flavor_text_entries.findLast(
    (item) => item.language.name === "en"
  );

  return entry ? entry.flavor_text.replace(/\s+/g, " ") : "No description available.";
}

export async function getSpeciesFacts(id, signal) {
  const species = await getJson(`/pokemon-species/${id}/`, signal);

  return {
    description: getDescription(species),
    habitat: species.habitat ? formatWords(species.habitat.name) : "Unknown",
    eggGroups: species.egg_groups.map(
      (group) => eggGroupNames[group.name] ?? formatWords(group.name)
    ),
    growthRate: species.growth_rate ? formatWords(species.growth_rate.name) : "Unknown",
    captureRate: species.capture_rate,
    baseHappiness: species.base_happiness ?? "Unknown",
  };
}
