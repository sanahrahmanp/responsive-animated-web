
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Home } from "lucide-react";
import { Link } from "react-router-dom";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-grow flex items-center justify-center bg-sand py-20">
        <div className="text-center px-4 animate-fade-in">
          <h1 className="text-6xl font-light text-navy mb-4">404</h1>
          <div className="h-0.5 w-20 bg-gold mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 mb-8">The page you're looking for cannot be found.</p>
          <Link 
            to="/" 
            className="inline-flex items-center bg-navy hover:bg-navy-light text-white py-3 px-6 transition-colors duration-300"
          >
            <Home size={18} className="mr-2" />
            Return Home
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default NotFound;
