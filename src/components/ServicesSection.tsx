
import { useState, useEffect, useRef } from 'react';
import { Check, Briefcase, Users } from 'lucide-react';

const ServicesSection = () => {
  return (
    <div className="bg-white py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="section-title text-center">Find the Best Service For You</h2>
          <div className="h-0.5 w-20 bg-gold mx-auto mb-6"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <ServiceCard 
            icon={<Briefcase className="text-white h-8 w-8 mb-4" />}
            title="Business Travel"
            description="Tailored services for corporate travelers with priority boarding and dedicated lounges."
            index={0}
          />
          
          <ServiceCard 
            icon={<Check className="text-white h-8 w-8 mb-4" />}
            title="Premium Cabins"
            description="Experience unparalleled luxury and comfort with our premium cabin offerings."
            index={1}
          />
          
          <ServiceCard 
            icon={<Users className="text-white h-8 w-8 mb-4" />}
            title="Family Services"
            description="Special care for families traveling with children, ensuring a pleasant journey."
            index={2}
          />
        </div>
      </div>
    </div>
  );
};

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}

const ServiceCard = ({ icon, title, description, index }: ServiceCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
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

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, []);

  return (
    <div 
      ref={cardRef}
      className={`rounded-2xl overflow-hidden shadow-lg flex flex-col items-center text-center transition-all duration-700 transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${index * 200}ms` }}
    >
      <div className="bg-navy w-full py-8 px-6">
        {icon}
        <h3 className="text-white text-xl font-medium">{title}</h3>
      </div>
      
      <div className="bg-white p-6 flex flex-col flex-grow">
        <p className="text-gray-600 mb-6 flex-grow">{description}</p>
        <a href="#" className="gold-link text-sm">Learn More</a>
      </div>
    </div>
  );
};

export default ServicesSection;
