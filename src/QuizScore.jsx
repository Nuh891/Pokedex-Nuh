export default function QuizScore({ correctCount, incorrectCount, streak, bestStreak, bestScore }) {
  const items = [
    { label: "Correct", value: correctCount },
    { label: "Incorrect", value: incorrectCount },
    { label: "Streak", value: streak },
    { label: "Best streak", value: bestStreak },
    { label: "Best score", value: bestScore },
  ];

  return (
    <dl className="grid grid-cols-2 gap-2 text-center sm:grid-cols-5">
      {items.map((item) => (
        <div key={item.label} className="rounded-lg bg-tile p-3">
          <dt className="text-sm text-muted">{item.label}</dt>
          <dd className="text-lg font-semibold">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}