import { useEffect, useState } from "react";
import { Outlet, ScrollRestoration } from "react-router";

import { AppContext } from "./AppContext.js";
import Footer from "./footer.jsx";
import NavBar from "./NavBar.jsx";
import useTheme from "./useTheme.js";
import useTeam from "./useTeam.js";
import usePokemonList from "./usePokemonList.js";
// import { roster } from "./pokemon.js";



const NOTES_KEY = "pokedex-notes-v1";

function isValidNote(note) {
  return (
    note !== null &&
    typeof note === "object" &&
    typeof note.id === "string" &&
    typeof note.pokemonId === "number" &&
    typeof note.title === "string" &&
    typeof note.text === "string"
  );
}

function loadNotes() {
  try {
    const stored = localStorage.getItem(NOTES_KEY);

    if (!stored) {
      return [];
    }

    const parsed = JSON.parse(stored);

    if (Array.isArray(parsed) && parsed.every(isValidNote)) {
      return parsed;
    }

    return [];
  } catch {
    return [];
  }
}

function saveNotes(notes) {
  try {
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  } catch {
    return;
  }
}

function skipToContent() {
  document.getElementById("content").focus();
}

export default function Layout() {
//   const team = useTeam(roster.map((pokemon) => pokemon.id));
  const team = useTeam();



    const pokedex = usePokemonList();
  const [notes, setNotes] = useState(loadNotes);

  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  const shared = {
    team,
        pokedex,
    notes,
    setNotes,
  };

  return (
    <div className="min-h-screen bg-primary pb-6 text-main">


      <button
        type="button"
        onClick={skipToContent}
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-lg focus:z-10 focus:bg-white focus:text-slate-900 focus:px-4 focus:py-2 focus:font-semibold"
      >
        Skip to content
      </button>

      <NavBar
        teamCount={team.memberIds.length}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <div
        id="content"
        tabIndex={-1}
        className="mx-auto mt-4 w-[calc(100%-1rem)] max-w-6xl rounded-2xl border-4 border-screen bg-surface outline-none sm:mt-6 sm:w-[calc(100%-2rem)] sm:border-8"
      >
        <AppContext value={shared}>
          <Outlet />
        </AppContext>

        <Footer />
      </div>

      <ScrollRestoration />
      
    </div>
  );
}