export default function CardSkeletons({ count }) {
  return (
    <div>
      <p role="status" className="font-semibold">
        Loading Pokémon…
      </p>

      <div
        aria-hidden="true"
        className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {Array.from({ length: count }, (_, index) => (
          <div key={index} className="animate-pulse space-y-3 rounded-xl border-2 border-line p-4">
            <div className="mx-auto h-40 w-40 rounded-full bg-tile" />
            <div className="h-4 w-16 rounded bg-tile" />
            <div className="h-6 w-32 rounded bg-tile" />
            <div className="h-11 w-full rounded bg-tile" />
          </div>
        ))}
      </div>
    </div>
  );
}
