
import { useState, useEffect, useRef } from 'react';

const NewsSection = () => {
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

  const newsItems = [
    {
      image: '/lovable-uploads/67f97c20-e820-42a5-81d7-4a964927e6c4.png',
      title: 'New Cabin Upgrades',
      date: 'May 15, 2023'
    },
    {
      image: '/lovable-uploads/67f97c20-e820-42a5-81d7-4a964927e6c4.png',
      title: 'Expanded Route Network',
      date: 'April 22, 2023'
    },
    {
      image: '/lovable-uploads/67f97c20-e820-42a5-81d7-4a964927e6c4.png',
      title: 'Partner Airlines Update',
      date: 'March 10, 2023'
    }
  ];

  return (
    <div className="bg-white py-16" ref={sectionRef}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h4 className={`section-subtitle transition-all duration-700 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}>Stay Updated</h4>
          <h2 className={`section-title text-center transition-all duration-700 delay-100 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}>Latest News & Highlights</h2>
          <div className={`h-0.5 w-20 bg-gold mx-auto mb-6 transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
          }`}></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {newsItems.map((item, index) => (
            <div 
              key={index}
              className={`shadow-md rounded-lg overflow-hidden bg-white transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
              }`}
              style={{ transitionDelay: `${index * 200 + 300}ms` }}
            >
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-52 object-cover"
              />
              <div className="p-6">
                <h3 className="text-navy text-xl font-medium mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm mb-4">{item.date}</p>
                <a href="#" className="gold-link text-sm">Read More</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewsSection;
