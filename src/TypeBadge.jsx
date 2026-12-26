const badgeColours = {
  Normal: "bg-stone-200 text-stone-900",
  Fire: "bg-red-100 text-red-900",
  Water: "bg-blue-100 text-blue-900",
  Electric: "bg-yellow-200 text-yellow-900",
  Grass: "bg-emerald-100 text-emerald-900",
  Ice: "bg-cyan-100 text-cyan-900",
  Fighting: "bg-orange-200 text-orange-900",
  Poison: "bg-purple-100 text-purple-900",
  Ground: "bg-amber-200 text-amber-900",
  Flying: "bg-sky-100 text-sky-900",
  Psychic: "bg-pink-100 text-pink-900",
  Bug: "bg-lime-200 text-lime-900",
  Rock: "bg-stone-300 text-stone-900",
  Ghost: "bg-violet-200 text-violet-900",
  Dragon: "bg-indigo-200 text-indigo-900",
  Dark: "bg-slate-700 text-white",
  Steel: "bg-slate-300 text-slate-900",
  Fairy: "bg-fuchsia-100 text-fuchsia-900",
};

export default function TypeBadge({ type }) {
  return (
    <span className={`inline-block rounded-full px-2 py-1 text-xs ${badgeColours[type]}`}>
      {type}
    </span>
  );
}