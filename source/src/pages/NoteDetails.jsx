import { Link, useNavigate, useParams } from "react-router-dom";
import { NoteCard } from "../components/NoteCard";
import { NoteForm } from "../components/NoteForm";

export function NoteDetails({ notes, onSave, onDelete }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const note = notes.find(item => item.id === id);

  return <>
    <section>
      <Link to="/">← До нотаток</Link>
      <h2>{note ? "Перегляд нотатки" : "Нотатку не знайдено"}</h2>
      {note && <NoteCard note={note} details onDelete={() => {
        onDelete(id);
        navigate("/", { replace: true });
      }} />}
    </section>
    {note && <section>
      <h2>Редагування нотатки</h2>
      <NoteForm key={id} note={note} onSave={fields => {
        onSave(id, fields);
        navigate("/");
      }} />
    </section>}
  </>;
}
