import { useState } from "react";

const emptyDraft = { pokemonId: "", title: "", text: "" };

const fieldStyle = "w-full rounded-lg border-2 bg-white p-2 font-normal";
const buttonStyle =
  "rounded-lg px-3 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700";

function borderFor(message) {
  return message ? "border-red-700" : "border-slate-400";
}


export default function TrainerNote({ roster, notes, setNotes }) {

  const [draft, setDraft] = useState(emptyDraft);
  const [errors, setErrors] = useState({});

  const [editingId, setEditingId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const [filterPokemon, setFilterPokemon] = useState("All");

  function handleChange(event) {
    const { name, value } = event.target;
    setDraft(previousDraft => ({ ...previousDraft, [name]: value }));
  }

  function validate() {
    const newErrors = {};
    const trimmedTitle = draft.title.trim();
    const trimmedText = draft.text.trim();

    if (!draft.pokemonId) {
      newErrors.pokemonId = "Please choose a Pokémon.";
    }

    if (trimmedTitle.length < 3 || trimmedTitle.length > 30) {
      newErrors.title = "Title must be between 3 and 30 characters.";
    } else {
      // Same Pokémon + same title (ignoring case) = duplicate.
      // The note being edited is skipped, so it can keep its own title.
      const duplicateTitle = notes.some(note =>
        note.id !== editingId &&
        note.pokemonId === Number(draft.pokemonId) &&
        note.title.toLowerCase() === trimmedTitle.toLowerCase()
      );
      if (duplicateTitle) {
        newErrors.title = "This Pokémon already has a note with this title.";
      }
    }

    if (trimmedText.length < 5 || trimmedText.length > 80) {
      newErrors.text = "Note must be between 5 and 80 characters.";
    }

    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);


    if (Object.keys(newErrors).length > 0) {
      return;
    }

    const cleanNote = {
      pokemonId: Number(draft.pokemonId),
      title: draft.title.trim(),
      text: draft.text.trim(),
    };

    if (editingId !== null) {
      // Update the matching note in place and keep its id
      setNotes(previousNotes =>
        previousNotes.map(note =>
          note.id === editingId ? { ...note, ...cleanNote } : note
        )
      );
    } else {
      // A new note goes first
      const newNote = { id: crypto.randomUUID(), ...cleanNote };
      setNotes(previousNotes => [newNote, ...previousNotes]);
    }

    handleCancel();
  }

  function handleEdit(note) {
    setEditingId(note.id);
    setDraft({
      pokemonId: String(note.pokemonId),
      title: note.title,
      text: note.text,
    });
    setErrors({});
    setDeleteId(null);
  }

  function handleCancel() {
    setEditingId(null);
    setDraft(emptyDraft);
    setErrors({});
  }

  function handleDelete(noteId) {
    setNotes(previousNotes => previousNotes.filter(note => note.id !== noteId));
    if (editingId === noteId) {
      handleCancel();
    }
    setDeleteId(null);
  }

  function getPokemonName(id) {
    const pokemon = roster.find(p => p.id === id);
    return pokemon ? pokemon.name : "Unknown Pokémon";
  }

  // Filtering only changes what is shown. notes itself is never changed 
  const filteredNotes = notes.filter(note =>
    filterPokemon === "All" || note.pokemonId === Number(filterPokemon)
  );

  const isEditing = editingId !== null;

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} noValidate
        className="space-y-4 rounded-xl border border-slate-300 bg-white p-5">
        <h3 className="text-xl font-bold">
          {isEditing ? "Edit note" : "Add note"}
        </h3>

        <div>
          <label htmlFor="note-pokemon" className="block font-semibold">Pokémon</label>
          <select id="note-pokemon" name="pokemonId" value={draft.pokemonId}
            onChange={handleChange}
            aria-invalid={Boolean(errors.pokemonId)}
            aria-describedby={errors.pokemonId ? "note-pokemon-error" : undefined}
            className={`${fieldStyle} ${borderFor(errors.pokemonId)}`}>
            <option value="">Choose a Pokémon</option>
            {roster.map(pokemon => (
              <option key={pokemon.id} value={pokemon.id}>{pokemon.name}</option>
            ))}
          </select>
          {errors.pokemonId && (
            <p id="note-pokemon-error" className="mt-1 text-sm font-semibold text-red-700">
              {errors.pokemonId}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="note-title" className="block font-semibold">Title</label>
          <input id="note-title" name="title" value={draft.title}
            onChange={handleChange}
            placeholder="Example: Battle plan"
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? "note-title-error" : undefined}
            className={`${fieldStyle} ${borderFor(errors.title)}`} />
          {errors.title && (
            <p id="note-title-error" className="mt-1 text-sm font-semibold text-red-700">
              {errors.title}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="note-text" className="block font-semibold">Note</label>
          <textarea id="note-text" name="text" value={draft.text} rows="3"
            onChange={handleChange}
            placeholder="Write your trainer note…"
            aria-invalid={Boolean(errors.text)}
            aria-describedby={errors.text ? "note-count note-text-error" : "note-count"}
            className={`${fieldStyle} ${borderFor(errors.text)}`} />
          <p id="note-count" className="text-sm text-slate-600">
            {draft.text.trim().length} / 80 characters
          </p>
          {errors.text && (
            <p id="note-text-error" className="mt-1 text-sm font-semibold text-red-700">
              {errors.text}
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <button type="submit"
            className={`${buttonStyle} bg-emerald-700 text-white hover:bg-emerald-900`}>
            {isEditing ? "Save changes" : "Add note"}
          </button>
          {isEditing && (
            <button type="button" onClick={handleCancel}
              className={`${buttonStyle} bg-slate-200 hover:bg-slate-300`}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="space-y-4">
        <h3 className="text-lg font-bold">Saved notes</h3>

        <div>
          <label htmlFor="note-filter" className="block font-semibold">Filter by Pokémon</label>
          <select id="note-filter" value={filterPokemon}
            onChange={event => setFilterPokemon(event.target.value)}
            className={`${fieldStyle} border-slate-400 sm:w-auto`}>
            <option value="All">All Pokémon</option>
            {roster.map(pokemon => (
              <option key={pokemon.id} value={pokemon.id}>{pokemon.name}</option>
            ))}
          </select>
        </div>

        <p aria-live="polite" className="text-sm font-semibold text-slate-700">
          Showing {filteredNotes.length} of {notes.length} notes
        </p>

        {notes.length === 0 && (
          <p className="text-slate-600">No saved notes yet.</p>
        )}

        {notes.length > 0 && filteredNotes.length === 0 && (
          <div className="rounded-lg border border-slate-300 bg-white p-4">
            <p className="text-slate-600">No notes found for this Pokémon.</p>
            <button type="button" onClick={() => setFilterPokemon("All")}
              className={`${buttonStyle} mt-2 bg-blue-700 text-white hover:bg-blue-900`}>
              Show all notes
            </button>
          </div>
        )}

        <ul className="space-y-3">
          {filteredNotes.map(note => (
            <li key={note.id} className="space-y-3 rounded-xl border border-slate-300 bg-white p-4">
              <div>
                <p className="text-sm font-semibold text-blue-700">{getPokemonName(note.pokemonId)}</p>
                <h4 className="text-lg font-bold">{note.title}</h4>
                <p className="text-slate-700">{note.text}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => handleEdit(note)}
                  className={`${buttonStyle} bg-yellow-400 hover:bg-yellow-500`}>
                  Edit
                </button>
                <button type="button" onClick={() => setDeleteId(note.id)}
                  className={`${buttonStyle} bg-red-600 text-white hover:bg-red-800`}>
                  Delete
                </button>
              </div>

              {deleteId === note.id && (
                <div className="rounded-lg border border-red-300 bg-red-50 p-3">
                  <p className="text-sm font-semibold text-red-800">Delete “{note.title}”?</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <button type="button" onClick={() => setDeleteId(null)}
                      className={`${buttonStyle} bg-slate-200 hover:bg-slate-300`}>
                      Keep note
                    </button>
                    <button type="button" onClick={() => handleDelete(note.id)}
                      className={`${buttonStyle} bg-red-600 text-white hover:bg-red-800`}>
                      Delete note
                    </button>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
