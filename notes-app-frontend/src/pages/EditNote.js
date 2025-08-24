import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../services/api";

export default function EditNote() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [text, setText] = useState("");

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await api.get(`/${id}`);
        setText(res.data.text);
      } catch (err) {
        console.error("Failed to fetch note:", err);
      }
    };
    fetchNote();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/${id}`, { text });
      navigate("/"); // go back to home after update
    } catch (err) {
      console.error("Failed to update note:", err);
    }
  };

  return (
    <div style={{margin: '20px'}}>
      <h2>Edit Note {text}</h2>
      <form onSubmit={handleSubmit}>
        <input value={text} onChange={(e) => setText(e.target.value)} />
        <button type="submit">Update</button>
      </form>
    </div>
  );
}
