import FactList from "./FactList.jsx";
import StatBars from "./StatBars.jsx";
import StatRadar from "./StatRadar.jsx";

export default function PokemonFacts({ pokemon, habitat }) {
  return (
    <div className="space-y-6">
      <FactList
        facts={[
          { label: "Height", value: `${pokemon.height} m` },
          { label: "Weight", value: `${pokemon.weight} kg` },
          { label: "Habitat", value: habitat },
          { label: "Base experience", value: pokemon.baseExperience ?? "Unknown" },
        ]}
      />

      <section className="space-y-2">
        <h2 className="text-2xl font-bold">Abilities</h2>

        <ul className="list-inside list-disc">
          {pokemon.abilities.map((ability) => (
            <li key={`${ability.name}-${ability.isHidden}`}>
              {ability.name}
              {ability.isHidden && " (hidden ability)"}
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-2xl font-bold">Base stats</h2>

        <StatRadar
          stats={pokemon.stats.map((stat) => ({ ...stat, firstValue: stat.value }))}
          firstName={pokemon.name}
        />

        <StatBars stats={pokemon.stats} />

        <p className="flex justify-between border-t border-line pt-2 font-bold">
          <span>Base stat total</span>
          <span>{pokemon.statTotal}</span>
        </p>
      </section>
    </div>
  );
}
