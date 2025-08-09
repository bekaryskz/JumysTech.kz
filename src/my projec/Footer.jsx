import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <p className="footer-copy">
          © {new Date().getFullYear()} <span>JumysTech.kz</span> — Платформа для начинающих программистов
        </p>
        <div className="footer-contacts">
          <p>📧 <a href="mailto:support@jumystech.kz">support@jumystech.kz</a></p>
          <p>📱 <a href="tel:+77771234567">+7 777 123 45 67</a></p>
        </div>
      </div>
    </footer>
  );
}