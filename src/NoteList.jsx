import React from 'react';

function NoteList({ notes, onSelect, onAdd }) {
  return (
    <div className="note-list">
      <h2>Notes</h2>
      <div className="notes">
        {notes.map((note) => (
          <div key={note.id} className="note-card" onClick={() => onSelect(note)}>
            <h3>{note.title}</h3>
            <p>{note.label}</p>
          </div>
        ))}
      </div>
      <button className="add-button" onClick={onAdd}>+</button>
    </div>
  );
}

export default NoteList;