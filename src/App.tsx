import React, { useState } from 'react';
import { LanguageProvider } from './i18n';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { FloatingCTAs } from './components/FloatingCTAs';
import { Hero } from './sections/Hero';
import { Statistics } from './sections/Statistics';
import { Benefits } from './sections/Benefits';
import { Services } from './sections/Services';
import { WhyChooseUs } from './sections/WhyChooseUs';
import { HowItWorks } from './sections/HowItWorks';
import { Portfolio } from './sections/Portfolio';
import { Testimonials } from './sections/Testimonials';
import { FAQSection } from './sections/FAQSection';
import { ContactSection } from './sections/ContactSection';
import { MapSection } from './sections/MapSection';
import { Footer } from './sections/Footer';

export const App: React.FC = () => {
  const [filterType, setFilterType] = useState<string>('all');
  const [filterDistrict, setFilterDistrict] = useState<string>('');

  const handleSearchFilter = (type: string, district: string) => {
    setFilterType(type);
    setFilterDistrict(district);
  };

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen flex flex-col selection:bg-gold-500 selection:text-white relative">
          <Navbar />
          <main className="flex-grow">
            <Hero onSearchFilter={handleSearchFilter} />
            <Statistics />
            <Benefits />
            <Services />
            <WhyChooseUs />
            <HowItWorks />
            <Portfolio filterType={filterType} filterDistrict={filterDistrict} />
            <Testimonials />
            <FAQSection />
            <ContactSection />
            <MapSection />
          </main>
          <Footer />
          <FloatingCTAs />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default App;
