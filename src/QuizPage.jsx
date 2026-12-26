import { useState } from "react";
import PageShell from "./PageShell.jsx";
import QuizGame from "./QuizGame.jsx";
import { CLASSROOM_POKEMON } from "./pokemonData.js";
import useBestScore from "./useBestScore.js";
import useDocumentTitle from "./useDocumentTitle.js";

export default function QuizPage() {
  const { bestScore, saveScore } = useBestScore();
  const [gameNumber, setGameNumber] = useState(1);

  useDocumentTitle("Quiz");

  function restartQuiz() {
    setGameNumber((previous) => previous + 1);
  }

  return (
    <PageShell>
      <h1 className="text-4xl font-bold">
        Pokémon Quiz
      </h1>

      <QuizGame
        key={gameNumber}
        pokemonList={CLASSROOM_POKEMON}
        bestScore={bestScore}
        onFinish={saveScore}
        onRestart={restartQuiz}
      />
    </PageShell>
  );
}
