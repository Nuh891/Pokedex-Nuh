import { useEffect, useState } from "react";
import { Outlet, ScrollRestoration } from "react-router";

import NavBar from "./NavBar.jsx";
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

export default function Layout() {
//   const team = useTeam(roster.map((pokemon) => pokemon.id));
  const team = useTeam();



    const pokedex = usePokemonList();
  const [notes, setNotes] = useState(loadNotes);

  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");
  const [sortBy, setSortBy] = useState("number");
  const [page, setPage] = useState(1);

  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  const shared = {
    team,
        pokedex,
    notes,
    setNotes,
    query,
    setQuery,
    type,
    setType,
    sortBy,
    setSortBy,
    page,
    setPage,
  };

  return (
    <div className="min-h-screen bg-yellow-100 text-slate-900">


      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-semibold"
      >
        Skip to content
      </a>

      <NavBar teamCount={team.memberIds.length} />

      <div id="content" tabIndex={-1} className="outline-none">
        <Outlet context={shared} />
      </div>

      <ScrollRestoration />
      
    </div>
  );
}