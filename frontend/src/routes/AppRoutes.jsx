import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';

// Eagerly load primary landing page for fastest LCP
import Home from '../pages/Home';

// Lazy-load secondary routes for optimal bundle splitting
const About = lazy(() => import('../pages/About'));
const Login = lazy(() => import('../pages/Login'));
const Signup = lazy(() => import('../pages/Signup'));
const Enquire = lazy(() => import('../pages/Enquire'));
const Contact = lazy(() => import('../pages/Contact'));
const ActivitiesPage = lazy(() => import('../pages/ActivitiesPage'));
const Trekking = lazy(() => import('../pages/Trekking'));
const Expeditions = lazy(() => import('../pages/Expeditions'));
const Villages = lazy(() => import('../pages/Villages'));
const KailashTrek = lazy(() => import('../pages/KailashTrek'));
const ParticipantDetails = lazy(() => import('../pages/ParticipantDetails'));
const PaymentPage = lazy(() => import('../pages/PaymentPage'));
const CancellationPolicy = lazy(() => import('../pages/CancellationPolicy'));
const BlogHome = lazy(() => import('../pages/BlogHome'));
const BlogArticle = lazy(() => import('../pages/BlogArticle'));
const PrivacyPolicy = lazy(() =>
  import('../pages/LegalAndSupport').then((m) => ({ default: m.PrivacyPolicy }))
);
const ForgotPassword = lazy(() =>
  import('../pages/LegalAndSupport').then((m) => ({ default: m.ForgotPassword }))
);
const NotFound = lazy(() =>
  import('../pages/LegalAndSupport').then((m) => ({ default: m.NotFound }))
);

const PageLoader = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <div className="w-10 h-10 border-4 border-[#ff7a18] border-t-transparent rounded-full animate-spin" />
  </div>
);

const AppRoutes = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<BlogHome />} />
        <Route path="/blog/:slug" element={<BlogArticle />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/enquire" element={<Enquire />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/activities" element={<ActivitiesPage />} />
        <Route path="/trekking" element={<Trekking />} />
        <Route path="/trekking/:slug" element={<Trekking />} />
        <Route path="/trekking/:slug/dates" element={<Trekking />} />
        <Route path="/trekking/:slug/participants-details" element={<ParticipantDetails />} />
        <Route path="/trekking/:slug/Participants-details" element={<ParticipantDetails />} />
        <Route path="/trekking/:slug/participants-details/booking-payment" element={<PaymentPage />} />
        <Route path="/trekking/:slug/Participants-details/booking-payment" element={<PaymentPage />} />
        <Route path="/expeditions" element={<Expeditions />} />
        <Route path="/expeditions/:slug" element={<Expeditions />} />
        <Route path="/expeditions/:slug/dates" element={<Expeditions />} />
        <Route path="/expeditions/:slug/participants-details" element={<ParticipantDetails />} />
        <Route path="/expeditions/:slug/Participants-details" element={<ParticipantDetails />} />
        <Route path="/expeditions/:slug/participants-details/booking-payment" element={<PaymentPage />} />
        <Route path="/expeditions/:slug/Participants-details/booking-payment" element={<PaymentPage />} />
        <Route path="/villages" element={<Villages />} />
        <Route path="/kailash-trek" element={<KailashTrek />} />
        <Route path="/cancellation-policy" element={<CancellationPolicy />} />
        <Route path="/terms" element={<CancellationPolicy />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
