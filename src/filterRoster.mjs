export function filterRoster(roster, query, type) {
  const text = query.trim().toLowerCase();
  const number = Number(text.replace("#", ""));

  return roster.filter(pokemon => {
    const nameMatches = pokemon.name.toLowerCase().includes(text);
    const numberMatches = pokemon.id === number;
    const typeMatches = type === "All" || pokemon.types.includes(type);
    return (nameMatches || numberMatches) && typeMatches;
  });
}

export function sortRoster(pokemonList, sortBy) {
  const copy = [...pokemonList];
  if (sortBy === "name") {
    return copy.sort((a, b) => a.name.localeCompare(b.name));
  }
  if (sortBy === "name-desc") {
    return copy.sort((a, b) => b.name.localeCompare(a.name));
  }
  if (sortBy === "number-desc") {
    return copy.sort((a, b) => b.id - a.id);
  }
  return copy.sort((a, b) => a.id - b.id);
}