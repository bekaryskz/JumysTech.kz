import { Link } from 'react-router-dom';
import './Home.css';
import GeminiConsultant from './GeminiConsultant';

export default function Home() {
  return (
    <div className="home-wrapper">
      <div className="home-content">
        <h1 className="home-title">
          Добро пожаловать в <span>JumysTech.kz</span>
        </h1>
        <p className="home-subtitle">
          Платформа для начинающих программистов, которые хотят найти свою первую работу или стажировку.
        </p>

        <GeminiConsultant />

        <div className="home-buttons">
          <Link to="/vacancies" className="button">🔎 Найти работу</Link>
          <Link to="/post" className="button button-secondary">📢 Разместить вакансию</Link>
        </div>
      </div>
    </div>
  );
}
