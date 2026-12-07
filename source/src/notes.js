export function loadNotes() {
  try {
    const notes = JSON.parse(localStorage.getItem("notebook-notes") ?? "[]");
    return Array.isArray(notes) ? notes.filter(note =>
      note && ["id", "title", "text", "date"].every(key => typeof note[key] === "string")
      && Array.isArray(note.tags) && note.tags.every(tag => typeof tag === "string")
    ) : [];
  } catch {
    return [];
  }
}

export function searchPattern(query) {
  return query.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
