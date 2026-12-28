import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from './homepage.jsx';
import { StreamPage } from './compontants/stream.jsx';
import ArticleBox from './compontants/articleBox.jsx';
import AdminArticle from './compontants/adminArticle.jsx';
import Articlereading from './compontants/articlereading.jsx';
import { CoursesIndex, CoursePage } from './compontants/courses.jsx';
import { LearnIndex, TrackPage, ChapterPage, CheatsheetPage } from './compontants/learn.jsx';
import { GuidesIndex, GuidePage } from './compontants/guides.jsx';
import ExplainPage from './compontants/explain.jsx';
import ServicesPage from './compontants/services.jsx';
import ToolsPage from './compontants/tools.jsx';
import PlaygroundPage from './compontants/playground.jsx';
import AgeCalculator from './compontants/ageCalculator.jsx';
import HijriDate from './compontants/hijriDate.jsx';
import GpaCalculator from './compontants/gpaCalculator.jsx';
import TafqeetTool from './compontants/tafqeetTool.jsx';
import SearchPage from './compontants/search.jsx';
import TabBar from './compontants/tabBar.jsx';
import RouteProgress from './compontants/loading.jsx';
import { StoreIndex, BookPage, ReleasePage, ReviewPage, PicksIndex, PickPage } from './store/store.jsx';
import CvEditor from './tools/cvEditor.jsx';
import PortfolioEditor from './tools/portfolioEditor.jsx';
import { CvView, PortfolioView } from './tools/publicView.jsx';

function App() {
  return (
    <BrowserRouter>
      {/* شريط تقدم أعلى الصفحة: يظهر عند كل تنقل، ويبقى ما دام شيء ينتظر بيانات. */}
      <RouteProgress />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/a/666' element={<AdminArticle />} />
        <Route path='/Articles/:articleId' element={<Articlereading />} />
        <Route path='/courses' element={<CoursesIndex />} />
        <Route path='/courses/:courseId' element={<CoursePage />} />
        <Route path='/courses/:courseId/:lessonId' element={<CoursePage />} />
        <Route path='/learn' element={<LearnIndex />} />
        <Route path='/cheatsheets' element={<CheatsheetPage />} />
        <Route path='/learn/:trackId' element={<TrackPage />} />
        <Route path='/learn/:trackId/cheatsheet' element={<CheatsheetPage />} />
        <Route path='/learn/:trackId/:chapterId' element={<ChapterPage />} />
        <Route path='/guides' element={<GuidesIndex />} />
        <Route path='/guides/:guideSlug' element={<GuidePage />} />
        <Route path='/explain' element={<ExplainPage />} />
        <Route path='/services' element={<ServicesPage />} />
        <Route path='/stream' element={<StreamPage />} />
        <Route path='/tools' element={<ToolsPage />} />
        <Route path='/tools/playground' element={<PlaygroundPage />} />
        <Route path='/tools/age' element={<AgeCalculator />} />
        <Route path='/tools/hijri' element={<HijriDate />} />
        <Route path='/tools/gpa' element={<GpaCalculator />} />
        <Route path='/tools/tafqeet' element={<TafqeetTool />} />
        {/* أدوات مجانية تنتهي برابط: سيرة PDF ورابط، ومحفظة على صفحة غير مدرجة. */}
        <Route path='/tools/cv' element={<CvEditor />} />
        <Route path='/tools/portfolio' element={<PortfolioEditor />} />
        <Route path='/cv/:id' element={<CvView />} />
        <Route path='/portfolio/:id' element={<PortfolioView />} />
        <Route path='/p/:id' element={<PortfolioView />} />
        <Route path='/search' element={<SearchPage />} />
        {/* المتجر: صفحة الإصدار قبل /store/:slug، وإلا أخذها المسار العام. */}
        <Route path='/store' element={<StoreIndex />} />
        <Route path='/store/release' element={<ReleasePage />} />
        <Route path='/store/review' element={<ReviewPage />} />
        <Route path='/store/:slug' element={<BookPage />} />
        <Route path='/picks' element={<PicksIndex />} />
        <Route path='/picks/:slug' element={<PickPage />} />
        <Route path='/:typeArticle' element={<ArticleBox />} />
        <Route path='*' element={<ArticleBox />} />
      </Routes>
      {/* شريط التنقل السفلي: يُخفيه CSS على الحاسب ويظهر على الهاتف وحده. */}
      <TabBar />
    </BrowserRouter>
  );
}

export default App;
