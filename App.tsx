import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemGrid from './components/ProblemGrid';
import Results from './components/Results';
import DashboardPreview from './components/DashboardPreview';
import LiveDemo from './components/LiveDemo';
import Comparison from './components/Comparison';
import Timeline from './components/Timeline';
import CostComparison from './components/CostComparison';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import WhatWeDo from './components/WhatWeDo';
import HowItWorks from './components/HowItWorks';
import Pricing from './components/Pricing';
import UserStories from './components/UserStories';

type Page = 'home' | 'product' | 'how-it-works' | 'pricing' | 'stories';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden">
      <Navbar onNavigate={navigateTo} currentPage={currentPage} />
      <main>
        {currentPage === 'home' && (
          <>
            <Hero />
            <ProblemGrid />
            <Results />
            <DashboardPreview />
            <LiveDemo />
            <Comparison />
            <Timeline />
            <CostComparison />
            <FAQ />
          </>
        )}
        {currentPage === 'product' && (
          <WhatWeDo onNavigate={navigateTo} />
        )}
        {currentPage === 'how-it-works' && (
          <HowItWorks onNavigate={navigateTo} />
        )}
        {currentPage === 'pricing' && (
          <Pricing onNavigate={navigateTo} />
        )}
        {currentPage === 'stories' && (
          <UserStories onNavigate={navigateTo} />
        )}
      </main>
      <Footer onNavigate={navigateTo} />
    </div>
  );
};

export default App;