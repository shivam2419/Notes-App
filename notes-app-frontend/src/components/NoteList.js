// components/NoteList.js
import { Link } from "react-router-dom";
import { api } from "../services/api";
import "../style/NoteList.css";

export default function NoteList({ notes, fetchNotes }) {
  const handleDelete = async (id) => {
    await api.delete(`/${id}`);
    fetchNotes();
  };

  if (!notes.length) return <p>No notes yet. Add one above!</p>;

  return (
    <ul className="note-list">
      {notes.map((note) => (
        <li key={note._id}>
          <b>Id: {note._id}</b>
          <div className="note-item">
            <span className="note-text">{note.text}</span>
            <span className="btns">
              <Link className="edit-btn" to={`/edit/${note._id}`}>
                Edit
              </Link>
              <button
                className="delete-btn"
                onClick={() => handleDelete(note._id)}
              >
                Delete
              </button>
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}
