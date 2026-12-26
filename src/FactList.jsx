export default function FactList({ facts }) {
  return (
    <dl className="grid grid-cols-1 gap-2 text-center sm:grid-cols-2">
      {facts.map((fact) => (
        <div key={fact.label} className="rounded-lg bg-tile p-3">
          <dt className="text-sm text-muted">{fact.label}</dt>
          <dd className="text-lg font-semibold">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}
