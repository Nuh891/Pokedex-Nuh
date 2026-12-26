import { buttonLink } from "./linkStyles.js";

export default function Header() {
  return (
    <header className="py-10 text-center">
      <h1 className="text-4xl font-bold">
        
        Kanto & Johto Field Guide

      </h1>

      <div className="mt-6">
        <a href="#starters" className={buttonLink}>
          Browse Pokémon
        </a>
      </div>
    </header>
  );
}