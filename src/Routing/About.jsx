
import { useNavigate } from 'react-router-dom';
import styles from './About.module.css';


const About = () => {
     const navigate = useNavigate()
  return (
    
      <div className={styles.container}>
        <h1 className={styles.title}>About Section</h1>
        <p>Мен React және Frontend технологияларын үйреніп жүрген жас маманмын.</p>

          
            <button onClick={()=> navigate('/profile')}>Go to Profile</button>
          
        </div>
      
    
  );
};

export default About;



