import { useEffect, useState } from 'react';
import { auth, db } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';

export default function PostVacancy() {
  const [userRole, setUserRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
        if (userDoc.exists()) {
          setUserRole(userDoc.data().role);
        }
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) return <p>Загрузка...</p>;

  if (userRole !== 'employer') {
    return <h2>❌ Только работодатели могут размещать вакансии</h2>;
  }

  return (
    <div>
      <h1>Разместить вакансию</h1>
      <form>
        <input type="text" placeholder="Название вакансии" required />
        <textarea placeholder="Описание" required></textarea>
        <button type="submit">Опубликовать</button>
      </form>
    </div>
  );
}