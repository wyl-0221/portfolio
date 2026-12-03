import { Route, Routes } from 'react-router';
import { SiteLayout } from './components/SiteLayout';
import { AboutPage, LabPage } from './pages/SectionPages';
import { ExplorerPage } from './pages/ExplorerPage';
import { CaseStudyPage, NotFoundPage } from './pages/ProjectPages';
import { IndexPage } from './pages/IndexPage';

export function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<ExplorerPage />} />
        <Route path="index" element={<IndexPage />} />
        <Route path="projects/:slug" element={<CaseStudyPage />} />
        <Route path="lab" element={<LabPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
