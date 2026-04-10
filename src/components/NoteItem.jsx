function NoteItem({ note, deleteNote }) {
  return (
    <div className="card">
      <span>{note.text}</span>
      <button onClick={() => deleteNote(note.id)}>Delete</button>
    </div>
  );
}

export default NoteItem;