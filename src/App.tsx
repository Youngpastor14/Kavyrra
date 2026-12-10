import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';

const ExperiencesPage = lazy(() =>
  import('./pages/ExperiencesPage').then((m) => ({ default: m.ExperiencesPage }))
);
const EventDetailPage = lazy(() =>
  import('./pages/EventDetailPage').then((m) => ({ default: m.EventDetailPage }))
);
const ArtistsPage = lazy(() =>
  import('./pages/ArtistsPage').then((m) => ({ default: m.ArtistsPage }))
);
const ArtistDetailPage = lazy(() =>
  import('./pages/ArtistDetailPage').then((m) => ({ default: m.ArtistDetailPage }))
);
const PrivateEventsPage = lazy(() =>
  import('./pages/PrivateEventsPage').then((m) => ({ default: m.PrivateEventsPage }))
);
const PartnershipsPage = lazy(() =>
  import('./pages/PartnershipsPage').then((m) => ({ default: m.PartnershipsPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const JournalPage = lazy(() =>
  import('./pages/JournalPage').then((m) => ({ default: m.JournalPage }))
);
const JournalDetailPage = lazy(() =>
  import('./pages/JournalDetailPage').then((m) => ({ default: m.JournalDetailPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);

function getPathFromHash(): string {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || raw === '') return '/';
  return raw.startsWith('/') ? raw : `/${raw}`;
}

function RouteLoadingFallback() {
  return (
    <div className="min-h-[70vh] bg-[#09090D] flex items-center justify-center pt-16">
      <div className="h-px w-24 bg-gradient-to-r from-transparent via-[#7228F5] to-transparent" />
    </div>
  );
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => getPathFromHash());
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPath(getPathFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((targetPath: string) => {
    const normalized = targetPath.startsWith('/') ? targetPath : `/${targetPath}`;
    if (window.location.hash !== `#${normalized}`) {
      window.location.hash = `#${normalized}`;
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setCurrentPath(normalized);
  }, []);

  const renderRoute = () => {
    if (currentPath === '/' || currentPath === '') {
      return <HomePage onNavigate={navigate} />;
    }
    if (currentPath === '/experiences') {
      return <ExperiencesPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/events/')) {
      const slug = currentPath.replace('/events/', '').split('/')[0];
      return <EventDetailPage slug={slug} onNavigate={navigate} />;
    }
    if (currentPath === '/artists') {
      return <ArtistsPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/artists/')) {
      const slug = currentPath.replace('/artists/', '').split('/')[0];
      return <ArtistDetailPage slug={slug} onNavigate={navigate} />;
    }
    if (currentPath === '/private-events') {
      return <PrivateEventsPage />;
    }
    if (currentPath === '/partnerships') {
      return <PartnershipsPage />;
    }
    if (currentPath === '/about') {
      return <AboutPage onNavigate={navigate} />;
    }
    if (currentPath === '/journal') {
      return <JournalPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/journal/')) {
      const slug = currentPath.replace('/journal/', '').split('/')[0];
      return <JournalDetailPage slug={slug} onNavigate={navigate} />;
    }
    if (currentPath === '/contact') {
      return <ContactPage />;
    }
    return <HomePage onNavigate={navigate} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#09090D] text-[#F4F2F8] font-sans">
      <Navbar currentPath={currentPath} onNavigate={navigate} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPath}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.04 : 0.14, ease: 'easeOut' }}
          >
            <Suspense fallback={<RouteLoadingFallback />}>{renderRoute()}</Suspense>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
