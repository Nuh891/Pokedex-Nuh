import { useEffect, useRef, useState } from "react";
import PokemonImage from "./PokemonImage.jsx";
import QuizResult from "./QuizResult.jsx";
import QuizScore from "./QuizScore.jsx";
import { createQuiz } from "./quiz.js";
import { buttonLink } from "./linkStyles.js";

function getChoiceColour(choice, answer, selectedId) {
  if (selectedId === null) {
    return "border-line bg-surface hover:border-focus hover:bg-tile";
  }

  if (choice.id === answer.id) {
    return "border-member bg-good text-good";
  }

  if (choice.id === selectedId) {
    return "border-red-700 bg-red-100 text-red-900";
  }

  return "border-line bg-surface opacity-60";
}

function getChoiceMark(choice, answer, selectedId) {
  if (selectedId === null) return "";
  if (choice.id === answer.id) return " ✓ Correct answer";
  if (choice.id === selectedId) return " ✗ Your answer";
  return "";
}

export default function QuizGame({ pokemonList, bestScore, onFinish, onRestart }) {
  const [rounds] = useState(() => createQuiz(pokemonList));
  const [roundIndex, setRoundIndex] = useState(0);
  const [selectedId, setSelectedId] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [isNewBest, setIsNewBest] = useState(false);
  const headingRef = useRef(null);
  const nextButtonRef = useRef(null);

  const isFinished = roundIndex === rounds.length;
  const hasAnswered = selectedId !== null;

  useEffect(() => {
    if (hasAnswered) {
      nextButtonRef.current?.focus();
    } else if (roundIndex > 0) {
      headingRef.current?.focus();
    }
  }, [hasAnswered, roundIndex]);

  useEffect(() => {
    if (isFinished || hasAnswered) {
      return;
    }

    function handleKeyDown(event) {
      const choice = rounds[roundIndex].choices[Number(event.key) - 1];

      if (choice && !event.ctrlKey && !event.altKey && !event.metaKey) {
        chooseAnswer(choice.id);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  function chooseAnswer(id) {
    setSelectedId(id);

    if (id === rounds[roundIndex].answer.id) {
      setCorrectCount(correctCount + 1);
      setStreak(streak + 1);
      setBestStreak(Math.max(bestStreak, streak + 1));
    } else {
      setStreak(0);
    }
  }

  if (isFinished) {
    return (
      <QuizResult
        correctCount={correctCount}
        roundCount={rounds.length}
        bestScore={bestScore}
        bestStreak={bestStreak}
        isNewBest={isNewBest}
        onRestart={onRestart}
      />
    );
  }

  const { answer, choices } = rounds[roundIndex];
  const isCorrect = selectedId === answer.id;
  const isLastRound = roundIndex === rounds.length - 1;
  const answeredCount = hasAnswered ? roundIndex + 1 : roundIndex;

  function goToNextRound() {
    if (isLastRound) {
      setIsNewBest(correctCount > bestScore);
      onFinish(correctCount);
    }

    setRoundIndex((previous) => previous + 1);
    setSelectedId(null);
  }

  return (
    <section className="space-y-6 rounded-xl border border-line bg-surface p-6">
      <h2 ref={headingRef} tabIndex={-1} className="text-2xl font-bold outline-none">
        Round {roundIndex + 1} of {rounds.length}
      </h2>

      <QuizScore
        correctCount={correctCount}
        incorrectCount={answeredCount - correctCount}
        streak={streak}
        bestStreak={bestStreak}
        bestScore={bestScore}
      />

      <div className="rounded-xl bg-slate-200 p-4">
        <PokemonImage
          key={answer.id}
          pokemon={answer}
          alt={hasAnswered ? answer.name : "Mystery Pokémon silhouette"}
          className={`mx-auto h-56 w-56 ${hasAnswered ? "" : "brightness-0"}`}
        />
      </div>

      <p className="text-center font-semibold">Who’s that Pokémon?</p>

      <p className="text-center text-sm text-muted">
        Click an answer, or press 1 to 4. Press Enter to continue.
      </p>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {choices.map((choice, index) => (
          <button
            key={choice.id}
            type="button"
            onClick={() => chooseAnswer(choice.id)}
            disabled={hasAnswered}
            className={`rounded-lg border-2 px-4 py-3 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:cursor-not-allowed ${getChoiceColour(choice, answer, selectedId)}`}
          >
            <span aria-hidden="true" className="mr-2 opacity-70">{index + 1}</span>
            {choice.name}
            {getChoiceMark(choice, answer, selectedId)}
          </button>
        ))}
      </div>

      <div className="space-y-4 text-center">
        <p role="status" className="min-h-6 font-semibold">
          {hasAnswered && isCorrect && `Correct! It’s ${answer.name}.`}
          {hasAnswered && !isCorrect && `Not quite. It’s ${answer.name}.`}
        </p>

        {hasAnswered && (
          <button ref={nextButtonRef} type="button" onClick={goToNextRound} className={buttonLink}>
            {isLastRound ? "Finish quiz" : "Next round"}
          </button>
        )}
      </div>
    </section>
  );
}