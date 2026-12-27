import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Mail, ArrowLeft, Compass } from 'lucide-react';
import { buildCloudinaryUrl, CLOUDINARY_ASSETS } from '../utils/cloudinary.js';

export function PrivacyPolicy() {
  const heroBg = buildCloudinaryUrl(CLOUDINARY_ASSETS.banners.contact, {
    width: 1600,
    quality: 'auto',
    format: 'auto',
  });

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">
      <div
        className="relative h-[28vh] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-3xl md:text-5xl font-bold text-white uppercase tracking-wider">
            Privacy Policy
          </h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12 md:py-16 space-y-8 leading-relaxed">
        <div className="flex items-center gap-2 text-sm text-[#ff7a18] font-semibold">
          <ShieldCheck size={18} />
          <span>Colway Expedition Data Protection &amp; Privacy Commitment</span>
        </div>

        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">1. Information We Collect</h2>
          <p className="text-gray-600">
            When you register an account, book a trek or expedition, submit a callback enquiry, or write a review, we collect only the details necessary to coordinate your trip safely — including your name, email address, phone number, emergency contact details, age, and trek preferences.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">2. How We Use Your Information</h2>
          <p className="text-gray-600">
            Your personal and participant information is used exclusively for trek permits, forest clearances, emergency safety coordination, booking confirmations, and customer support. We never sell or rent personal data to third parties.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">3. Security &amp; Payment Safety</h2>
          <p className="text-gray-600">
            Account passwords are stored using cryptographic hashing, and UPI payments are processed directly through your bank&apos;s verified UPI application without storing sensitive banking credentials on our servers.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">4. Contact &amp; Data Requests</h2>
          <p className="text-gray-600">
            To update or delete your account details, contact us at{' '}
            <a href="mailto:info.colwayexpedition@gmail.com" className="text-[#ff7a18] font-semibold hover:underline">
              info.colwayexpedition@gmail.com
            </a>{' '}
            or call <strong>+91 85807 79179</strong>.
          </p>
        </div>
      </div>
    </div>
  );
}

export function ForgotPassword() {
  const bgImg = buildCloudinaryUrl(CLOUDINARY_ASSETS.auth.loginimg, {
    width: 1920,
    quality: 'auto',
    format: 'auto',
  });

  return (
    <div
      className="relative min-h-[calc(100vh-80px)] bg-cover bg-center bg-no-repeat flex items-center justify-center px-4 py-16"
      style={{ backgroundImage: `url(${bgImg})` }}
    >
      <div className="bg-white/95 backdrop-blur-sm p-8 rounded-2xl shadow-2xl w-full max-w-[460px] text-gray-800">
        <div className="w-12 h-12 rounded-xl bg-orange-50 text-[#ff7a18] flex items-center justify-center mb-4">
          <Mail size={24} />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Password Assistance</h1>
        <p className="text-sm text-gray-600 leading-relaxed mb-6">
          Need to reset your Colway Expedition account password? Reach out to our support team from your registered email address and we will verify and reset your credentials promptly.
        </p>

        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm space-y-2 mb-6">
          <div>
            <span className="text-gray-500 block text-xs uppercase font-bold tracking-wider">Support Email</span>
            <a
              href="mailto:info.colwayexpedition@gmail.com?subject=Password%20Reset%20Request%20-%20Colway%20Expedition"
              className="text-[#ff7a18] font-semibold hover:underline break-all"
            >
              info.colwayexpedition@gmail.com
            </a>
          </div>
          <div>
            <span className="text-gray-500 block text-xs uppercase font-bold tracking-wider">WhatsApp / Helpline</span>
            <a href="tel:+918580779179" className="text-gray-800 font-semibold hover:text-[#ff7a18]">
              +91 85807 79179
            </a>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm font-semibold">
          <Link to="/login" className="inline-flex items-center gap-1.5 text-[#1a365d] hover:text-[#ff7a18]">
            <ArrowLeft size={16} />
            <span>Back to Login</span>
          </Link>
          <Link to="/contact" className="text-[#ff7a18] hover:underline">
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
}

export function NotFound() {
  return (
    <div className="min-h-[calc(100vh-180px)] bg-slate-50 flex items-center justify-center px-4 py-20">
      <div className="text-center max-w-md bg-white p-10 rounded-3xl shadow-xl border border-slate-200">
        <div className="w-16 h-16 rounded-2xl bg-orange-50 text-[#ff7a18] flex items-center justify-center mx-auto mb-5">
          <Compass size={32} />
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#ff7a18] font-bold mb-2">
          Error 404 • Off Trail
        </p>
        <h1 className="text-3xl font-extrabold text-[#1a365d] mb-3">Page Not Found</h1>
        <p className="text-sm text-slate-600 leading-relaxed mb-8">
          Looks like this trail doesn&apos;t exist or has moved. Head back to basecamp to explore our treks and expeditions.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="px-6 py-3 rounded-full bg-[#ff7a18] hover:bg-[#e66a15] text-white text-sm font-bold transition shadow-md"
          >
            Back to Home
          </Link>
          <Link
            to="/trekking"
            className="px-6 py-3 rounded-full border border-slate-300 hover:border-[#1a365d] text-slate-700 text-sm font-bold transition"
          >
            Explore Treks
          </Link>
        </div>
      </div>
    </div>
  );
}
