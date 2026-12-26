import {
  Legend,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
} from "recharts";

const SMALLEST_SCALE = 150;

export default function StatRadar({ stats, firstName, secondName }) {
  const values = stats.flatMap((stat) => [stat.firstValue, stat.secondValue ?? 0]);
  const scale = Math.max(SMALLEST_SCALE, ...values);
  const rings = [0, 0.25, 0.5, 0.75, 1].map((part) => part * scale);

  const label = secondName
    ? `Radar chart comparing the base stats of ${firstName} and ${secondName}`
    : `Radar chart of the base stats of ${firstName}`;

  return (
    <div role="img" aria-label={label}>
      <RadarChart
        responsive
        data={stats}
        outerRadius="78%"
        accessibilityLayer={false}
        style={{ width: "100%", maxWidth: "420px", aspectRatio: 1.2, margin: "0 auto" }}
      >
        <PolarGrid stroke="#94a3b8" />
        <PolarAngleAxis dataKey="shortName" tick={{ fill: "var(--text-main)", fontSize: 13 }} />
        <PolarRadiusAxis domain={[0, scale]} ticks={rings} tick={false} axisLine={false} />

        <Radar
          name={firstName}
          dataKey="firstValue"
          stroke="var(--accent-blue)"
          strokeWidth={2}
          fill="var(--accent-blue)"
          fillOpacity={0.5}
          isAnimationActive={false}
        />

        {secondName && (
          <Radar
            name={secondName}
            dataKey="secondValue"
            stroke="var(--stat-bar)"
            strokeWidth={2}
            fill="var(--stat-bar)"
            fillOpacity={0.3}
            isAnimationActive={false}
          />
        )}

        {secondName && (
          <Legend itemSorter={null} formatter={(name) => <span className="text-main">{name}</span>} />
        )}
      </RadarChart>
    </div>
  );
}
