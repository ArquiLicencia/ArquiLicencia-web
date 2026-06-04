import { BrowserRouter as Router, Routes, Route, ScrollRestoration, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { WhatsAppButton } from './components/layout/WhatsAppButton';
import { pushToDataLayer, trackWhatsAppClick, trackPhoneClick, trackPageView } from './lib/gtm';

// Lazy load pages (simulated with standard imports for simplicity in this turn)
import { Home } from './pages/Home';
import { ServiceDetails } from './pages/ServiceDetails';
import { ZoneDetails } from './pages/ZoneDetails';
import { BlogList } from './pages/BlogList';
import { BlogPostPage } from './pages/BlogPost';
import { Contact } from './pages/Contact';
import { Legal } from './pages/Legal';

function GTMTracker() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Page view tracking on routing changes
    // A microtask/timeout helps ensure document.title has finished updating
    const timer = setTimeout(() => {
      trackPageView(document.title);
    }, 100);
    return () => clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    // Tracking service page visits
    const servicePaths = [
      '/servicios/licencia-vut',
      '/servicios/licencia-actividad',
      '/servicios/cambio-de-uso',
      '/servicios/segregacion',
      '/servicios/agrupacion',
      '/servicios/apartamentos-rurales'
    ];

    if (servicePaths.some(path => pathname.startsWith(path))) {
      pushToDataLayer('view_service', { path: pathname });
    }
  }, [pathname]);

  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');

      if (anchor) {
        const href = anchor.href || '';
        
        // WhatsApp button clicks
        if (href.includes('wa.me') || href.includes('api.whatsapp.com') || href.includes('whatsapp')) {
          pushToDataLayer('click_whatsapp');
          trackWhatsAppClick();
        }
        
        // Phone number clicks
        if (href.startsWith('tel:')) {
          pushToDataLayer('click_phone');
          trackPhoneClick();
        }
      }
    };

    window.addEventListener('click', handleGlobalClick);
    return () => window.removeEventListener('click', handleGlobalClick);
  }, []);

  return null;
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <GTMTracker />
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/servicios/:slug" element={<ServiceDetails />} />
            <Route path="/zonas/:slug" element={<ZoneDetails />} />
            <Route path="/blog" element={<BlogList />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/contacto" element={<Contact />} />
            <Route path="/aviso-legal" element={<Legal type="aviso-legal" />} />
            <Route path="/privacidad" element={<Legal type="privacidad" />} />
            <Route path="/cookies" element={<Legal type="cookies" />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
