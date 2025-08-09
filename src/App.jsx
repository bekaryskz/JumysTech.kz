import React, { useState } from 'react';

import NoteEditor from './NoteEditor';
import NoteList from './NoteList';
import NoteView from './NoteView';
import "./Bekarys.css";
import { useEffect } from 'react';
function App() {
  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const addNote = (note) => {
    setNotes([...notes, { ...note, id: Date.now() }]);
    setIsEditing(false);
  };

  

  // Загрузка заметок при старте
  useEffect(() => {
    const storedNotes = localStorage.getItem("myNotes");
    if (storedNotes) {
      setNotes(JSON.parse(storedNotes));
    }
  }, []);

  // Сохранение заметок в localStorage при каждом изменении
  useEffect(() => {
    localStorage.setItem("myNotes", JSON.stringify(notes));
  }, [notes]);

  // Добавление новой заметки
  const handleAddNote = () => {
    const newNote = {
      id: Date.now(),
      title: "New Note",
      items: ["Item 1", "Item 2"],
      date: new Date().toLocaleDateString(),
    };
    setNotes([newNote, ...notes]);
  };

  // Удаление
  const handleDelete = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  return (
    <div className="app-container">
      {!selectedNote && !isEditing && (
        <NoteList notes={notes} onSelect={setSelectedNote} onAdd={() => setIsEditing(true)} />
      )}
      {selectedNote && (
        <NoteView note={selectedNote} onBack={() => setSelectedNote(null)} />
      )}
      {isEditing && (
        <NoteEditor onSave={addNote} onCancel={() => setIsEditing(false)} />
      )}
      
    <div className="note-list">
      <div className="grid">
        {notes.map((note) => (
          <div className="note-card" key={note.id}>
            <div className="note-header">
              <h3>{note.title}</h3>
              <button className="delete-btn" onClick={() => handleDelete(note.id)}>
                🗑️
              </button>
            </div>
            <ul>
              {note.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
            <p className="date">{note.date}</p>
          </div>
        ))}
      </div>

      <button className="add-button" onClick={handleAddNote}>＋</button>
    </div>

    </div>

  );
}




export default App;


