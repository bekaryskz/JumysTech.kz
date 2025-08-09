

import { useNavigate } from 'react-router-dom';



import styles from './Projects.module.css';

const Projects = () => {
  const navigate = useNavigate()
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>My Projects</h2>
      <ul className={styles.list}>
        <li className={styles.item}>Project One</li>
        <li className={styles.item}>Project Two</li>
        <li className={styles.item}>Project Three</li>
          <button onClick={()=> navigate('/about')}>Go to About</button>
      </ul>
    </div>
  );
};

export default Projects;
