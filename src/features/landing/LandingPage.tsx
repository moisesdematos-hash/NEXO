import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { HeaderNav } from '../../components/layout/HeaderNav';
import { HeroSection } from './components/HeroSection';
import { SocialProofBar } from './components/SocialProofBar';
import { FeaturesSection } from './components/FeaturesSection';
import { ComparisonSection } from './components/ComparisonSection';
import { ProductivityCalculatorSection } from './components/ProductivityCalculatorSection';
import { MomentsSection } from './components/MomentsSection';
import { PricingSection } from './components/PricingSection';
import { ConceptSection } from './components/ConceptSection';
import { PrivacySection } from './components/PrivacySection';
import { FooterSection } from './components/FooterSection';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Se o Google redirecionar para a raiz com tokens OAuth, finalizar o login no callback.
    // Utilizadores autenticados podem visitar a página inicial livremente (ex.: ao clicar no logótipo).
    if (typeof window !== 'undefined') {
      const hash = window.location.hash;
      const search = window.location.search;
      if (hash.includes('access_token=') || search.includes('code=')) {
        navigate(`/auth/callback${search}${hash}`, { replace: true });
      }
    }
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col bg-[#fafafa] dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 selection:bg-indigo-500 selection:text-white transition-colors duration-200">
      <HeaderNav />
      <main className="flex-1">
        <HeroSection />
        <SocialProofBar />
        <FeaturesSection />
        <ComparisonSection />
        <ProductivityCalculatorSection />
        <MomentsSection />
        <PricingSection />
        <PrivacySection />
        <ConceptSection />
      </main>
      <FooterSection />
    </div>
  );
};

export default LandingPage;
