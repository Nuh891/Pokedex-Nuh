import { useState } from "react";
import { findClassroomPokemon } from "./pokemonData.js";

const ARTWORK_URL =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork";

// export default function PokemonImage({ pokemon, className }) {
export default function PokemonImage({ pokemon, className, alt = pokemon.name }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`flex items-center justify-center rounded-lg bg-tile text-center text-sm text-muted ${className}`}>
        No image
      </div>
    );
  }

  const imageUrl = findClassroomPokemon(pokemon.id)
    ? `/pokemon/${pokemon.id}.webp`
    : `${ARTWORK_URL}/${pokemon.id}.png`;

  return (
    <img
      loading="lazy"
      src={imageUrl}
    //   alt={pokemon.name} changed casue the pokemon name would be shown
      alt={alt}
      onError={() => setFailed(true)}
      className={`object-contain ${className}`}
    />
  );
}
