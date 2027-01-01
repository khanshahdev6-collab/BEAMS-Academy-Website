import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ClassesPage } from './pages/ClassesPage';
import { TeachersPage } from './pages/TeachersPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { ContactPage } from './pages/ContactPage';
import { LUXURY_EASE } from './components/MotionPrimitives';
import type { PageRoute } from './config/academy';

const VALID_ROUTES: PageRoute[] = ['home', 'classes', 'teachers', 'admissions', 'contact'];

function parseHashRoute(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (VALID_ROUTES.includes(hash as PageRoute)) {
    return hash as PageRoute;
  }
  return 'home';
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() => parseHashRoute());

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentRoute(parseHashRoute());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((route: PageRoute) => {
    setCurrentRoute(route);
    const nextHash = route === 'home' ? '#/' : `#/${route}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const renderPage = () => {
    switch (currentRoute) {
      case 'classes':
        return <ClassesPage onNavigate={navigate} />;
      case 'teachers':
        return <TeachersPage />;
      case 'admissions':
        return <AdmissionsPage />;
      case 'contact':
        return <ContactPage />;
      case 'home':
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <Layout currentRoute={currentRoute} onNavigate={navigate}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentRoute}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.32, ease: LUXURY_EASE }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </Layout>
    </MotionConfig>
  );
}
