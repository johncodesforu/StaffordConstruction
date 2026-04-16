import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X, MapPin, Instagram, Facebook } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const location = useLocation();

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      scrolled ? "bg-white/95 backdrop-blur-md shadow-md py-0" : "bg-transparent py-2"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex flex-col">
            <span className={cn(
              "text-2xl font-black tracking-tighter leading-none transition-colors",
              scrolled || location.pathname !== '/' ? "text-gray-900" : "text-white"
            )}>STAFFORD</span>
            <span className={cn(
              "text-xs font-bold tracking-[0.2em] transition-colors",
              scrolled || location.pathname !== '/' ? "text-yellow-600" : "text-yellow-500"
            )}>CONSTRUCTION CO.</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-sm font-semibold tracking-wide transition-colors hover:text-yellow-500",
                  location.pathname === link.path 
                    ? "text-yellow-600" 
                    : (scrolled || location.pathname !== '/' ? "text-gray-600" : "text-white/90")
                )}
              >
                {link.name}
              </Link>
            ))}
            <a
              href="tel:9202329308"
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold transition-all transform hover:scale-105 active:scale-95",
                scrolled || location.pathname !== '/' 
                  ? "bg-gray-900 text-white hover:bg-yellow-600" 
                  : "bg-yellow-600 text-white hover:bg-yellow-500 shadow-lg shadow-yellow-600/20"
              )}
            >
              <Phone size={16} />
              <span>920-232-9308</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className={cn(
              "md:hidden p-2 transition-colors",
              scrolled || location.pathname !== '/' ? "text-gray-900" : "text-white"
            )}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-200 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "block px-3 py-4 text-base font-bold border-b border-gray-50",
                    location.pathname === link.path ? "text-yellow-600" : "text-gray-900"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4">
                <a
                  href="tel:9202329308"
                  className="flex items-center justify-center gap-2 bg-yellow-600 text-white w-full py-4 rounded-xl font-bold"
                >
                  <Phone size={20} />
                  <span>Call Now: 920-232-9308</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex flex-col mb-6">
              <span className="text-3xl font-black tracking-tighter text-white leading-none">STAFFORD</span>
              <span className="text-sm font-bold tracking-[0.2em] text-yellow-500">CONSTRUCTION CO.</span>
            </Link>
            <p className="text-gray-400 max-w-md mb-8">
              Quality concrete work you can count on. Serving Oshkosh, WI and surrounding areas with professional driveways, patios, and more.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link to="/" className="hover:text-yellow-500 transition-colors">Home</Link></li>
              <li><Link to="/services" className="hover:text-yellow-500 transition-colors">Services</Link></li>
              <li><Link to="/about" className="hover:text-yellow-500 transition-colors">About</Link></li>
              <li><Link to="/contact" className="hover:text-yellow-500 transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contact Info</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-yellow-500 shrink-0" />
                <span>4237 WI-21, Oshkosh, WI 54904</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-yellow-500 shrink-0" />
                <a href="tel:9202329308" className="hover:text-yellow-500 transition-colors">920-232-9308</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Stafford Construction Co. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-yellow-200 selection:text-yellow-900">
      <Navbar />
      <main>
        {children}
      </main>
      <Footer />

      {/* Mobile Sticky Call Button */}
      <div className="md:hidden fixed bottom-6 right-6 z-50">
        <a
          href="tel:9202329308"
          className="flex items-center justify-center w-16 h-16 bg-yellow-600 text-white rounded-full shadow-2xl animate-bounce"
        >
          <Phone size={28} />
        </a>
      </div>
    </div>
  );
};
