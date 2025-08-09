

import { useNavigate } from 'react-router-dom';


import styles from './Profile.module.css';

const Profile = () => {
  const navigate = useNavigate()
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>My Profile</h2>
      <p className={styles.description}>
        Hi! I'm a developer who loves creating clean and modern UIs.
      </p>
      
  <button onClick={()=> navigate('/project')}>Go to project</button>
    </div>
  );
};

export default Profile;


