
import { useState } from 'react';

const VisaSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    nationality: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Visa application submitted:', formData);
    // Reset form or show success message
  };

  return (
    <div className="bg-sand py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 animate-fade-in">
          <h2 className="section-title text-center">DUBAI TOURIST VISA</h2>
          <div className="h-0.5 w-20 bg-gold mx-auto mb-6"></div>
        </div>
        
        <div className="max-w-lg mx-auto">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in">
            <div className="md:col-span-2">
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded outline-none focus:border-navy"
                required
              />
            </div>
            
            <div>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded outline-none focus:border-navy"
                required
              />
            </div>
            
            <div>
              <input
                type="tel"
                name="phone"
                placeholder="Phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded outline-none focus:border-navy"
                required
              />
            </div>
            
            <div className="md:col-span-2">
              <select
                name="nationality"
                value={formData.nationality}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded outline-none focus:border-navy bg-white"
                required
              >
                <option value="">Select Nationality</option>
                <option value="US">United States</option>
                <option value="UK">United Kingdom</option>
                <option value="CA">Canada</option>
                <option value="AU">Australia</option>
                <option value="IN">India</option>
                <option value="OT">Other</option>
              </select>
            </div>
            
            <div className="md:col-span-2 text-center">
              <button type="submit" className="bg-navy hover:bg-navy-light text-white py-3 px-12 transition-colors duration-300">
                Next
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default VisaSection;
