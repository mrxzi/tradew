import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import BrandScrollShowcase from './components/BrandScrollShowcase';
import PortfolioShowcase from './components/PortfolioShowcase';
import CryptoCalendar from './components/CryptoCalendar';
import PricingFaqFooter from './components/PricingFaqFooter';
import AuthModal from './components/AuthModal';

export default function App() {
  const [authMode, setAuthMode] = useState(null);

  return (
    <div className="min-h-screen bg-[#020306] text-white">
      <Navbar onOpenAuth={(mode) => setAuthMode(mode)} />
      <main>
        <HeroSection onOpenAuth={(mode) => setAuthMode(mode)} />
        <BrandScrollShowcase />
        <PortfolioShowcase />
        <CryptoCalendar />
        <PricingFaqFooter onOpenAuth={(mode) => setAuthMode(mode)} />
      </main>
      <AuthModal mode={authMode} onClose={() => setAuthMode(null)} />
    </div>
  );
}
