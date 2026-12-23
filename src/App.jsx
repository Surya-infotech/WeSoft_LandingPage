import { Suspense, lazy, useEffect, useState } from 'react';
import { Navigate, Route, BrowserRouter as Router, Routes, useLocation } from 'react-router-dom';
import { Box, CircularProgress } from '@mui/material';
import Footer from './components/Footer';
import Navigation from './components/Navigation';
import DemoRequestModal from './components/DemoRequestModal';
import ErrorBoundary from './components/ErrorBoundary';
import ScrollToTopButton from './components/ScrollToTop';
import { LanguageProvider } from './context/LanguageContext.jsx';
import { useAppSettings } from './context/AppSettingsContext.jsx';
import Home from './pages/Home';
import ContactUs from './pages/ContactUs';
import './styles/main.scss';

const AboutUs = lazy(() => import('./pages/AboutUs'));
const DataDeletionPolicy = lazy(() => import('./pages/DataDeletionPolicy'));
const FAQPage = lazy(() => import('./pages/FAQPage'));
const FeaturesPage = lazy(() => import('./pages/FeaturesPage'));
const FeatureDetailPage = lazy(() => import('./pages/FeatureDetailPage'));
const OwnerLogin = lazy(() => import('./pages/General/Signin.jsx'));
const OwnerSignUp = lazy(() => import('./pages/General/Signup.jsx'));
const Pricing = lazy(() => import('./pages/Pricing'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsAndConditions = lazy(() => import('./pages/TermsAndConditions'));
const RefundPolicy = lazy(() => import('./pages/RefundPolicy'));
const UpcomingFeatures = lazy(() => import('./pages/UpcomingFeatures'));
const WhySavoryOps = lazy(() => import('./pages/WhySavoryOps'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const BlogDetailPage = lazy(() => import('./pages/BlogDetailPage'));
const SEOLandingPage = lazy(() => import('./pages/seo/SEOLandingPage'));

/** Immediately resets scroll position on route change. */
const ScrollToTop = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [location.pathname]);

  return null;
};

const PageLoaderFallback = () => (
  <Box
    sx={{
      minHeight: '60vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <CircularProgress size={34} sx={{ color: 'var(--primary-color, #028802)' }} />
  </Box>
);

/** Automatically forwards /white-label visitors to the marketing website portal */
const WhiteLabelRedirect = () => {
  useEffect(() => {
    const marketingUrl = import.meta.env.VITE_WHITELABEL_MARKETING_URL || 'https://marketing.savoryops.com';
    window.location.replace(marketingUrl);
  }, []);

  return null;
};

const AppContent = () => {
  const [scrollTop, setScrollTop] = useState(0);
  const location = useLocation();
  const { softwareName } = useAppSettings();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrollTop(window.pageYOffset);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const baseTitle = softwareName || 'SavoryOps';
    const path = location.pathname.toLowerCase();

    // Pages that manage their own rich SEO titles via SEOHead are preserved
    // Only auth pages without explicit titles need fallback handling
    if (path === '/signin') {
      document.title = `Sign In - ${baseTitle}`;
    } else if (path === '/signup') {
      document.title = `Sign Up - ${baseTitle}`;
    }
  }, [location.pathname, softwareName]);

  // Normalize trailing slashes: e.g. /features/ -> /features
  if (location.pathname.length > 1 && location.pathname.endsWith('/')) {
    return <Navigate to={location.pathname.replace(/\/+$/, '')} replace />;
  }

  // Redirect legacy /sitemap route directly to static sitemap.xml
  if (location.pathname.toLowerCase() === '/sitemap') {
    window.location.replace('/sitemap.xml');
    return null;
  }

  const currentPath = location.pathname.toLowerCase();
  const isAuthPage = currentPath === '/signin' || currentPath === '/signup';

  return (
    <div className="App">
      <ScrollToTop />

      {!isAuthPage && <Navigation />}

      <Suspense fallback={<PageLoaderFallback />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/features/:featureId" element={<FeatureDetailPage />} />
          <Route path="/why-savoryops" element={<WhySavoryOps />} />
          <Route path="/why-us" element={<WhySavoryOps />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/partnership" element={<Navigate to="/" replace />} />
          <Route path="/partners" element={<Navigate to="/" replace />} />
          <Route path="/partner" element={<Navigate to="/" replace />} />
          <Route path="/global-partnership" element={<Navigate to="/" replace />} />
          <Route path="/white-label" element={<WhiteLabelRedirect />} />
          <Route path="/white-label-license" element={<WhiteLabelRedirect />} />
          <Route path="/whitelabel" element={<WhiteLabelRedirect />} />
          <Route path="/upcoming-features" element={<UpcomingFeatures />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/faqs" element={<FAQPage />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
          <Route path="/terms" element={<Navigate to="/terms-and-conditions" replace />} />
          <Route path="/terms-of-service" element={<Navigate to="/terms-and-conditions" replace />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/privacy" element={<Navigate to="/privacy-policy" replace />} />
          <Route path="/refund-and-cancellation-policy" element={<RefundPolicy />} />
          <Route path="/refund-policy" element={<Navigate to="/refund-and-cancellation-policy" replace />} />
          <Route path="/cancellation-policy" element={<Navigate to="/refund-and-cancellation-policy" replace />} />
          <Route path="/data-deletion-policy" element={<DataDeletionPolicy />} />

          {/* Blog Routes */}
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blogs" element={<Navigate to="/blog" replace />} />
          <Route path="/blog/:slug" element={<BlogDetailPage />} />

          {/* Programmatic SEO Routes */}
          <Route path="/solutions/restaurant-pos-system" element={<SEOLandingPage clusterId="restaurant-pos-system" />} />
          <Route path="/solutions/kitchen-display-system" element={<SEOLandingPage clusterId="kitchen-display-system" />} />
          <Route path="/solutions/kitchen-order-ticket-system" element={<SEOLandingPage clusterId="kitchen-order-ticket-system" />} />
          <Route path="/solutions/restaurant-inventory-management" element={<SEOLandingPage clusterId="restaurant-inventory-management" />} />
          <Route path="/alternatives/toast-pos-alternative" element={<SEOLandingPage clusterId="toast-pos-alternative" />} />
          <Route path="/alternatives/square-pos-alternative" element={<SEOLandingPage clusterId="square-pos-alternative" />} />
          <Route path="/alternatives/touchbistro-alternative" element={<SEOLandingPage clusterId="touchbistro-alternative" />} />
          <Route path="/solutions/cloud-kitchen-pos-system" element={<SEOLandingPage clusterId="cloud-kitchen-pos-system" />} />
          <Route path="/resources/food-cost-percentage-guide" element={<SEOLandingPage clusterId="food-cost-percentage-guide" />} />

          {/* Auth Routes */}
          <Route path="/signin" element={<OwnerLogin />} />
          <Route path="/signup" element={<OwnerSignUp />} />
          <Route path="/Signin" element={<Navigate to="/signin" replace />} />
          <Route path="/SignIn" element={<Navigate to="/signin" replace />} />
          <Route path="/Signup" element={<Navigate to="/signup" replace />} />
          <Route path="/SignUp" element={<Navigate to="/signup" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>

      {!isAuthPage && <Footer />}
      {!isAuthPage && <DemoRequestModal />}

      {!isAuthPage && <ScrollToTopButton show={scrollTop > 300} onClick={scrollToTop} />}
    </div>
  );
};

function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <Router>
          <AppContent />
        </Router>
      </LanguageProvider>
    </ErrorBoundary>
  );
}

export default App;