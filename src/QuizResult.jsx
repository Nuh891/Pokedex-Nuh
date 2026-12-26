import { buttonLink } from "./linkStyles.js";

export default function QuizResult({ correctCount, roundCount, bestScore, isNewBest, onRestart }) {
  return (
    <section className="space-y-4 rounded-xl border border-slate-300 bg-white p-6 text-center">
      <h2 className="text-2xl font-bold">Quiz finished!</h2>

      <p role="status" className="text-lg">
        You got <strong>{correctCount} of {roundCount}</strong> correct
        and {roundCount - correctCount} incorrect.
      </p>

      <p className="font-semibold">
        {isNewBest ? "New best score!" : `Best score: ${bestScore} of ${roundCount}`}
      </p>

      <button type="button" onClick={onRestart} className={buttonLink}>
        Play again
      </button>
    </section>
  );
}