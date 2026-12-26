import { useEffect, useRef } from "react";

const buttonStyle =
  "rounded-lg px-3 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700";

export default function ReplaceMember({ pending, members, onReplace, onCancel }) {
  const boxRef = useRef(null);

  useEffect(() => {
    boxRef.current.focus({ preventScroll: true });
    boxRef.current.scrollIntoView({ block: "center" });
  }, []);

  return (
    <div
      ref={boxRef}
      tabIndex={-1}
      role="alert"
      className="space-y-2 rounded-lg border-2 border-amber-500 bg-amber-50 p-3"
    >
      <p className="font-semibold">
        {pending.name} is waiting to join. Your team is full. Choose a member to replace:
      </p>

      <div className="flex flex-wrap gap-2">
        {members.map((pokemon) => (
          <button
            key={pokemon.id}
            type="button"
            onClick={() => onReplace(pokemon.id)}
            className={`${buttonStyle} bg-amber-700 text-white hover:bg-amber-900`}
          >
            Replace {pokemon.name}
          </button>
        ))}

        <button
          type="button"
          onClick={onCancel}
          className={`${buttonStyle} bg-slate-200 hover:bg-slate-300`}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}