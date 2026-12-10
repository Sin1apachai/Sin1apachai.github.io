import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { LanguageContext } from './context';
import { Layout } from '../components/Layout';
import FrontPage from '../pages/FrontPage';
import {
  AboutPage,
  ExperiencePage,
  TechnologyPage,
  ResumePage,
  ContactPage,
} from '../pages/ProfilePages';
import { NotFound, StoryDetail, StoryListing } from '../pages/Stories';
import { getMetadata } from './metadata';
import { languageOf } from '../utils/routes';

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    const metadata = getMetadata(pathname);
    document.title = metadata.title;
    function setMeta(selector: string, attr: string, value: string) {
      document.querySelector(selector)?.setAttribute(attr, value);
    }
    setMeta('meta[name="description"]', 'content', metadata.description);
    setMeta('link[rel="canonical"]', 'href', metadata.canonical);
    setMeta('meta[property="og:title"]', 'content', metadata.title);
    setMeta('meta[property="og:description"]', 'content', metadata.description);
    setMeta('meta[property="og:url"]', 'content', metadata.canonical);
    setMeta('meta[property="og:type"]', 'content', metadata.story ? 'article' : 'website');
    setMeta('link[hreflang="en"]', 'href', metadata.alternates.en);
    setMeta('link[hreflang="th"]', 'href', metadata.alternates.th);
    setMeta('link[hreflang="x-default"]', 'href', metadata.alternates.en);
    const schema = document.querySelector('script[type="application/ld+json"]');
    if (schema) schema.textContent = JSON.stringify(metadata.jsonLd);
  }, [pathname]);
  return (
    <LanguageContext value={languageOf(pathname)}>
      <MotionConfig reducedMotion="user">
        <Layout>
          <Routes>
            {['', '/th'].map((prefix) => (
              <Route key={prefix} path={prefix || '/'}>
                <Route index element={<FrontPage />} />
                <Route path="about" element={<AboutPage />} />
                <Route path="experience" element={<ExperiencePage />} />
                <Route path="technology" element={<TechnologyPage />} />
                <Route path="resume" element={<ResumePage />} />
                <Route path="contact" element={<ContactPage />} />
                {(['projects', 'journal', 'architecture'] as const).map((section) => {
                  const kind =
                    section === 'projects'
                      ? 'project'
                      : section === 'journal'
                        ? 'article'
                        : 'architecture';
                  return (
                    <Route key={section} path={section}>
                      <Route index element={<StoryListing kind={kind} />} />
                      <Route path=":slug" element={<StoryDetail kind={kind} />} />
                    </Route>
                  );
                })}
              </Route>
            ))}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </MotionConfig>
    </LanguageContext>
  );
}
