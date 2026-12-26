

import { useState } from "react";
import PokemonDetails from "./PokemonDetails.jsx";

import TypeBadge from "./TypeBadge.jsx";
import { roster } from "./pokemon.js";

import { Link } from "react-router";
import PokemonImage from "./PokemonImage.jsx";


// const defaultColour = "bg-slate-200 text-slate-900";
// const badgeColours = {
//   Grass: "bg-emerald-100 text-emerald-900",
//   Fire: "bg-red-100 text-red-900",
//   Water: "bg-blue-100 text-blue-900",
// };

  // const description = roster.find((item) => item.id === pokemon.id)?.description;


const buttonStyle =
  "rounded-lg px-3 py-2 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600";

export default function PokemonCard({
  pokemon,
  noteCount = 0,
  selected,
  isCaptain = false,
  isWaiting = false,
  teamLocked = false,
  onTeamToggle,
}) {
  //const [selected, setSelected] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [level, setLevel] = useState(1);


  // function toggleSelected() {
  //   setSelected(previous => !previous);
  // }

  function toggleDetails() {
    setShowDetails(previous => !previous);
  }

  function raiseLevel() {
    setLevel(previousLevel => previousLevel + 1);
  }

  function lowerLevel() {
    setLevel(previousLevel => previousLevel - 1);
  }

  function resetLevel() {
    setLevel(1);
  }

  // const badgeColour = badgeColours[pokemon.type] ?? defaultColour;
  const description = roster.find((item) => item.id === pokemon.id)?.description;
  const cardColour = selected

    ? "border-emerald-700 bg-emerald-50"
    : "border-slate-300 bg-white";

  return (

    <article className={`rounded-xl border-2 p-4 ${cardColour}`}>
      {/* <img         loading="lazy"
        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`}
        alt={pokemon.name}
        className="mx-auto h-40 w-40 object-contain"
      /> */}

          <PokemonImage pokemon={pokemon} className="mx-auto h-40 w-40" />

      <p className="text-sm text-slate-600">No. {pokemon.id}</p>
              <h3 className="text-lg font-bold">{pokemon.name}</h3>
      
      
      {isCaptain && (
        <span className="mr-2 mt-2 inline-block rounded-full bg-amber-400 px-2 py-1 text-xs font-bold text-slate-900">
          Captain
        </span>
      )}


      {/* <span className={`mt-2 inline-block rounded-full px-2 py-1 text-xs ${badgeColour}`}>
        {pokemon.type}
      </span> */}

      <div className="mt-2 flex flex-wrap gap-1">
        {pokemon.types.map((type) => (
          <TypeBadge key={type} type={type} />
        ))}
      </div>




      <p className="mt-3 text-sm font-semibold">
        {selected
          ? "On your team"
          : isWaiting
            ? "Waiting to join"
            : "Not selected"}
      </p>
      <p className="text-sm text-slate-600">
        Notes: {noteCount}
      </p>



      <div className="mt-3 flex flex-wrap gap-2">
       <button
          type="button"
          aria-pressed={selected}
          onClick={() => onTeamToggle(pokemon.id)}
          disabled={teamLocked}
          className={`${buttonStyle} bg-emerald-700 hover:bg-emerald-900`}
        >
          {selected ? "Remove from team" : "Add to team"}
        </button>

        <button type="button" aria-expanded={showDetails} onClick={toggleDetails}
          className={`${buttonStyle} bg-slate-600 hover:bg-slate-800`}>
          {showDetails ? "Hide details" : "Show details"}
        </button>

        <Link
          to={`/pokemon/${pokemon.id}`}
          className={`${buttonStyle} bg-blue-700 hover:bg-blue-900`}
        >
          Open page
        </Link>
      </div>





      {showDetails && (
        <div className="mt-4 border-t border-slate-300 pt-4">

                {description && <p className="text-slate-600">{description}</p>}

          <PokemonDetails key={pokemon.id} id={pokemon.id} />

          <p className="mt-3 font-semibold">Training level: {level} / 5</p>

          <div className="mt-2 flex flex-wrap gap-2">

            <button type="button" onClick={lowerLevel} disabled={level === 1}
              className={`${buttonStyle} bg-red-600 enabled:hover:bg-red-800`}>
              −1

            </button>

            <button type="button" onClick={raiseLevel} disabled={level === 5}
              className={`${buttonStyle} bg-emerald-700 enabled:hover:bg-emerald-900`}>
              +1
            </button>


            <button type="button" onClick={resetLevel}
              className={`${buttonStyle} bg-slate-600 hover:bg-slate-800`}>
              Reset level
            </button>


          </div>
        </div>
      )}
    </article>
  );
}