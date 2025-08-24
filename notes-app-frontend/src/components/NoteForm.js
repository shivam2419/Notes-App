// components/NoteForm.js
import { useState } from "react";
import { api } from "../services/api";
import "../style/NoteForm.css"; // optional if you want separate CSS

export default function NoteForm({ fetchNotes }) {
  const [text, setText] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return; // prevent empty notes
    await api.post("/", { text });
    setText("");
    fetchNotes();
  };

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write a note..."
      />
      <button type="submit">Add Note</button>
    </form>
  );
}
