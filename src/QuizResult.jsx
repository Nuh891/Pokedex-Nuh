import { useEffect, useRef } from "react";
import FactList from "./FactList.jsx";
import { buttonLink } from "./linkStyles.js";

export default function QuizResult({ correctCount, roundCount, bestScore, bestStreak, isNewBest, onRestart }) {
  const headingRef = useRef(null);

  useEffect(() => {
    headingRef.current.focus();
  }, []);

  return (
    <section className="space-y-4 rounded-xl border border-line bg-surface p-6 text-center">
      <h2 ref={headingRef} tabIndex={-1} className="text-2xl font-bold outline-none">Quiz finished!</h2>

      <p role="status" className="text-lg">
        You got <strong>{correctCount} of {roundCount}</strong> correct
        and {roundCount - correctCount} incorrect.
      </p>

      <FactList
        facts={[
          { label: "Score", value: `${correctCount} of ${roundCount}` },
          { label: "Accuracy", value: `${Math.round((correctCount / roundCount) * 100)}%` },
          { label: "Best streak", value: bestStreak },
          { label: "Best score", value: `${bestScore} of ${roundCount}` },
        ]}
      />

      {isNewBest && <p className="font-semibold">★ New best score!</p>}

      <button type="button" onClick={onRestart} className={buttonLink}>
        Play again
      </button>
    </section>
  );
}