import { useState } from "react";

const fields = [
  { name: "title", label: "Заголовок", required: true, valid: /^[^\r\n]{3,100}$/u,
    error: "Заголовок має містити від 3 до 100 символів." },
  { name: "text", label: "Текст нотатки", required: true, valid: /^[\s\S]{1,1000}$/u,
    error: "Текст має містити від 1 до 1000 символів." },
  { name: "date", label: "Дата", type: "date", required: true, valid: /^\d{4}-\d{2}-\d{2}$/,
    error: "Вибери дату в календарі." },
  { name: "tags", label: "Теги через кому", valid: /^(?:[\p{L}\p{N}_-]+(?:\s*,\s*[\p{L}\p{N}_-]+)*)?$/u,
    error: "Теги вводь через кому, без пробілів усередині тегів." },
];

export function NoteForm({ note, onSave }) {
  const [text, setText] = useState(note?.text ?? "");
  const [errors, setErrors] = useState({});

  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const values = Object.fromEntries(fields.map(({ name }) => [name, data.get(name).trim()]));
    const invalid = fields.filter(({ name, valid }) => !valid.test(values[name]));
    setErrors(Object.fromEntries(invalid.map(({ name, error }) => [name, error])));
    if (invalid.length) return;

    const tags = values.tags.split(",").map(tag => tag.trim()).filter(Boolean);
    onSave({ ...values, tags });
    if (!note) {
      form.reset();
      setText("");
    }
  }

  return <form id="note-form" onSubmit={submit} noValidate>
    {fields.map(({ name, label, type = "text", required }) => {
      const props = {
        id: `note-${name}`, name, required,
        "aria-invalid": Boolean(errors[name]), className: errors[name] ? "invalid" : undefined,
      };
      return <div className="form-field" key={name}>
        <label htmlFor={props.id}>{label}</label>
        {name === "text"
          ? <textarea {...props} rows={5} maxLength={1000} value={text}
              onChange={event => setText(event.target.value)} />
          : <input {...props} type={type} defaultValue={name === "tags" ? note?.tags.join(", ") : note?.[name]} />}
        {name === "text" && <p id="text-counter" aria-live="polite"
          className={text.length >= 900 ? "text-counter counter-warning" : "text-counter"}>
          {text.length} / 1000 символів
        </p>}
      </div>;
    })}
    <p id="form-error" className="form-error" role="alert">{Object.values(errors).join(" ")}</p>
    <button type="submit">{note ? "Зберегти зміни" : "Додати нотатку"}</button>
  </form>;
}
