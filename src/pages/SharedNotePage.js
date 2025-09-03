// src/components/ShareNote.js
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../apiClient";

const ShareNote = () => {
  const { noteId } = useParams(); // this is the shareToken
  const [note, setNote] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await API.get(`/api/notes/share/${noteId}`);
        setNote(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load shared note.");
      }
    };

    fetchNote();
  }, [noteId]);

  if (error) return <p>{error}</p>;
  if (!note) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{note.title}</h2>
      <p>{note.content}</p>
      <small>
        Created At: {new Date(note.createdAt).toLocaleString()} <br />
        Updated At: {new Date(note.updatedAt).toLocaleString()}
      </small>
    </div>
  );
};

export default ShareNote;
