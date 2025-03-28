
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-navy text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link to="/" className="text-white text-2xl font-semibold flex items-center mb-4">
              <svg className="w-8 h-8 mr-2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              AIR BLISS
            </Link>
            <p className="text-white/70 mb-6">
              Redefining luxury air travel with exceptional service and unmatched comfort.
            </p>
            <div className="flex space-x-4">
              <SocialIcon icon={<Facebook size={20} />} />
              <SocialIcon icon={<Twitter size={20} />} />
              <SocialIcon icon={<Instagram size={20} />} />
              <SocialIcon icon={<Linkedin size={20} />} />
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-medium mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <FooterLink href="/about" label="About Us" />
              <FooterLink href="/destinations" label="Destinations" />
              <FooterLink href="/fleet" label="Our Fleet" />
              <FooterLink href="/loyalty" label="Loyalty Program" />
              <FooterLink href="/careers" label="Careers" />
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-medium mb-4">Support</h4>
            <ul className="space-y-2">
              <FooterLink href="/faq" label="FAQs" />
              <FooterLink href="/baggage" label="Baggage Information" />
              <FooterLink href="/special-assistance" label="Special Assistance" />
              <FooterLink href="/refunds" label="Refunds & Cancellations" />
              <FooterLink href="/contact" label="Contact Us" />
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-medium mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin className="text-gold mt-1 mr-3 flex-shrink-0" size={18} />
                <span className="text-white/70">123 Aviation Way, Dubai, UAE</span>
              </li>
              <li className="flex items-center">
                <Phone className="text-gold mr-3 flex-shrink-0" size={18} />
                <span className="text-white/70">+971 4 123 4567</span>
              </li>
              <li className="flex items-center">
                <Mail className="text-gold mr-3 flex-shrink-0" size={18} />
                <span className="text-white/70">info@airbliss.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-white/50 text-sm">
              &copy; {new Date().getFullYear()} Air Bliss. All rights reserved.
            </p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <FooterSmallLink href="/terms" label="Terms of Service" />
              <FooterSmallLink href="/privacy" label="Privacy Policy" />
              <FooterSmallLink href="/cookies" label="Cookie Policy" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

const SocialIcon = ({ icon }) => (
  <a href="#" className="bg-white/10 hover:bg-white/20 transition-colors duration-300 p-2 rounded-full">
    {icon}
  </a>
);

const FooterLink = ({ href, label }) => (
  <li>
    <Link to={href} className="text-white/70 hover:text-white transition-colors duration-300">
      {label}
    </Link>
  </li>
);

const FooterSmallLink = ({ href, label }) => (
  <Link to={href} className="text-white/50 hover:text-white text-sm transition-colors duration-300">
    {label}
  </Link>
);

export default Footer;
