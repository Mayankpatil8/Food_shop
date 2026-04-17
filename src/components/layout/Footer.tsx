import { NavLink } from 'react-router-dom';
import { UtensilsCrossed, Instagram, Facebook, Phone, MapPin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <UtensilsCrossed size={32} className="text-white" />
              <span className="text-2xl font-serif font-bold tracking-tighter text-white">
                Kadambari Bhojnalaya
              </span>
            </div>
            <p className="text-white/60 leading-relaxed mb-6">
              Serving the authentic taste of home with love and hygiene since 2015. 
              The most trusted food partner for students and families in Rau.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-xl font-bold mb-6">Explore</h4>
            <ul className="space-y-4 text-white/60">
              <li><NavLink to="/" className="hover:text-white transition-colors">Home</NavLink></li>
              <li><NavLink to="/menu" className="hover:text-white transition-colors">Our Menu</NavLink></li>
              <li><NavLink to="/today-menu" className="hover:text-white transition-colors">Today's Special</NavLink></li>
              <li><NavLink to="/gallery" className="hover:text-white transition-colors">Gallery</NavLink></li>
              <li><NavLink to="/about" className="hover:text-white transition-colors">About Us</NavLink></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-xl font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-white/60">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="shrink-0 text-white/40" />
                <span>Railway Station Road, Rau, Indore, MP 453331</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="shrink-0 text-white/40" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="shrink-0 text-white/40" />
                <span>info@kadambaribhojnalaya.com</span>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="font-serif text-xl font-bold mb-6">Opening Hours</h4>
            <ul className="space-y-3 text-white/60">
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span>Breakfast:</span>
                <span>8:00 AM - 11:00 AM</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span>Lunch:</span>
                <span>12:30 PM - 3:30 PM</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span>Dinner:</span>
                <span>7:30 PM - 10:30 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday:</span>
                <span className="text-white font-bold opacity-100">Closed for Dinner</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/30">
          <p>© {new Date().getFullYear()} Kadambari Bhojnalaya. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
