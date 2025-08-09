import { useParams, Link } from "react-router-dom";
import { newsData } from "./newsData";
import './News.css';

export default function NewsDetail() {
  const { id } = useParams();
  const news = newsData.find(n => n.id === parseInt(id));

  if (!news) return <p>Статья не найдена</p>;

  return (
    <div className="news-detail">
      <h2>{news.title}</h2>
      <p className="news-date">{news.date}</p>
      <img src={news.image} alt={news.title} className="news-image-large" />
      <p>{news.content}</p>
      <Link to="/news" className="back-link">← Назад</Link>
    </div>
  );
}