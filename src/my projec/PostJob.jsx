import { useState } from 'react';
import { useVacancies } from './VacancyContext';
import './PostJob.css';

function PostJob() {
  const [vacancy, setVacancy] = useState({
    title: '',
    company: '',
    category: '',
    description: '',
    salary: '',
    schedule: '',
    review: '',
    image: '',
  });

  const { addVacancy } = useVacancies();

  const handleSubmit = (e) => {
    e.preventDefault();
    addVacancy(vacancy);
    alert("✅ Вакансия успешно опубликована!");

    setVacancy({
      title: '',
      company: '',
      category: '',
      description: '',
      salary: '',
      schedule: '',
      review: '',
      image: '',
    });
  };

  return (
    <div className="postjob-wrapper">
      <div className="postjob-container">
        <h2 className="postjob-title">📢 Разместить вакансию</h2>
        <form onSubmit={handleSubmit} className="postjob-form">
          <select value={vacancy.category} onChange={e => setVacancy({ ...vacancy, category: e.target.value })} required>
            <option value="">Выберите профессию</option>
            <option value="Frontend разработчик">Frontend разработчик</option>
            <option value="Backend разработчик">Backend разработчик</option>
            <option value="Fullstack разработчик">Fullstack разработчик</option>
            <option value="Data аналитик">Data аналитик</option>
            <option value="UX/UI дизайнер">UX/UI дизайнер</option>
            <option value="DevOps инженер">DevOps инженер</option>
          </select>

          <input
            type="text"
            placeholder="Компания"
            value={vacancy.company}
            onChange={e => setVacancy({ ...vacancy, company: e.target.value })}
            required
          />

          <input
            type="text"
            placeholder="Зарплата (например: 250 000 ₸)"
            value={vacancy.salary}
            onChange={e => setVacancy({ ...vacancy, salary: e.target.value })}
            required
          />

          <input
            type="text"
            placeholder="График (например: удалёнка, гибкий)"
            value={vacancy.schedule}
            onChange={e => setVacancy({ ...vacancy, schedule: e.target.value })}
            required
          />

          <input
            type="text"
            placeholder="URL логотипа компании"
            value={vacancy.image}
            onChange={e => setVacancy({ ...vacancy, image: e.target.value })}
          />

          <textarea
            placeholder="Описание вакансии"
            value={vacancy.description}
            onChange={e => setVacancy({ ...vacancy, description: e.target.value })}
            required
          />

          <textarea
            placeholder="Доп. комментарии или требования"
            value={vacancy.review}
            onChange={e => setVacancy({ ...vacancy, review: e.target.value })}
          />

          <button type="submit" className="button">Опубликовать</button>
        </form>
      </div>
    </div>
  );
}

export default PostJob;