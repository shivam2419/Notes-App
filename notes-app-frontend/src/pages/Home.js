import { useEffect, useState } from "react";
import { api } from "../services/api";
import NoteForm from "../components/NoteForm";
import NoteList from "../components/NoteList";
import "../style/Home.css";

export default function Home() {
  const [notes, setNotes] = useState([]);

  const fetchNotes = async () => {
    const res = await api.get("/");
    setNotes(res.data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div className="container">
      <h1>Notes App</h1>
      <NoteForm fetchNotes={fetchNotes} />
      <NoteList notes={notes} fetchNotes={fetchNotes} />
    </div>
  );
}
