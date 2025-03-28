
import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <nav className={cn(
      "fixed w-full z-50 transition-all duration-300 py-4 px-4 md:px-8",
      isScrolled ? "bg-navy shadow-md py-2" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center">
          <Link to="/" className="text-white text-2xl font-semibold flex items-center">
            <svg className="w-8 h-8 mr-2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            AIR BLISS
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <NavItems />
        </div>

        {/* Mobile menu button */}
        <button className="md:hidden text-white" onClick={toggleMenu}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-navy shadow-md p-4 animate-fade-in">
          <div className="flex flex-col space-y-4">
            <NavItems mobile onClick={toggleMenu} />
          </div>
        </div>
      )}
    </nav>
  );
};

const NavItems = ({ mobile = false, onClick = () => {} }) => {
  return (
    <>
      <NavLink href="/" label="Home" onClick={onClick} />
      <NavLink href="/destinations" label="Destinations" onClick={onClick} />
      <NavLink href="/experience" label="Experience" onClick={onClick} />
      <NavLink href="/loyalty" label="Loyalty" onClick={onClick} />
      <NavLink href="/visa" label="Visa" onClick={onClick} />
      <NavLink href="/contact" label="Contact" onClick={onClick} />
      
      <div className={cn("flex items-center", mobile ? "flex-col space-y-4" : "space-x-4")}>
        <div className="nav-link flex items-center cursor-pointer">
          <span>EN</span>
          <ChevronDown size={16} />
        </div>
        <div className="nav-link flex items-center cursor-pointer">
          <span>Log In</span>
        </div>
      </div>
    </>
  );
};

const NavLink = ({ href, label, onClick }) => (
  <Link to={href} className="nav-link" onClick={onClick}>
    {label}
  </Link>
);

export default Navbar;
