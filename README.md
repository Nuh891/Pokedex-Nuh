# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.



# Complete Pokédex

A React app for browsing Pokémon, building a team, comparing stats and playing a quiz.

## Run it

```
npm install
npm run dev
```

## Sources

| What | Where it came from |
| --- | --- |
| Starter project | Vite React template: https://vite.dev/guide/ |
| Original Pokédex (roster, team, notes) | My CodingBN course project |
| Pokémon data | PokéAPI: https://pokeapi.co/ |
| Pokémon artwork | PokéAPI sprites: https://github.com/PokeAPI/sprites |
| Routing | React Router: https://reactrouter.com/ |
| Styling | Tailwind CSS: https://tailwindcss.com/ |
| Step 1: Compare and Quiz routes | Written with help from Claude (AI tutor) |



| Step 2: `pokeApi.js`, `usePokemonList.js`, `Roster.jsx` update | Written with help from Claude (AI tutor), using the PokéAPI docs: https://pokeapi.co/docs/v2 |

| Step 3: `TypeBadge.jsx`, `PokedexStatus.jsx`, Field Guide and saved team updates | Written with help from Claude (AI tutor), extending my own code |

| Step 4: `Pagination.jsx`, number search and sorting | Written with help from Claude (AI tutor), extending my own code |

| Step 5: `StatBars.jsx`, `PokemonFacts.jsx`, `PokemonPage.jsx` updates | Written with help from Claude (AI tutor), extending my own code |

| Step 6: `typeEffectiveness.js`, `TypeMatchups.jsx` | Written with help from Claude (AI tutor), using PokéAPI type data |

| Step 7: `EvolutionChain.jsx`, `PokemonImage.jsx` | Written with help from Claude (AI tutor), using PokéAPI species and evolution data |

| Step 8: `TeamControls.jsx`, `ReplaceMember.jsx`, team limit of six | Written with help from Claude (AI tutor), extending my own code |

| Step 9: `TeamSlot.jsx`, `TeamPage.jsx` with six slots | Written with help from Claude (AI tutor), extending my own code |

| Step 10: `TeamAnalysis.jsx`, `getTeamAnalysis` | Written with help from Claude (AI tutor), using PokéAPI type data |

| Step 11: `ComparePage.jsx`, `PokemonPicker.jsx`, `StatComparison.jsx` | Written with help from Claude (AI tutor) |

| Step 12: `QuizGame.jsx`, `quiz.js`, `QuizPage.jsx` | Written with help from Claude (AI tutor). The shuffle uses the Fisher–Yates method: https://en.wikipedia.org/wiki/Fisher%E2%80%93Yates_shuffle |

| Step 14: accessibility, mobile and clean-up | Written with help from Claude (AI tutor), checked with axe-core: https://github.com/dequelabs/axe-core |

