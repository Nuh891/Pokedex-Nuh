import { useState } from "react";
import PokemonImage from "./PokemonImage.jsx";
import QuizResult from "./QuizResult.jsx";
import QuizScore from "./QuizScore.jsx";
import { createQuiz } from "./quiz.js";
import { buttonLink } from "./linkStyles.js";

function getChoiceColour(choice, answer, selectedId) {
  if (selectedId === null) {
    return "border-slate-300 bg-white hover:border-blue-700 hover:bg-blue-50";
  }

  if (choice.id === answer.id) {
    return "border-emerald-700 bg-emerald-100";
  }

  if (choice.id === selectedId) {
    return "border-red-700 bg-red-100";
  }

  return "border-slate-300 bg-white opacity-60";
}

export default function QuizGame({ pokemonList, bestScore, onFinish, onRestart }) {
  const [rounds] = useState(() => createQuiz(pokemonList));
  const [roundIndex, setRoundIndex] = useState(0);
  const [selectedId, setSelectedId] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [isNewBest, setIsNewBest] = useState(false);

  if (roundIndex === rounds.length) {
    return (
      <QuizResult
        correctCount={correctCount}
        roundCount={rounds.length}
        bestScore={bestScore}
        isNewBest={isNewBest}
        onRestart={onRestart}
      />
    );
  }

  const { answer, choices } = rounds[roundIndex];
  const hasAnswered = selectedId !== null;
  const isCorrect = selectedId === answer.id;
  const isLastRound = roundIndex === rounds.length - 1;
  const answeredCount = hasAnswered ? roundIndex + 1 : roundIndex;

  function chooseAnswer(id) {
    if (hasAnswered) {
      return;
    }

    setSelectedId(id);

    if (id === answer.id) {
      setCorrectCount((previous) => previous + 1);
      setStreak((previous) => previous + 1);
    } else {
      setStreak(0);
    }
  }

  function goToNextRound() {
    if (isLastRound) {
      setIsNewBest(correctCount > bestScore);
      onFinish(correctCount);
    }

    setRoundIndex((previous) => previous + 1);
    setSelectedId(null);
  }

  return (
    <section className="space-y-6 rounded-xl border border-slate-300 bg-white p-6">
      <h2 className="text-2xl font-bold">
        Round {roundIndex + 1} of {rounds.length}
      </h2>

      <QuizScore
        correctCount={correctCount}
        incorrectCount={answeredCount - correctCount}
        streak={streak}
        bestScore={bestScore}
      />

      <PokemonImage
        key={answer.id}
        pokemon={answer}
        alt={hasAnswered ? answer.name : "Mystery Pokémon silhouette"}
        className={`mx-auto h-56 w-56 ${hasAnswered ? "" : "brightness-0"}`}
      />

      <p className="text-center font-semibold">Who’s that Pokémon?</p>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {choices.map((choice) => (
          <button
            key={choice.id}
            type="button"
            onClick={() => chooseAnswer(choice.id)}
            disabled={hasAnswered}
            className={`rounded-lg border-2 px-4 py-3 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-not-allowed ${getChoiceColour(choice, answer, selectedId)}`}
          >
            {choice.name}
          </button>
        ))}
      </div>

      <div className="space-y-4 text-center">
        <p role="status" className="min-h-6 font-semibold">
          {hasAnswered && isCorrect && `Correct! It’s ${answer.name}.`}
          {hasAnswered && !isCorrect && `Not quite. It’s ${answer.name}.`}
        </p>

        {hasAnswered && (
          <button type="button" onClick={goToNextRound} className={buttonLink}>
            {isLastRound ? "Finish quiz" : "Next round"}
          </button>
        )}
      </div>
    </section>
  );
}