//import { Link } from 'react-router-dom';
//import './Header.css';

//export default function Header() {
  //return (
   // <header className="header">
     // <div className="header-container">
       // <Link to="/" className="logo">💼 JumysTech.kz</Link>

      //  <nav className="nav-links">
        //  <Link to="/">Главная</Link>
        //  <Link to="/vacancies">Найти работу</Link>
        //  <Link to="/post">Разместить вакансию</Link>
        //  <Link to="/news">Новости</Link>
       // </nav>
     // </div>
   // </header>
 // );
//}
import { Link } from 'react-router-dom';
import './Header.css';
import './modal.css';
import { useState, useEffect } from 'react';
import { auth,  } from './firebase';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';

export default function Header() {
  const [showModal, setShowModal] = useState(false);
  const [isRegister, setIsRegister] = useState(false);
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('candidate');

  // При загрузке страницы пробуем достать данные из localStorage
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        let savedRole = localStorage.getItem('userRole');

        if (!savedRole) {
          const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
          if (userDoc.exists()) {
            savedRole = userDoc.data().role;
            localStorage.setItem('userRole', savedRole);
          }
        }

        setUser({ ...currentUser, role: savedRole || 'candidate' });
      } else {
        setUser(null);
        localStorage.removeItem('userRole'); // очищаем при выходе
      }
    });

    return () => unsubscribe();
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const uid = userCredential.user.uid;
      const userDoc = await getDoc(doc(db, 'users', uid));
      if (userDoc.exists()) {
        const userRole = userDoc.data().role;
        localStorage.setItem('userRole', userRole);
      }
      setShowModal(false);
      setEmail('');
      setPassword('');
    } catch (error) {
      alert(error.message);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const uid = userCredential.user.uid;

      await setDoc(doc(db, 'users', uid), { email, role });
      localStorage.setItem('userRole', role);

      setShowModal(false);
      setEmail('');
      setPassword('');
    } catch (error) {
      alert(error.message);
    }
  };

  const handleLogout = () => {
    signOut(auth);
    localStorage.removeItem('userRole');
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">💼 JumysTech.kz</Link>

        <nav className="nav-links">
          <Link to="/">Главная</Link>
          <Link to="/vacancies">Найти работу</Link>
          <Link to="/post">Разместить вакансию</Link>
          <Link to="/news">Новости</Link>
        </nav>

        <div className="auth-section">
          {!user ? (
            <button className="login-btn" onClick={() => setShowModal(true)}>Войти</button>
          ) : (
            <>
              <span className="user-email">{user.email} ({user.role})</span>
              <button className="logout-btn" onClick={handleLogout}>Выйти</button>
            </>
          )}
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>{isRegister ? 'Регистрация' : 'Вход'}</h2>

            <form onSubmit={isRegister ? handleRegister : handleLogin}>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Пароль"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              {isRegister && (
                <>
                  <label>Выберите роль:</label>
                  <select value={role} onChange={(e) => setRole(e.target.value)}>
                    <option value="candidate">Кандидат</option>
                    <option value="employer">Работодатель</option>
                  </select>
                </>
              )}

              <button type="submit" className="button">
                {isRegister ? 'Зарегистрироваться' : 'Войти'}
              </button>
            </form>

            <p className="modal-switch">
              {isRegister ? 'Уже есть аккаунт?' : 'Нет аккаунта?'}{' '}
              <button
                type="button"
                onClick={() => setIsRegister(!isRegister)}
              >
                {isRegister ? 'Войти' : 'Зарегистрироваться'}
              </button>
            </p>

            <button onClick={() => setShowModal(false)} className="button button-secondary">
              Закрыть
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
