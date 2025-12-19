import React, { useState, useEffect, Suspense } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { AppState, AuditData, BusinessProfile, NavigationPage } from './types';

// Lazy Load Pages to optimize initial bundle size
const Hero = React.lazy(() => import('./components/Hero'));
const LoadingAudit = React.lazy(() => import('./components/LoadingAudit'));
const Dashboard = React.lazy(() => import('./components/Dashboard'));
const Home = React.lazy(() => import('./components/Home'));
const TheProtocol = React.lazy(() => import('./components/TheProtocol'));
const Remediation = React.lazy(() => import('./components/Remediation'));
const Overwatch = React.lazy(() => import('./components/Overwatch'));
const Intelligence = React.lazy(() => import('./components/Intelligence'));
const DrVance = React.lazy(() => import('./components/DrVance'));
const Governance = React.lazy(() => import('./components/Governance'));
const SecureComms = React.lazy(() => import('./components/SecureComms'));
const Services = React.lazy(() => import('./components/Services'));
const ServiceSGE = React.lazy(() => import('./components/ServiceSGE'));
const ServiceLLM = React.lazy(() => import('./components/ServiceLLM'));
const ServiceAnswer = React.lazy(() => import('./components/ServiceAnswer'));
const TheLab = React.lazy(() => import('./components/TheLab'));
const RagReady = React.lazy(() => import('./components/RagReady'));
const KnowledgeGraphApi = React.lazy(() => import('./components/KnowledgeGraphApi'));
const GeoWhitepaper = React.lazy(() => import('./components/GeoWhitepaper'));
const AboutUs = React.lazy(() => import('./components/AboutUs'));
const Careers = React.lazy(() => import('./components/Careers'));
const Privacy = React.lazy(() => import('./components/Privacy'));
const TermsOfService = React.lazy(() => import('./components/TermsOfService'));
const Sitemap = React.lazy(() => import('./components/Sitemap'));
const PriorityBooking = React.lazy(() => import('./components/PriorityBooking'));

const PageLoader = () => (
  <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center font-mono">
    <div className="w-12 h-12 border-2 border-gray-800 border-t-red-600 rounded-full animate-spin mb-4"></div>
    <div className="text-[10px] text-gray-500 uppercase tracking-widest">Accessing Node...</div>
  </div>
);

const App: React.FC = () => {
  const [view, setView] = useState<AppState>(AppState.LANDING);
  const [currentPage, setCurrentPage] = useState<NavigationPage>(NavigationPage.HOME);
  const [profile, setProfile] = useState<BusinessProfile | null>(null);
  const [auditData, setAuditData] = useState<AuditData | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');

  useEffect(() => {
    if (window.location.pathname === '/briefing/priority') {
      setCurrentPage(NavigationPage.PRIORITY_BOOKING);
    }
    window.scrollTo(0, 0);
  }, [currentPage]);

  const handleNavigate = (page: NavigationPage) => {
    setCurrentPage(page);
  };

  const handleAuditRequest = async (inputProfile: BusinessProfile) => {
    setProfile(inputProfile);
    setView(AppState.SCANNING);
    setErrorMsg('');

    try {
      // Lazy load service to keep initial bundle light
      const { performAudit } = await import('./services/geminiService');
      
      // Increased minimum scan time to 40 seconds for deeper deep-dive research visualization
      const minScanTime = new Promise(resolve => setTimeout(resolve, 40000));
      const auditPromise = performAudit(inputProfile);
      const [_, result] = await Promise.all([minScanTime, auditPromise]);
      
      setAuditData(result);
      setView(AppState.RESULTS);
    } catch (error) {
      console.error(error);
      setErrorMsg("Forensic scan timed out. Retrying uplink...");
      setView(AppState.ERROR);
    }
  };

  const resetAudit = () => {
    setProfile(null);
    setAuditData(null);
    setView(AppState.LANDING);
  };

  const renderContent = () => {
    if (currentPage === NavigationPage.AUDIT) {
        if (view === AppState.SCANNING) return <LoadingAudit profile={profile} />;
        if (view === AppState.RESULTS && auditData && profile) return <Dashboard data={auditData} profile={profile} onReset={resetAudit} />;
        if (view === AppState.ERROR) {
            return (
              <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center p-4 text-center pt-20">
                  <div className="bg-red-900/20 border border-red-800 p-8 rounded-xl max-w-md">
                      <h2 className="text-xl font-bold text-red-500 mb-4 font-mono">SCAN_FAILURE</h2>
                      <p className="text-gray-300 mb-6 font-mono text-sm">{errorMsg}</p>
                      <button 
                          onClick={resetAudit}
                          className="px-6 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors font-mono uppercase text-xs"
                      >
                          Return to Start
                      </button>
                  </div>
              </div>
            );
        }
        return <Hero onSubmit={handleAuditRequest} />;
    }

    switch (currentPage) {
        case NavigationPage.HOME: return <Home onNavigate={handleNavigate} />;
        case NavigationPage.PROTOCOL: return <TheProtocol onNavigate={handleNavigate} />;
        case NavigationPage.CRISIS_RESPONSE: return <Remediation onNavigate={handleNavigate} />;
        case NavigationPage.RISK_INTELLIGENCE: return <Overwatch onNavigate={handleNavigate} />;
        case NavigationPage.BRIEFINGS: return <Intelligence onNavigate={handleNavigate} />;
        case NavigationPage.AUTHORITY: return <DrVance onNavigate={handleNavigate} />;
        case NavigationPage.GOVERNANCE: return <Governance onNavigate={handleNavigate} />;
        case NavigationPage.SECURE_COMMS: return <SecureComms onNavigate={handleNavigate} />;
        case NavigationPage.SERVICES: return <Services onNavigate={handleNavigate} />;
        case NavigationPage.SERVICE_SGE: return <ServiceSGE onNavigate={handleNavigate} />;
        case NavigationPage.SERVICE_LLM: return <ServiceLLM onNavigate={handleNavigate} />;
        case NavigationPage.SERVICE_ANSWER: return <ServiceAnswer onNavigate={handleNavigate} />;
        case NavigationPage.LAB: return <TheLab onNavigate={handleNavigate} />;
        case NavigationPage.RAG_READY: return <RagReady onNavigate={handleNavigate} />;
        case NavigationPage.KG_API: return <KnowledgeGraphApi onNavigate={handleNavigate} />;
        case NavigationPage.WHITEPAPER: return <GeoWhitepaper onNavigate={handleNavigate} />;
        case NavigationPage.ABOUT: return <AboutUs onNavigate={handleNavigate} />;
        case NavigationPage.CAREERS: return <Careers onNavigate={handleNavigate} />;
        case NavigationPage.PRIVACY: return <Privacy onNavigate={handleNavigate} />;
        case NavigationPage.TERMS: return <TermsOfService onNavigate={handleNavigate} />;
        case NavigationPage.SITEMAP: return <Sitemap onNavigate={handleNavigate} />;
        case NavigationPage.PRIORITY_BOOKING: return <PriorityBooking />;
        default: return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="antialiased text-slate-900 bg-gray-950 min-h-screen flex flex-col">
        {currentPage !== NavigationPage.PRIORITY_BOOKING && <Navbar onNavigate={handleNavigate} />}
        <main className="flex-grow">
            <Suspense fallback={<PageLoader />}>
                {renderContent()}
            </Suspense>
        </main>
        {currentPage !== NavigationPage.PRIORITY_BOOKING && <Footer onNavigate={handleNavigate} />}
    </div>
  );
};

export default App;