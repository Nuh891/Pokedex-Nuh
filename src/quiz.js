export const ROUND_COUNT = 8;

const WRONG_CHOICE_COUNT = 3;

function shuffle(list) {
  const copy = [...list];

  for (let index = copy.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
  }

  return copy;
}

export function createQuiz(pokemonList) {
  const answers = shuffle(pokemonList).slice(0, ROUND_COUNT);

  return answers.map((answer) => {
    const others = pokemonList.filter((pokemon) => pokemon.id !== answer.id);
    const wrongChoices = shuffle(others).slice(0, WRONG_CHOICE_COUNT);

    return {
      answer,
      choices: shuffle([answer, ...wrongChoices]),
    };
  });
}