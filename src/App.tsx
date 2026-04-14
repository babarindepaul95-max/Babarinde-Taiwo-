/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import HowItWorks from './components/HowItWorks';
import FeaturedJobs from './components/FeaturedJobs';
import CTA from './components/CTA';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import SupportModal from './components/SupportModal';
import Dashboard from './components/Dashboard';
import ApplicationFormView from './components/ApplicationFormView';

export default function App() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isSupportModalOpen, setIsSupportModalOpen] = useState(false);
  const [isFormViewOpen, setIsFormViewOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [view, setView] = useState<'landing' | 'dashboard'>('landing');
  const [selectedApp, setSelectedApp] = useState<any>(null);

  const openLogin = () => {
    setAuthMode('login');
    setIsAuthModalOpen(true);
  };

  const openRegister = () => {
    setAuthMode('register');
    setIsAuthModalOpen(true);
  };

  const openSupport = () => {
    setIsSupportModalOpen(true);
  };

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setView('dashboard');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setView('landing');
  };

  const handleViewForm = (app: any) => {
    setSelectedApp(app);
    setIsFormViewOpen(true);
  };

  return (
    <div className="min-h-screen bg-surface selection:bg-primary-fixed selection:text-on-primary-fixed">
      <Navbar 
        onLoginClick={openLogin} 
        onRegisterClick={openRegister} 
        isLoggedIn={isLoggedIn}
        onDashboardClick={() => setView('dashboard')}
      />
      
      <main className="pt-20">
        {view === 'landing' ? (
          <>
            <Hero onBrowseClick={openLogin} />
            <Stats />
            <HowItWorks />
            <FeaturedJobs onApplyClick={openLogin} />
            <CTA onRegisterClick={openRegister} onSupportClick={openSupport} />
          </>
        ) : (
          <Dashboard onLogout={handleLogout} onViewForm={handleViewForm} />
        )}
      </main>
      <Footer onSupportClick={openSupport} />
      
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        initialMode={authMode} 
        onLoginSuccess={handleLoginSuccess}
      />

      <SupportModal
        isOpen={isSupportModalOpen}
        onClose={() => setIsSupportModalOpen(false)}
      />

      <ApplicationFormView
        isOpen={isFormViewOpen}
        onClose={() => setIsFormViewOpen(false)}
        application={selectedApp}
      />
    </div>
  );
}
