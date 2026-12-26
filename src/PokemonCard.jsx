

import { useState } from "react";
import PokemonDetails from "./PokemonDetails.jsx";

import TypeBadge from "./TypeBadge.jsx";
import { roster } from "./pokemon.js";

import { Link } from "react-router";
import PokemonImage from "./PokemonImage.jsx";
import StatTotal from "./StatTotal.jsx";


// const defaultColour = "bg-slate-200 text-slate-900";
// const badgeColours = {
//   Grass: "bg-emerald-100 text-emerald-900",
//   Fire: "bg-red-100 text-red-900",
//   Water: "bg-blue-100 text-blue-900",
// };

  // const description = roster.find((item) => item.id === pokemon.id)?.description;


const buttonStyle =
  "inline-flex min-h-11 items-center rounded-lg px-3 py-2 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600";

export default function PokemonCard({
  pokemon,
  noteCount = 0,
  selected,
  isCaptain = false,
  teamFull = false,
  view = "grid",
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
  const isList = view === "list";
  const cannotAdd = teamFull && !selected;
  const cardColour = selected

    ? "border-member bg-member"
    : "border-line bg-surface";

  return (

    <article className={`rounded-xl border-2 p-4 ${cardColour} ${isList ? "sm:flex sm:gap-6" : ""}`}>
      {/* <img         loading="lazy"
        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`}
        alt={pokemon.name}
        className="mx-auto h-40 w-40 object-contain"
      /> */}

          <PokemonImage pokemon={pokemon} className={isList ? "mx-auto h-24 w-24 shrink-0 sm:mx-0" : "mx-auto h-40 w-40"} />

      <div className="min-w-0 grow">

      <p className="text-sm text-muted">No. {pokemon.id}</p>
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




      <div className="mt-3">
        <StatTotal id={pokemon.id} />
      </div>

      <p className="text-sm font-semibold">
        {selected ? "✓ On your team" : cannotAdd ? "Team full" : "Not selected"}
      </p>
      <p className="text-sm text-muted">
        Notes: {noteCount}
      </p>



      <div className="mt-3 flex flex-wrap gap-2">
       <button
          type="button"
          onClick={() => onTeamToggle(pokemon.id)}
          disabled={cannotAdd}
          aria-label={selected ? `Remove ${pokemon.name} from team` : `Add ${pokemon.name} to team`}
          className={`${buttonStyle} bg-emerald-700 enabled:hover:bg-emerald-900`}
        >
          {selected ? "Remove from team" : cannotAdd ? "Team full" : "Add to team"}
        </button>

        <button type="button" aria-expanded={showDetails}
          aria-label={`${showDetails ? "Hide" : "Show"} details for ${pokemon.name}`} onClick={toggleDetails}
          className={`${buttonStyle} bg-slate-600 hover:bg-slate-800`}>
          {showDetails ? "Hide details" : "Show details"}
        </button>

        <Link
          to={`/pokemon/${pokemon.id}`}
          aria-label={`Open ${pokemon.name} page`}
          className={`${buttonStyle} bg-blue-700 hover:bg-blue-900`}
        >
          Open page
        </Link>
      </div>





      {showDetails && (
        <div className="mt-4 border-t border-line pt-4">

                {description && <p className="text-muted">{description}</p>}

          <PokemonDetails key={pokemon.id} id={pokemon.id} />

          <p className="mt-3 font-semibold">Training level: {level} / 5</p>

          <div className="mt-2 flex flex-wrap gap-2">

            <button type="button" onClick={lowerLevel} disabled={level === 1} aria-label="Lower level"
              className={`${buttonStyle} bg-red-600 enabled:hover:bg-red-800`}>
              −1

            </button>

            <button type="button" onClick={raiseLevel} disabled={level === 5} aria-label="Raise level"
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
      </div>
    </article>
  );
}