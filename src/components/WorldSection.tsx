
import { useEffect, useRef, useState } from 'react';
import { Globe } from 'lucide-react';

const WorldSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <div 
      ref={sectionRef}
      className="bg-navy text-white py-16 bg-cover bg-center relative"
      style={{
        backgroundImage: `linear-gradient(rgba(22, 34, 82, 0.9), rgba(22, 34, 82, 0.9)), url('/lovable-uploads/67f97c20-e820-42a5-81d7-4a964927e6c4.png')`
      }}
    >
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <Globe className={`w-16 h-16 text-gold mx-auto mb-6 transition-all duration-1000 ${
            isVisible ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-90'
          }`} />
          
          <h2 className={`text-3xl md:text-4xl font-light mb-6 transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            Explore the world
          </h2>
          
          <p className={`text-white/80 text-lg mb-8 transition-all duration-1000 delay-400 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            With our extensive network spanning six continents and over 150 destinations, your next adventure is just a flight away. Discover new cultures, cuisines, and landscapes with our carefully curated travel experiences designed to inspire and delight.
          </p>
          
          <button className={`bg-transparent hover:bg-white/10 border border-white text-white py-3 px-8 transition-all duration-300 delay-600 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            View Destinations
          </button>
        </div>
      </div>
    </div>
  );
};

export default WorldSection;
