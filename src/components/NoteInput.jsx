import { useState } from "react";

function NoteInput({ addNote }) {
  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (input.trim() === "") return;

    addNote(input);
    setInput("");
  };

  return (
    <div className="input-section">
      <input
        type="text"
        placeholder="Enter note..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={handleAdd}>Add</button>
    </div>
  );
}

export default NoteInput;