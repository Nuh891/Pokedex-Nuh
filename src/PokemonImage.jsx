import { useState } from "react";

const ARTWORK_URL =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork";

// export default function PokemonImage({ pokemon, className }) {
export default function PokemonImage({ pokemon, className, alt = pokemon.name }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`flex items-center justify-center rounded-lg bg-slate-100 text-center text-sm text-slate-600 ${className}`}>
        No image
      </div>
    );
  }

  return (
    <img
      loading="lazy"
      src={`${ARTWORK_URL}/${pokemon.id}.png`}
    //   alt={pokemon.name} changed casue the pokemon name would be shown
          alt={alt}
      onError={() => setFailed(true)}
      className={`object-contain ${className}`}
    />
  );
}