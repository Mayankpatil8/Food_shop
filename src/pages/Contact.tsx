import React from 'react';
import { motion } from 'motion/react';
import { Phone, MapPin, Mail, MessageSquare, Send } from 'lucide-react';

export default function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
  };

  return (
    <div className="container mx-auto px-4 pb-24">
      <header className="py-16 text-center">
        <motion.span
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sage font-bold uppercase tracking-widest text-xs mb-4 block"
        >
          Connect With Us
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-serif text-black font-bold mb-8"
        >
           Get <span className="italic opacity-60">In Touch</span>
        </motion.h1>
      </header>

      <div className="grid lg:grid-cols-2 gap-16 items-start">
        {/* Contact info & Map */}
        <div className="space-y-12">
           <div>
              <h2 className="text-3xl font-serif font-bold text-black mb-8">Reach Us Directly</h2>
              <div className="space-y-8">
                 <motion.div 
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-6 p-6 bg-white rounded-xl border border-cream transition-all group"
                 >
                    <div className="w-12 h-12 bg-cream text-black rounded-full flex items-center justify-center shrink-0 group-hover:bg-black group-hover:text-white transition-colors">
                       <MapPin size={24} />
                    </div>
                    <div>
                       <h4 className="font-bold text-black mb-1">Our Location</h4>
                       <p className="text-black/60 font-medium">Railway Station Road, Rau, Indore, MP 453331</p>
                    </div>
                 </motion.div>

                 <motion.div 
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-6 p-6 bg-white rounded-xl border border-cream transition-all group"
                 >
                    <div className="w-12 h-12 bg-cream text-black rounded-full flex items-center justify-center shrink-0 group-hover:bg-black group-hover:text-white transition-colors">
                       <Phone size={24} />
                    </div>
                    <div>
                       <h4 className="font-bold text-black mb-1">Call Us</h4>
                       <p className="text-black/60 font-medium">+91 98765 43210</p>
                    </div>
                 </motion.div>

                 <motion.div 
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-6 p-6 bg-white rounded-xl border border-cream transition-all group"
                 >
                    <div className="w-12 h-12 bg-cream text-black rounded-full flex items-center justify-center shrink-0 group-hover:bg-black group-hover:text-white transition-colors">
                       <MessageSquare size={24} />
                    </div>
                    <div>
                       <h4 className="font-bold text-black mb-1">Support</h4>
                       <p className="text-black/60 font-medium">support@kadambaribhojnalaya.com</p>
                    </div>
                 </motion.div>
              </div>
           </div>

           {/* Map Embed */}
           <div className="h-[400px] w-full rounded-[2.5rem] overflow-hidden shadow-2xl relative border-8 border-white">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14728.528409249454!2d75.8080612!3d22.6488426!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fc625da6c857%3A0x6dabc3d060fb8172!2sRau%2C%20Indore%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps"
              ></iframe>
           </div>
        </div>

        {/* Contact Form */}
        <motion.div 
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           className="bg-white p-10 md:p-14 rounded-2xl shadow-2xl border border-cream"
        >
           <h3 className="text-3xl font-serif font-bold text-black mb-8">Send a Message</h3>
           <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                 <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-black/40 mb-3">Name</label>
                    <input 
                       type="text" 
                       required
                       placeholder="Your Name"
                       className="w-full bg-cream/30 border border-cream px-6 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5 transition-all"
                    />
                 </div>
                 <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-black/40 mb-3">Email</label>
                    <input 
                       type="email" 
                       required
                       placeholder="Your Email"
                       className="w-full bg-cream/30 border border-cream px-6 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5 transition-all"
                    />
                 </div>
              </div>

              <div>
                 <label className="block text-[10px] font-bold uppercase tracking-widest text-black/40 mb-3">Service Interested In</label>
                 <select className="w-full bg-cream/30 border border-cream px-6 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5 transition-all appearance-none cursor-pointer">
                    <option>Daily Mess Subscription</option>
                    <option>Bulk Order / Party</option>
                    <option>Single Delivery</option>
                    <option>General Inquiry</option>
                 </select>
              </div>

              <div>
                 <label className="block text-[10px] font-bold uppercase tracking-widest text-black/40 mb-3">Message</label>
                 <textarea 
                    rows={5}
                    required
                    placeholder="How can we help you?"
                    className="w-full bg-cream/30 border border-cream px-6 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5 transition-all resize-none"
                 ></textarea>
              </div>

              <motion.button 
                 whileTap={{ scale: 0.98 }}
                 type="submit"
                 className="w-full bg-black text-white py-5 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-black/90 transition-all shadow-xl"
              >
                 Send Message <Send size={20} />
              </motion.button>
           </form>

           <div className="mt-12 pt-12 border-t border-cream text-center">
              <p className="text-gray-400 text-sm mb-6 uppercase tracking-widest font-bold">Or Connect via WhatsApp</p>
              <a 
                 href="https://wa.me/919876543210" 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="inline-flex items-center gap-3 bg-[#25D366] text-white px-10 py-5 rounded-full font-bold shadow-lg hover:bg-[#1eb956] transition-all"
              >
                 Order on WhatsApp
              </a>
           </div>
        </motion.div>
      </div>
    </div>
  );
}
