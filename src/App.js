import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from './homepage.jsx';
import ArticleBox from './compontants/articleBox.jsx';
import AdminArticle from './compontants/adminArticle.jsx';
import Articlereading from './compontants/articlereading.jsx';
import { CoursesIndex, CoursePage } from './compontants/courses.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/a/666' element={<AdminArticle />} />
        <Route path='/Articles/:articleId' element={<Articlereading />} />
        <Route path='/courses' element={<CoursesIndex />} />
        <Route path='/courses/:courseId' element={<CoursePage />} />
        <Route path='/courses/:courseId/:lessonId' element={<CoursePage />} />
        <Route path='/:typeArticle' element={<ArticleBox />} />
        <Route path='*' element={<ArticleBox />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
