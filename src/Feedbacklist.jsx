import React from 'react';

function FeedbackList({ feedbacks }) {
  if (feedbacks.length === 0) return <p>Әзірге пікірлер жоқ.</p>;

  return (
    <div className="feedback-list">
      {feedbacks.map((f, index) => (
        <div className="feedback-card" key={index}>
          <strong>{f.name}</strong>
          <p>{f.message}</p>
          <small>Баға: {f.rating} / 5</small>
        </div>
      ))}
    </div>
  );
}

export default FeedbackList;