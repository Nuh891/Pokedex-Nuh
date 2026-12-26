export default function QuizScore({ correctCount, incorrectCount, streak, bestScore }) {
  const items = [
    { label: "Correct", value: correctCount },
    { label: "Incorrect", value: incorrectCount },
    { label: "Streak", value: streak },
    { label: "Best score", value: bestScore },
  ];

  return (
    <dl className="grid grid-cols-2 gap-2 text-center sm:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="rounded-lg bg-slate-100 p-3">
          <dt className="text-sm text-slate-600">{item.label}</dt>
          <dd className="text-lg font-semibold">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}