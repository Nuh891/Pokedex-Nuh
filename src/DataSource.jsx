const buttonStyle =
  "rounded-lg border-2 px-3 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

function getButtonColour(isActive) {
  return isActive ? "border-member bg-member" : "border-line bg-surface hover:bg-tile";
}

export default function DataSource({ source, isFallback, onChoose }) {
  return (
    <div className="space-y-3">
      <div role="group" aria-label="Data source" className="flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={source === "live"}
          onClick={() => onChoose("live")}
          className={`${buttonStyle} ${getButtonColour(source === "live")}`}
        >
          {source === "live" && "✓ "}Live data
        </button>

        <button
          type="button"
          aria-pressed={source === "sample"}
          onClick={() => onChoose("sample")}
          className={`${buttonStyle} ${getButtonColour(source === "sample")}`}
        >
          {source === "sample" && "✓ "}Classroom sample
        </button>
      </div>

      {source === "sample" && (
        <p role="status" className="rounded-lg border-2 border-amber-500 bg-amber-50 p-3 font-semibold text-slate-900">
          {isFallback
            ? "Live data could not be loaded, so you are seeing the classroom sample of 25 Pokémon. Choose Live data to try again."
            : "You are seeing the classroom sample of 25 Pokémon."}
        </p>
      )}
    </div>
  );
}
