import { Link } from "react-router-dom";

function highlight(text, pattern) {
  if (!pattern) return text;
  return text.split(new RegExp(`(${pattern})`, "gi")).map((part, index) =>
    index % 2 ? <mark key={index}>{part}</mark> : part
  );
}

export function NoteCard({ note, pattern = "", onDelete, details = false }) {
  const path = `/notes/${encodeURIComponent(note.id)}`;
  return <article className="note-card">
    <h3>{highlight(note.title, pattern)}</h3>
    <time dateTime={note.date}>{note.date}</time>
    <p className="note-text">{highlight(note.text, pattern)}</p>
    <p className="note-tags">{note.tags.map(tag => `#${tag}`).join(" ")}</p>
    <div className="note-actions">
      {!details && <Link className="edit-btn" to={path}>Переглянути й редагувати</Link>}
      <button type="button" className="delete-btn"
        onClick={() => { if (confirm("Видалити цю нотатку?")) onDelete(note.id); }}>
        Видалити
      </button>
    </div>
  </article>;
}
