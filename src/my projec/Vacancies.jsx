import { useVacancies } from './VacancyContext';
import { useState } from 'react';
import './Vacancies.css';

function Vacancies() {
  const { vacancies } = useVacancies();
  const [responses, setResponses] = useState({});

  const handleResponse = (id, value) => {
    setResponses(prev => ({ ...prev, [id]: value }));
  };

  const submitResponse = (id) => {
    alert(`📩 Отклик на вакансию ${id} отправлен!`);
    setResponses(prev => ({ ...prev, [id]: '' }));
  };

  return (
    <div className="vacancies-wrapper">
      <h2 className="vacancies-title">💼 Вакансии</h2>
      {vacancies.map((vacancy, idx) => (
        <div key={idx} className="vacancy-card">
          <div className="vacancy-title">{vacancy.category}</div>
          <div className="vacancy-company">{vacancy.company}</div>
          <div className="vacancy-details">
            💰 {vacancy.salary} | 🕒 {vacancy.schedule}
          </div>
          <div className="vacancy-description">{vacancy.description}</div>
          {vacancy.review && <div className="vacancy-details">ℹ️ {vacancy.review}</div>}

          <div className="response-form">
            <input
              type="text"
              placeholder="Ваш комментарий"
              value={responses[idx] || ''}
              onChange={e => handleResponse(idx, e.target.value)}
            />
            <button className="button" onClick={() => submitResponse(idx)}>Откликнуться</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Vacancies;
