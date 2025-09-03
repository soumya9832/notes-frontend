import { useEffect, useState } from "react";
import API from "../apiClient";

function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const res = await API.get("/api/notes", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNotes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const createNote = async () => {
    try {
      await API.post(
        "/api/notes",
        { title, content },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTitle("");
      setContent("");
      fetchNotes();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteNote = async (id) => {
    try {
      await API.delete(`/api/notes/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchNotes();
    } catch (err) {
      console.error(err);
    }
  };

  const shareNote = async (id) => {
    try {
        const res = await API.post(
        `/api/notes/${id}/share`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
        );
        const shareUrl = res.data.shareUrl; // ✅ use backend key
        // strip `/api/notes` so it maps to frontend route
        const frontendBase = window.location.origin;
        const frontendUrl = `${frontendBase}${shareUrl.replace("/api/notes", "")}`;
        alert(`Share link: ${frontendUrl}`);
    } catch (err) {
        console.error(err);
    }
  };


  return (
    <div>
      <h2>My Notes</h2>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      /><br />
      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      /><br />
      <button onClick={createNote}>Add Note</button>

      <ul>
        {notes.map((note) => (
          <li key={note.id}>
            <h4>{note.title}</h4>
            <p>{note.content}</p>
            <button onClick={() => deleteNote(note.id)}>Delete</button>
            <button onClick={() => shareNote(note.id)}>Share</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default NotesPage;
