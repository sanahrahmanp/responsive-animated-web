
import { useState } from 'react';
import { Calendar, MapPin, Plane, User } from 'lucide-react';

const BookingSection = () => {
  return (
    <div className="bg-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="animate-fade-in">
            <h2 className="section-title">Plan your trip and travel with confidence</h2>
            <div className="h-0.5 w-20 bg-gold mb-6"></div>
            <p className="text-gray-600 mb-6">
              Discover unmatched comfort and luxury at 40,000 feet. Our premium cabins are designed to make your journey as relaxing as your destination. From customized menus to flat-bed seats, every detail is perfected for your comfort.
            </p>
            <p className="text-gray-600 mb-8">
              Enjoy priority boarding, dedicated check-in counters, and access to our exclusive lounges worldwide. Our attentive cabin crew ensures your journey is smooth and memorable from take-off to landing.
            </p>
            <a href="#" className="btn-navy">Join us on our journey</a>
          </div>
          
          <div className="bg-white shadow-lg p-6 rounded-md animate-fade-in-right">
            <div className="flex justify-between mb-8">
              <button className="font-medium text-navy border-b-2 border-gold pb-2 px-4">Flight</button>
              <button className="font-medium text-gray-400 pb-2 px-4 hover:text-navy transition-colors">Hotel</button>
              <button className="font-medium text-gray-400 pb-2 px-4 hover:text-navy transition-colors">Car Rental</button>
            </div>
            
            <div className="space-y-4 mb-4">
              <div className="flex items-center p-3 border border-gray-200 rounded">
                <MapPin className="text-gold mr-2" size={20} />
                <input type="text" placeholder="From where?" className="w-full outline-none" />
              </div>
              
              <div className="flex items-center p-3 border border-gray-200 rounded">
                <Plane className="text-gold mr-2" size={20} />
                <input type="text" placeholder="To where?" className="w-full outline-none" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center p-3 border border-gray-200 rounded">
                  <Calendar className="text-gold mr-2" size={20} />
                  <input type="text" placeholder="Departure" className="w-full outline-none" />
                </div>
                
                <div className="flex items-center p-3 border border-gray-200 rounded">
                  <Calendar className="text-gold mr-2" size={20} />
                  <input type="text" placeholder="Return" className="w-full outline-none" />
                </div>
              </div>
              
              <div className="flex items-center p-3 border border-gray-200 rounded">
                <User className="text-gold mr-2" size={20} />
                <select className="w-full outline-none bg-transparent">
                  <option>1 Adult, Economy</option>
                  <option>2 Adults, Economy</option>
                  <option>1 Adult, Business</option>
                  <option>2 Adults, Business</option>
                </select>
              </div>
            </div>
            
            <button className="w-full bg-navy hover:bg-navy-light text-white py-3 transition-colors duration-300">
              Search
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingSection;
