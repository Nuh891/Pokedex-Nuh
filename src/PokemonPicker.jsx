import PokemonImage from "./PokemonImage.jsx";
import TypeBadge from "./TypeBadge.jsx";

export default function PokemonPicker({ id, label, text, onTextChange, pokemon }) {
  const isInvalid = text.trim() !== "" && !pokemon;

  return (
    <div className="min-w-0 space-y-3 rounded-xl border border-slate-300 bg-white p-4">
      <label htmlFor={id} className="block font-semibold">
        {label}
      </label>

      <input
        id={id}
        list="pokemon-names"
        value={text}
        onChange={(event) => onTextChange(event.target.value)}
        placeholder="Name or number"
        autoComplete="off"
        aria-invalid={isInvalid}
        aria-describedby={`${id}-message`}
        className="w-full rounded-lg border border-slate-400 bg-white px-3 py-2"
      />

      <p id={`${id}-message`} role="status" className="text-sm text-slate-600">
        {isInvalid && `No Pokémon matches “${text}” yet. Keep typing or choose from the list.`}
        {text.trim() === "" && "No Pokémon chosen."}
      </p>

      {pokemon && (
        <div className="space-y-2 text-center">
          <PokemonImage key={pokemon.id} pokemon={pokemon} className="mx-auto h-32 w-full" />

          <p className="text-sm text-slate-600">No. {pokemon.id}</p>
          <h2 className="text-lg font-bold">{pokemon.name}</h2>

          <div className="flex flex-wrap justify-center gap-1">
            {pokemon.types.map((type) => (
              <TypeBadge key={type} type={type} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}