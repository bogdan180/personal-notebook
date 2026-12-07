import { useState } from "react";
import { NoteCard } from "../components/NoteCard";
import { NoteForm } from "../components/NoteForm";
import { searchPattern } from "../notes";

export function NoteList({ notes, onAdd, onDelete }) {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("");
  const [order, setOrder] = useState("newest");
  const tags = [...new Set(notes.flatMap(note => note.tags))].sort((a, b) => a.localeCompare(b, "uk"));
  const activeTag = tags.includes(tag) ? tag : "";
  const pattern = searchPattern(query);
  const search = new RegExp(pattern, "i");
  const visible = notes
    .filter(note => (!activeTag || note.tags.includes(activeTag)) && (search.test(note.title) || search.test(note.text)))
    .sort((a, b) => order === "oldest" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date));

  function deleteNote(id) {
    if (!notes.some(note => note.id !== id && note.tags.includes(tag))) setTag("");
    onDelete(id);
  }

  return <>
    <section>
      <h2>Нова нотатка</h2>
      <NoteForm onSave={onAdd} />
    </section>
    <section>
      <h2>Мої нотатки</h2>
      <label htmlFor="note-search">Пошук нотаток</label>
      <input id="note-search" type="search" value={query} onChange={event => setQuery(event.target.value)} />
      <label htmlFor="note-sort">Порядок нотаток</label>
      <select id="note-sort" value={order} onChange={event => setOrder(event.target.value)}>
        <option value="newest">Спочатку новіші</option>
        <option value="oldest">Спочатку старіші</option>
      </select>
      <div className="tag-filters" aria-label="Фільтр за тегами">
        {["", ...tags].map(option => <button key={option} type="button"
          className={activeTag === option ? "tag-filter active" : "tag-filter"}
          aria-pressed={activeTag === option} onClick={() => setTag(option)}>
          {option ? `#${option}` : "Усі теги"}
        </button>)}
      </div>
      <div id="notes-list">
        {visible.map(note => <NoteCard key={note.id} note={note} pattern={pattern} onDelete={deleteNote} />)}
        {!visible.length && <p className="empty-message">{notes.length
          ? "Нічого не знайдено. Зміни пошуковий запит або вибери інший тег."
          : "Нотаток ще немає. Додай першу через форму."}</p>}
      </div>
    </section>
  </>;
}
