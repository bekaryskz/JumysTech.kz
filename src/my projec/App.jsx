import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';
import Vacancies from './Vacancies';
import PostJob from './PostJob';
import { VacancyProvider } from './VacancyContext';
import Footer from './Footer';
import Header from './Header';
import News from './News';
import NewsDetail from './NewsDetail';


function App() {
  return (
    <VacancyProvider>
      <Router>
        <Header/>
        <div className="app-wrapper">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/vacancies" element={<Vacancies />} />
          <Route path="/post" element={<PostJob />} />
          <Route path="/news" element={<News/>} />
          <Route path="/news/:id" element={<NewsDetail />} />
          
          
        </Routes>
        <Footer/>
        </div>
      </Router>
    </VacancyProvider>
  );
}
export default App;



