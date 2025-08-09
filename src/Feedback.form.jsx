import React, { useState } from 'react';

function FeedbackForm({ onAdd }) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [rating, setRating] = useState(5);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    onAdd({ name, message, rating });
    setName('');
    setMessage('');
    setRating(5);
  };

  return (
    <form className="feedback-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Атыңыз"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <textarea
        placeholder="Пікіріңізді жазыңыз..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <label>
        Баға (1–5):
        <select value={rating} onChange={(e) => setRating(Number(e.target.value))}>
          <option value={5}>5 - Керемет</option>
          <option value={4}>4 - Өте жақсы</option>
          <option value={3}>3 - Жақсы</option>
          <option value={2}>2 - Орташа</option>
          <option value={1}>1 - Нашар</option>
        </select>
      </label>
      <button type="submit">Жіберу</button>
    </form>
  );
}

export default FeedbackForm;
