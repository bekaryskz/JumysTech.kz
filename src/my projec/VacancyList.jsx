import React from 'react';

function VacancyList({ vacancies }) {
  return (
    <section className="vacancies">
      <h2>🔥 Актуальные вакансии</h2>
      {vacancies.map((v) => (
        <div key={v.id} className="vacancy-card">
          <h3>{v.title}</h3>
          <p>Компания: {v.company}</p>
          <p>Локация: {v.location}</p>
          <p>Зарплата: {v.salary}</p>
        </div>
      ))}
    </section>
  );
}

export default VacancyList;