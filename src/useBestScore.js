import { useState } from "react";
import { ROUND_COUNT } from "./quiz.js";

const BEST_SCORE_KEY = "pokedex-quiz-best-v1";

function loadBestScore() {
  try {
    const score = Number(localStorage.getItem(BEST_SCORE_KEY));
    const isValid = Number.isInteger(score) && score >= 0 && score <= ROUND_COUNT;

    return isValid ? score : 0;
  } catch {
    return 0;
  }
}

function storeBestScore(score) {
  try {
    localStorage.setItem(BEST_SCORE_KEY, String(score));
  } catch {
    return;
  }
}

export default function useBestScore() {
  const [bestScore, setBestScore] = useState(loadBestScore);

  function saveScore(score) {
    if (score > bestScore) {
      setBestScore(score);
      storeBestScore(score);
    }
  }

  return { bestScore, saveScore };
}