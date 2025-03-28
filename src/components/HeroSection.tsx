
import { useEffect, useRef } from 'react';

const HeroSection = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const scrollPosition = window.scrollY;
        heroRef.current.style.backgroundPositionY = `${scrollPosition * 0.5}px`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div 
      ref={heroRef}
      className="relative h-screen bg-cover bg-center flex items-center"
      style={{ 
        backgroundImage: `linear-gradient(rgba(22, 34, 82, 0.7), rgba(22, 34, 82, 0.7)), url('/lovable-uploads/67f97c20-e820-42a5-81d7-4a964927e6c4.png')` 
      }}
    >
      <div className="container mx-auto px-4">
        <div className="max-w-3xl animate-fade-in">
          <h4 className="text-gold uppercase tracking-wider mb-2">Welcome to the new era of travel</h4>
          <h1 className="text-white text-4xl md:text-6xl font-light mb-6">The joy is coming back</h1>
          <p className="text-white/80 text-lg md:text-xl mb-8">
            Experience unprecedented luxury as we redefine air travel. Your journey begins with us.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-navy hover:bg-navy-light border border-white text-white py-3 px-8 transition-all duration-300">
              Book Now
            </button>
            <button className="border border-white text-white hover:bg-white hover:text-navy py-3 px-8 transition-all duration-300">
              Explore Services
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
