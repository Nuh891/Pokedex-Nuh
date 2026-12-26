Complete Pokédex

A React app for exploring all 251 Pokémon from Kanto and Johto (Gen 1 and Gen 2).

Created by Mohammad Nuh for the CodingBN web development course.

Live website: coming soon

Pages
Page	Address	What it does
Field Guide	/	Search by name or number, filter by type, sort, 12 Pokémon per page
Pokémon Details	/pokemon/:id	Types, height, weight, abilities, base stats, type matchups, evolution chain
Team Builder	/team	Team of up to six, captain, reordering, type analysis
Compare	/compare	Two Pokémon side by side with the higher stats highlighted
Quiz	/quiz	Guess the silhouette, eight rounds, score, streak and best score

The Field Guide page also has trainer notes.

Built with

React, JavaScript, Vite, React Router, Tailwind CSS, PokéAPI and browser localStorage.

Run it on your computer

You need Node.js installed.

npm install
npm run dev
How it is organised
File	Job
src/Router.jsx	Connects each address to a page
src/Layout.jsx	Holds the menu and the information shared by every page
src/pokeApi.js	Makes the PokéAPI requests used across the app
src/usePokemonList.js	Loads the 251 Pokémon and handles loading and errors
src/useTeam.js	Team rules and saving
src/typeEffectiveness.js	Calculates weaknesses, resistances and team analysis
src/quiz.js	Creates the quiz questions
What is saved in the browser

The team, trainer notes, quiz best score and some Pokémon facts are saved in localStorage. They stay after a refresh, but only in that browser.

Sources
What	Where it came from
Starter project	Vite React template: https://vite.dev/guide/
Original Pokédex (roster, team, notes)	My CodingBN course project
Pokémon data	PokéAPI: https://pokeapi.co/docs/v2
Pokémon artwork	PokéAPI sprites: https://github.com/PokeAPI/sprites
Routing	React Router: https://reactrouter.com/
Styling	Tailwind CSS: https://tailwindcss.com/
Step 1: Compare and Quiz routes	Written with help from Claude (AI tutor)
Step 2: pokeApi.js, usePokemonList.js, Roster.jsx update	Written with help from Claude (AI tutor), using the PokéAPI docs
Step 3: TypeBadge.jsx, PokedexStatus.jsx, Field Guide and saved team updates	Written with help from Claude (AI tutor), extending my own code
Step 4: Pagination.jsx, number search and sorting	Written with help from Claude (AI tutor), extending my own code
Step 5: StatBars.jsx, PokemonFacts.jsx, PokemonPage.jsx updates	Written with help from Claude (AI tutor), extending my own code
Step 6: typeEffectiveness.js, TypeMatchups.jsx	Written with help from Claude (AI tutor), using PokéAPI type data
Step 7: EvolutionChain.jsx, PokemonImage.jsx	Written with help from Claude (AI tutor), using PokéAPI species and evolution data
Step 8: TeamControls.jsx, ReplaceMember.jsx, team limit of six	Written with help from Claude (AI tutor), extending my own code
Step 9: TeamSlot.jsx, TeamPage.jsx with six slots	Written with help from Claude (AI tutor), extending my own code
Step 10: TeamAnalysis.jsx, getTeamAnalysis	Written with help from Claude (AI tutor), using PokéAPI type data
Step 11: ComparePage.jsx, PokemonPicker.jsx, StatComparison.jsx	Written with help from Claude (AI tutor)
Step 12: QuizGame.jsx, quiz.js, QuizPage.jsx	Written with help from Claude (AI tutor). Shuffle uses the Fisher–Yates method: https://en.wikipedia.org/wiki/Fisher%E2%80%93Yates_shuffle
Step 13: useBestScore.js, QuizScore.jsx, QuizResult.jsx	Written with help from Claude (AI tutor)
Step 14: accessibility, mobile and clean-up	Written with help from Claude (AI tutor), checked with axe-core: https://github.com/dequelabs/axe-core
Step 15: this README	Written with help from Claude (AI tutor)

This is a student project. It is not connected to Nintendo or The Pokémon Company.