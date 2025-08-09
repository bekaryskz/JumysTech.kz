import { Link } from "react-router-dom";
import { newsData } from "./newsData";
import './News.css';

export default function News() {
  return (
    <div className="news-page">
      <h2 className="news-title">📰 Новости JumysTech</h2>
      <div className="news-list">
        {newsData.map(item => (
          <Link to={`/news/${item.id}`} key={item.id} className="news-card">
            <img src={item.image} alt="News" className="news-image" />
            <div className="news-content">
              <h3>{item.title}</h3>
              <p className="news-date">{item.date}</p>
              <p>{item.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}