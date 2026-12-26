const HIGHEST_STAT = 255;

export default function StatBars({ stats }) {
  return (
    <ul className="space-y-3">
      {stats.map((stat) => (
        <li key={stat.name}>
          <div className="flex justify-between text-sm">
            <span>{stat.name}</span>
            <span className="font-semibold">{stat.value}</span>
          </div>

          <div aria-hidden="true" className="mt-1 h-3 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-emerald-700"
              style={{ width: `${(stat.value / HIGHEST_STAT) * 100}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}