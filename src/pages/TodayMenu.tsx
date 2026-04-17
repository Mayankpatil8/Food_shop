import { motion } from 'motion/react';
import { Coffee, Sun, Moon, Flame } from 'lucide-react';

const todayMenu = {
  breakfast: {
    title: 'Aloo Paratha & Curd',
    time: '8:00 AM - 11:00 AM',
    items: ['2 Stuffed Aloo Paratha', 'Fresh Curd', 'Green Chutney', 'Special Chai'],
    icon: <Coffee />
  },
  lunch: {
    title: 'Paneer Masala Special Thali',
    time: '12:30 PM - 3:30 PM',
    items: ['Paneer Butter Masala', 'Aloo Zeera', 'Panchratna Dal', 'Steamed Rice', '4 Butter Roti', 'Gulab Jamun'],
    icon: <Sun />
  },
  dinner: {
    title: 'Light & Healthy Combo',
    time: '7:30 PM - 10:30 PM',
    items: ['Mix Veg Dry', 'Desi Ghee Dal Fry', 'Jeera Rice', '3 Phulka Roti', 'Salad'],
    icon: <Moon />
  }
};

export default function TodayMenu() {
  const currentDay = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <div className="container mx-auto px-4 pb-24">
      <header className="py-16 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-orange-50 text-orange-900 border border-orange-100 text-[10px] font-bold uppercase tracking-widest rounded-full mb-6">
          <Flame size={12} fill="currentColor" /> Dynamic Menu
        </div>
        <h1 className="text-5xl md:text-7xl font-serif text-black font-bold mb-4">
          Today's <span className="italic opacity-60">Special</span>
        </h1>
        <p className="text-black font-bold font-serif text-xl opacity-80">{currentDay}</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {Object.entries(todayMenu).map(([key, section], idx) => (
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.15 }}
            className="group"
          >
            <div className="relative bg-white rounded-2xl p-10 premium-shadow border border-cream overflow-hidden h-full">
              {/* Decorative accent */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-sage-light/10 rounded-full -mr-20 -mt-20 group-hover:scale-125 transition-transform duration-700" />
              
              <div className="flex justify-between items-start mb-10 relative z-10">
                <div className="w-16 h-16 bg-cream text-black rounded-xl flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors duration-500">
                  {section.icon}
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-black/50 block border-b border-black/10 pb-1 mb-1">
                    {key}
                  </span>
                  <span className="text-xs font-medium text-black/40">{section.time}</span>
                </div>
              </div>

              <h3 className="text-2xl font-serif font-bold text-black mb-6 relative z-10">
                {section.title}
              </h3>

              <div className="space-y-4 mb-20 relative z-10">
                {section.items.map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-black/20" />
                    <span className="text-black/80 font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <div className="absolute bottom-10 left-10 right-10 z-10">
                <button className="btn-premium btn-premium-secondary w-full py-4 uppercase text-xs">
                  Subscribe to {key}
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bonus Banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="mt-24 p-12 bg-olive rounded-3xl flex flex-col md:flex-row items-center justify-between gap-12 overflow-hidden relative"
      >
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="grid grid-cols-12 gap-4 h-full">
            {[...Array(24)].map((_, i) => (
              <div key={i} className="border-r border-cream h-full" />
            ))}
          </div>
        </div>
        
        <div className="relative z-10 max-w-lg">
          <h2 className="text-4xl font-serif font-bold text-cream mb-6">Ordering for a large group?</h2>
          <p className="text-cream/70 text-lg">
            Get special discounts on bulk orders for birthdays, housewarmings, or office parties. Min order ₹2000 for group discount.
          </p>
        </div>
        
        <div className="relative z-10 flex flex-col sm:flex-row gap-4">
          <button className="btn-premium btn-premium-primary bg-sage-light text-olive hover:bg-cream">
            Get a Quote
          </button>
          <button className="btn-premium btn-premium-secondary border-cream text-cream hover:bg-white/10">
            Contact Support
          </button>
        </div>
      </motion.div>
    </div>
  );
}
