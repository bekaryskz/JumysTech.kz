import React, { useState } from 'react';

function NoteEditor({ onSave, onCancel }) {
  const [title, setTitle] = useState('');
  const [label, setLabel] = useState('');
  const [details, setDetails] = useState('');

  const handleSave = () => {
    if (title.trim()) {
      onSave({ title, label, details });
    }
  };

  return (
    <div className="note-editor">
      <h2>New Note</h2>
      <input placeholder="Add Label" value={label} onChange={(e) => setLabel(e.target.value)} />
      <input placeholder="Add Title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <textarea placeholder="Add more details..." value={details} onChange={(e) => setDetails(e.target.value)} />
      <div className="editor-actions">
        <button onClick={onCancel}>Cancel</button>
        <button onClick={handleSave}>Save</button>
      </div>
    </div>
  );
}

export default NoteEditor;