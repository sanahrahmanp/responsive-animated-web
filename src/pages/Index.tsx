
import { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import BookingSection from '@/components/BookingSection';
import VisaSection from '@/components/VisaSection';
import ServicesSection from '@/components/ServicesSection';
import FleetSection from '@/components/FleetSection';
import CharterSection from '@/components/CharterSection';
import LuxurySection from '@/components/LuxurySection';
import WorldSection from '@/components/WorldSection';
import NewsSection from '@/components/NewsSection';
import Footer from '@/components/Footer';

const Index = () => {
  useEffect(() => {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const href = this.getAttribute('href');
        if (!href) return;
        
        const target = document.querySelector(href);
        if (!target) return;
        
        target.scrollIntoView({
          behavior: 'smooth'
        });
      });
    });
    
    // Clean up on component unmount
    return () => {
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.removeEventListener('click', () => {});
      });
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <BookingSection />
      <VisaSection />
      <ServicesSection />
      <FleetSection />
      <CharterSection />
      <LuxurySection />
      <WorldSection />
      <NewsSection />
      <Footer />
    </div>
  );
};

export default Index;
