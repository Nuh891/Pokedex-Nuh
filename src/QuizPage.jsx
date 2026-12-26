import { useState } from "react";
import { useOutletContext } from "react-router";
import PageShell from "./PageShell.jsx";
import PokedexStatus from "./PokedexStatus.jsx";
import QuizGame from "./QuizGame.jsx";
import useBestScore from "./useBestScore.js";

export default function QuizPage() {
  const { pokedex } = useOutletContext();
  const { pokemonList, status, retry } = pokedex;

  const { bestScore, saveScore } = useBestScore();
  const [gameNumber, setGameNumber] = useState(1);

  function restartQuiz() {
    setGameNumber((previous) => previous + 1);
  }

  return (
    <PageShell>
      <h1 className="text-4xl font-bold">
        Pokémon Quiz
      </h1>

      <PokedexStatus status={status} retry={retry} />

      {status === "ready" && (
        <QuizGame
          key={gameNumber}
          pokemonList={pokemonList}
          bestScore={bestScore}
          onFinish={saveScore}
          onRestart={restartQuiz}
        />
      )}
    </PageShell>
  );
}