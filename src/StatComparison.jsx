import StatRadar from "./StatRadar.jsx";

const HIGHEST_STAT = 255;

function StatValue({ value, isHigher }) {
  return (
    <span className={`w-20 shrink-0 rounded px-1 text-center text-sm ${isHigher ? "bg-good font-bold text-good" : ""}`}>
      {value}
      {isHigher && " ▲"}
      {isHigher && <span className="sr-only"> higher</span>}
    </span>
  );
}

function StatBar({ value, isHigher, side }) {
  return (
    <span aria-hidden="true" className={`flex h-3 grow overflow-hidden rounded-full bg-tile ${side === "left" ? "justify-end" : ""}`}>
      <span
        className={`h-full rounded-full ${side === "left" ? "bg-lens" : "bg-stat"} ${isHigher ? "" : "opacity-50"}`}
        style={{ width: `${(value / HIGHEST_STAT) * 100}%` }}
      />
    </span>
  );
}

function getTotalSentence(first, second) {
  const difference = first.statTotal - second.statTotal;

  if (difference === 0) {
    return `It is a tie: both have a base stat total of ${first.statTotal}.`;
  }

  const winner = difference > 0 ? first : second;
  return `${winner.name} has the higher base stat total, by ${Math.abs(difference)}.`;
}

export default function StatComparison({ first, second }) {
  const stats = first.stats.map((stat, index) => ({
    name: stat.name,
    shortName: stat.shortName,
    firstValue: stat.value,
    secondValue: second.stats[index].value,
  }));

  const firstWinsTotal = first.statTotal > second.statTotal;
  const secondWinsTotal = second.statTotal > first.statTotal;

  return (
    <section className="space-y-4 rounded-xl border border-line p-4">
      <h2 className="text-2xl font-bold">Base stats</h2>

      <StatRadar stats={stats} firstName={first.name} secondName={second.name} />

      <div className="flex justify-between font-bold">
        <span>{first.name}</span>
        <span>{second.name}</span>
      </div>

      <ul className="space-y-4">
        {stats.map((stat) => {
          const firstIsHigher = stat.firstValue > stat.secondValue;
          const secondIsHigher = stat.secondValue > stat.firstValue;

          return (
            <li key={stat.name}>
              <p className="text-center text-sm font-semibold">
                {stat.name}
                {!firstIsHigher && !secondIsHigher && " (tie)"}
              </p>

              <div className="mt-1 flex items-center gap-2">
                <StatValue value={stat.firstValue} isHigher={firstIsHigher} />
                <StatBar value={stat.firstValue} isHigher={firstIsHigher} side="left" />
                <StatBar value={stat.secondValue} isHigher={secondIsHigher} side="right" />
                <StatValue value={stat.secondValue} isHigher={secondIsHigher} />
              </div>
            </li>
          );
        })}
      </ul>

      <div className="flex items-center justify-between border-t border-line pt-4 font-bold">
        <StatValue value={first.statTotal} isHigher={firstWinsTotal} />
        <span>Total</span>
        <StatValue value={second.statTotal} isHigher={secondWinsTotal} />
      </div>

      <p role="status" className="text-center font-semibold">
        {getTotalSentence(first, second)}
      </p>
    </section>
  );
}
