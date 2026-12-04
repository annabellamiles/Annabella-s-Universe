import { useState, useCallback } from 'react';
import { CinematicIntro } from './components/CinematicIntro';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AvatarSection } from './components/AvatarSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessAndSkillsSection } from './components/ProcessAndSkillsSection';
import { CommunityAndContactSection } from './components/CommunityAndContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [introComplete, setIntroComplete] = useState(false);
  const [selectedProjectType, setSelectedProjectType] = useState('');

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
  }, []);

  const handleSelectInquiryType = useCallback((projectType: string) => {
    setSelectedProjectType(projectType);
    const contactSection = document.getElementById('contact');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-[#09070D] text-white">
      <CustomCursor />

      {!introComplete && <CinematicIntro onComplete={handleIntroComplete} />}

      <Navbar />

      <main>
        <HeroSection />
        <AvatarSection />
        <AboutSection />
        <ServicesSection onSelectService={handleSelectInquiryType} />
        <PortfolioSection onInquireProject={handleSelectInquiryType} />
        <ProcessAndSkillsSection />
        <CommunityAndContactSection preselectedType={selectedProjectType} />
      </main>

      <Footer />
    </div>
  );
}
