

import { buttonLink } from "./linkStyles.js";

function scrollToPokemon() {
  document.getElementById("starters").scrollIntoView();
}

export default function Header() {
  return (
    <div className="py-10 text-center">
      <h1 className="text-4xl font-bold">
        
        Pokémon Field Guide

      </h1>

      <div className="mt-6">
        <button type="button" onClick={scrollToPokemon} className={buttonLink}>
          Browse Pokémon
        </button>
      </div>
    </div>
  );
}