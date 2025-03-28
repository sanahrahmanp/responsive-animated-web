
import { useEffect, useRef, useState } from 'react';

const FleetSection = () => {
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
    <div className="bg-sand py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div 
            className="rounded-lg overflow-hidden"
            ref={sectionRef}
          >
            <img 
              src="/lovable-uploads/67f97c20-e820-42a5-81d7-4a964927e6c4.png" 
              alt="Fleet Staff" 
              className={`w-full h-auto transition-all duration-1000 ${
                isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
            />
          </div>
          
          <div className={`transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
          }`}>
            <h4 className="section-subtitle">Our Service Excellence</h4>
            <h2 className="section-title">Managed Fleet</h2>
            <p className="text-gray-600 mb-6">
              Our meticulously maintained fleet comprises the most advanced aircraft in the industry. Each plane undergoes rigorous safety checks and is equipped with cutting-edge technology to ensure your journey is not just safe, but exceptionally comfortable.
            </p>
            <p className="text-gray-600 mb-8">
              With an average fleet age of just 5.2 years, we operate one of the youngest and most efficient fleets in the skies, reducing our environmental footprint while providing you with the latest in-flight amenities.
            </p>
            <a href="#" className="gold-link">Learn More</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FleetSection;
