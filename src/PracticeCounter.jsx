import { useState } from "react";

const buttonStyle =
  "rounded-lg px-5 py-3 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700";

export default function PracticeCounter() {
  const [count, setCount] = useState(0);

  function addOne() {
    setCount(previousCount => previousCount + 1);
  }

  function subtractOne() {
    setCount(previousCount  => previousCount - 1);
  }

  function resetCount() {
    setCount(0);
  }

  return (

    <div className="mx-auto mb-12 max-w-sm rounded-xl border border-slate-300 bg-white p-6 text-center shadow-md">
      <p className="text-lg font-semibold text-slate-600">
        Practice count:{" "}
        <span className="mt-2 block text-6xl font-bold text-slate-900">{count}</span>
      </p>

      <div className="mt-6 flex justify-center gap-3">
        <button type="button" onClick={subtractOne}
          className={`${buttonStyle} bg-red-600 hover:bg-red-800`}>
          −1
        </button>
        <button type="button" onClick={addOne}
          className={`${buttonStyle} bg-emerald-700 hover:bg-emerald-900`}>
          +1
        </button>
        <button type="button" onClick={resetCount}
          className={`${buttonStyle} bg-slate-600 hover:bg-slate-800`}>
          Reset
        </button>
      </div>
    </div>
  );
}