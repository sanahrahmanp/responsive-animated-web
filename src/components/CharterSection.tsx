
import { useEffect, useRef, useState } from 'react';

const CharterSection = () => {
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
    <div className="bg-white py-16" ref={sectionRef}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className={`order-2 md:order-1 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`}>
            <h4 className="section-subtitle">Exclusive Experience</h4>
            <h2 className="section-title">Our Charters</h2>
            <p className="text-gray-600 mb-6">
              Experience the ultimate in privacy and flexibility with our premium charter services. Design your journey exactly as you wish, from departure times to in-flight dining. Our charters offer a level of personalization unmatched in commercial aviation.
            </p>
            <p className="text-gray-600 mb-8">
              Whether for business or leisure, our dedicated charter team ensures every detail of your flight is handled with precision and care. Fly on your schedule, with your chosen amenities, to your exact destination.
            </p>
            <a href="#" className="gold-link">Learn More</a>
          </div>

          <div className="order-1 md:order-2">
            <img 
              src="/lovable-uploads/67f97c20-e820-42a5-81d7-4a964927e6c4.png" 
              alt="Charter Jet Interior" 
              className={`w-full h-auto rounded-lg transition-all duration-1000 delay-300 ${
                isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CharterSection;
