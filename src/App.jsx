import { useState } from "react";
import Navbar from "./components/Navbar";
import NoteInput from "./components/NoteInput";
import NoteList from "./components/NoteList";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);

  const addNote = (text) => {
    const newNote = {
      id: Date.now(),
      text: text,
    };
    setNotes([...notes, newNote]);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <h1>Notes</h1>
        <NoteInput addNote={addNote} />
        <NoteList notes={notes} deleteNote={deleteNote} />
      </div>
    </>
  );
}

export default App;