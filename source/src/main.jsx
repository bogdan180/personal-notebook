import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, HashRouter, Link, Route, Routes } from "react-router-dom";
import { NoteList } from "./pages/NoteList";
import { NoteDetails } from "./pages/NoteDetails";
import { loadNotes } from "./notes";
import "../styles.css";

function Header() {
  return <header>
    <h1><Link to="/">Персональний нотатник</Link></h1>
    <p>Місце для моїх думок та ідей.</p>
  </header>;
}

function Footer() {
  return <footer><p>Лабораторна робота №3 · Варіант 20</p></footer>;
}

function App() {
  const [notes, setNotes] = useState(loadNotes);
  const [storageError, setStorageError] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem("notebook-notes", JSON.stringify(notes));
    } catch {
      setStorageError("Не вдалося зберегти нотатки в браузері.");
    }
  }, [notes]);

  function addNote(fields) {
    const note = { id: crypto.randomUUID(), ...fields };
    setNotes(current => [...current, note]);
  }

  function updateNote(id, fields) {
    setNotes(current => current.map(note => note.id === id ? { ...note, ...fields } : note));
  }

  function removeNote(id) {
    setNotes(current => current.filter(note => note.id !== id));
  }

  return <>
    <Header />
    <main>
      {storageError && <p role="alert">{storageError}</p>}
      <Routes>
        <Route path="/" element={<NoteList notes={notes} onAdd={addNote} onDelete={removeNote} />} />
        <Route path="/notes/:id" element={<NoteDetails notes={notes} onSave={updateNote} onDelete={removeNote} />} />
        <Route path="*" element={<section><h2>Сторінку не знайдено</h2><Link to="/">До нотаток</Link></section>} />
      </Routes>
    </main>
    <Footer />
  </>;
}

const Router = import.meta.env.BASE_URL === "/" ? BrowserRouter : HashRouter;
createRoot(document.getElementById("root")).render(<Router><App /></Router>);
