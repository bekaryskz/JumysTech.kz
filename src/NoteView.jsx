import React from 'react';

function NoteView({ note, onBack }) {
  return (
    <div className="note-view">
      <button onClick={onBack}>← Back</button>
      <h2>{note.title}</h2>
      <p><strong>{note.label}</strong></p>
      <p>{note.details}</p>
    </div>
  );
}

export default NoteView;