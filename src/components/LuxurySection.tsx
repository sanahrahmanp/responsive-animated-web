
import { useEffect, useRef, useState } from 'react';

const LuxurySection = () => {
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
    <div className="bg-sand py-16" ref={sectionRef}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-2">
            <div className={`transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}>
              <h4 className="section-subtitle">Exceptional Comfort</h4>
              <h2 className="section-title">Luxury Perks</h2>
              <p className="text-gray-600 mb-6">
                Indulge in the finest comforts that air travel has to offer. Our premium cabins feature fully-flat beds with luxury bedding, gourmet dining crafted by world-renowned chefs, and an extensive selection of fine wines and spirits.
              </p>
              <p className="text-gray-600 mb-8">
                Enjoy personalized service from our highly trained cabin crew, dedicated to anticipating your needs before you even express them. From pre-flight champagne to arrival assistance, your journey with us is seamless luxury from start to finish.
              </p>
              <a href="#" className="gold-link">Learn More</a>
            </div>
          </div>
          
          <div className="order-1 md:order-1">
            <img 
              src="/lovable-uploads/67f97c20-e820-42a5-81d7-4a964927e6c4.png" 
              alt="Luxury Travel" 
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

export default LuxurySection;
