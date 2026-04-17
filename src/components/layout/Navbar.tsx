import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, UtensilsCrossed } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Menu', path: '/menu' },
  { name: 'Today\'s Menu', path: '/today-menu' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-md py-4 premium-shadow' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-10 md:px-14 flex justify-between items-center">
        <NavLink to="/" className="flex items-center gap-2 group">
          <span className="text-2xl font-serif font-bold text-black tracking-tight">
            Kadambari Bhojnalaya
          </span>
        </NavLink>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) => 
                `text-[13px] font-semibold uppercase tracking-widest transition-all hover:opacity-100 ${
                  isActive ? 'text-black border-b-2 border-black opacity-100' : 'text-black opacity-80'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <NavLink 
            to="/contact" 
            className="btn-premium btn-premium-primary py-3 px-6"
          >
            Order Now
          </NavLink>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-black p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-2xl py-6 px-4 flex flex-col gap-4 border-t border-cream"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) => 
                  `text-lg font-serif font-medium py-2 px-4 rounded-xl transition-colors ${
                    isActive ? 'bg-black text-white' : 'text-black/70 hover:bg-cream'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <NavLink 
              to="/contact" 
              className="bg-black text-white py-4 rounded-xl text-center font-bold mt-4"
            >
              Order Now via WhatsApp
            </NavLink>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
