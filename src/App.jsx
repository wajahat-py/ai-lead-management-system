import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import FormPage from './pages/FormPage';
import CaseStudyPage from './pages/CaseStudyPage';
import VideoNurturePage from './pages/VideoNurturePage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/apply" element={<FormPage />} />
        <Route path="/case-study" element={<CaseStudyPage />} />
        <Route path="/video-nurture" element={<VideoNurturePage />} />
      </Routes>
    </BrowserRouter>
  );
}
