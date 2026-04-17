import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import FoodCard from '@/src/components/ui/FoodCard';
import { MENU_ITEMS } from '@/src/constants';

const categories = ['All', 'Nasta', 'Lunch', 'Dinner', 'Special'];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = activeCategory === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div className="container mx-auto px-4 pb-24">
      <header className="py-16 text-center">
        <motion.span
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sage font-bold uppercase tracking-widest text-xs mb-4 block"
        >
          Delicious & Nutritious
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-serif text-black font-bold mb-8"
        >
          Our <span className="italic opacity-60">Menu</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-black/60 max-w-2xl mx-auto font-medium"
        >
          From morning snacks to wholesome thalis, explore our variety of home-style preparations. 
          Everything is made fresh on order.
        </motion.p>
      </header>

      {/* Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-16">
        {categories.map((cat, i) => (
          <motion.button
            key={cat}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => setActiveCategory(cat)}
            className={`px-8 py-3 rounded-[4px] text-[11px] font-bold uppercase tracking-widest transition-all ${
              activeCategory === cat 
                ? 'bg-black text-white premium-shadow' 
                : 'bg-white text-black hover:bg-cream border border-cream shadow-sm'
            }`}
          >
            {cat}
          </motion.button>
        ))}
      </div>

      {/* Menu Grid */}
      <AnimatePresence mode="popLayout">
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredItems.map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Subscription Plans */}
      <section className="mt-32">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-black font-bold mb-4">Meal Subscriptions</h2>
          <p className="text-black/60 font-medium">Perfect for daily dining. Monthly plans available.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {[
            {
              name: 'Bachelor Plan',
              price: '2500',
              features: ['1 Time Meal (Lunch or Dinner)', 'Daily Delivery', 'Pure Veg', 'Weekly Special Menu', 'Cancel anytime'],
              accent: 'sage'
            },
            {
              name: 'Family Executive',
              price: '4800',
              features: ['2 Times Meal (Lunch & Dinner)', 'Daily Delivery', 'Pure Veg', 'Weekend Dessert included', 'Free delivery up to 3km'],
              accent: 'olive',
              popular: true
            }
          ].map((plan, i) => (
            <div 
              key={i} 
              className={`relative bg-white p-10 rounded-2xl border transition-transform hover:scale-105 ${
                plan.popular ? 'border-black shadow-2xl' : 'border-cream'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-black text-white px-6 py-1.5 rounded-[4px] text-[10px] font-bold uppercase tracking-widest">
                  Most Popular
                </span>
              )}
              <h3 className="text-2xl font-serif font-bold text-black mb-2">{plan.name}</h3>
              <div className="mb-8">
                <span className="text-4xl font-bold font-serif text-black">₹{plan.price}</span>
                <span className="text-black/40 font-medium">/month</span>
              </div>
              <ul className="space-y-4 mb-10">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-black/70 font-medium">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center text-white bg-black">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    </div>
                    {f}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-4 rounded-[4px] font-bold uppercase tracking-widest text-xs transition-all ${
                plan.popular ? 'bg-black text-white' : 'bg-cream text-black hover:bg-black hover:text-white'
              }`}>
                Choose {plan.name}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
