import { useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { HomePage } from './components/HomePage';
import {
  AboutUsPage,
  ARTICLE_DETAILS,
  ArticleDetailPage,
  AssociatePartnersPage,
  CaseStudiesPage,
  ContactUsPage,
  GalleryPage,
  NewsMediaPage,
  OurTeamPage,
  PRODUCT_DETAILS,
  ProductDetailPage,
  SustainabilityPage,
  TechSpecPage,
} from './components/SubPages';

function normalizePath(raw: string): string {
  const path = (raw || '/').split('?')[0].split('#')[0];
  if (path === '' || path === '/') return '/';
  return path.endsWith('/') ? path : `${path}/`;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );

  useEffect(() => {
    const onPopState = () => setCurrentPath(normalizePath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (path: string) => {
    const norm = normalizePath(path);
    if (norm !== currentPath) {
      window.history.pushState({}, '', norm);
      setCurrentPath(norm);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    if (currentPath === '/') return <HomePage onNavigate={navigate} />;
    if (currentPath === '/about-us/') return <AboutUsPage onNavigate={navigate} />;
    if (currentPath === '/our-associate-partners/')
      return <AssociatePartnersPage onNavigate={navigate} />;
    if (currentPath === '/our-team/') return <OurTeamPage onNavigate={navigate} />;
    if (currentPath === '/news-media/') return <NewsMediaPage onNavigate={navigate} />;
    if (currentPath in PRODUCT_DETAILS)
      return <ProductDetailPage path={currentPath} onNavigate={navigate} />;
    if (currentPath === '/case-studies/') return <CaseStudiesPage onNavigate={navigate} />;
    if (currentPath in ARTICLE_DETAILS)
      return <ArticleDetailPage path={currentPath} onNavigate={navigate} />;
    if (currentPath === '/tech-spec/') return <TechSpecPage onNavigate={navigate} />;
    if (currentPath === '/sustainability/') return <SustainabilityPage onNavigate={navigate} />;
    if (currentPath === '/gallery/') return <GalleryPage onNavigate={navigate} />;
    if (currentPath === '/contact-us/') return <ContactUsPage onNavigate={navigate} />;
    return <HomePage onNavigate={navigate} />;
  };

  return (
    <Layout currentPath={currentPath} onNavigate={navigate}>
      {renderPage()}
    </Layout>
  );
}
