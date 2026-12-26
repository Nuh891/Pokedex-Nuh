
import { buttonLink } from "./linkStyles.js";

export default function PokedexStatus({ status, retry }) {
  if (status === "loading") {
    return (
      <p role="status" className="text-slate-600">
        Loading Pokémon…
      </p>
    );
  }

  if (status === "error") {
    return (
      <div className="space-y-3">
        <p role="alert" className="font-semibold text-red-700">
          Could not load the Pokémon list.
        </p>

        <button type="button" onClick={retry} className={buttonLink}>
          Try again
        </button>
      </div>
    );
  }

  return null;
}