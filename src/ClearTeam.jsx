import { useState } from "react";

const buttonStyle =
  "rounded-lg px-3 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:cursor-not-allowed disabled:opacity-50";

export default function ClearTeam({ isEmpty, onClear }) {
  const [isAsking, setIsAsking] = useState(false);

  function clearTeam() {
    onClear();
    setIsAsking(false);
  }

  if (isAsking && !isEmpty) {
    return (
      <div role="group" aria-label="Confirm clearing your team" className="flex flex-wrap items-center gap-2">
        <p role="alert" className="font-semibold">
          Remove every Pokémon from your team?
        </p>

        <button type="button" autoFocus onClick={() => setIsAsking(false)}
          className={`${buttonStyle} bg-tile hover:bg-line`}>
          Keep team
        </button>

        <button type="button" onClick={clearTeam}
          className={`${buttonStyle} bg-red-600 text-white hover:bg-red-800`}>
          Yes, clear team
        </button>
      </div>
    );
  }

  return (
    <button type="button" onClick={() => setIsAsking(true)} disabled={isEmpty}
      className={`${buttonStyle} bg-slate-600 text-white hover:bg-slate-800`}>
      Clear team
    </button>
  );
}
