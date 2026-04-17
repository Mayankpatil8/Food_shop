import { motion } from 'motion/react';
import { ArrowRight, Utensils, ShieldCheck, Clock, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import FoodCard from '@/src/components/ui/FoodCard';
import { MENU_ITEMS, TESTIMONIALS } from '@/src/constants';

export default function Home() {
  const popularDishes = MENU_ITEMS.filter(item => item.tags?.includes('Best Seller') || item.tags?.includes('Popular'));

  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative px-4 overflow-hidden">
        <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="z-10"
          >
            <span className="inline-block px-4 py-1.5 bg-black text-white text-[10px] font-bold uppercase tracking-widest rounded-[4px] mb-6">
              Establish Since 2015
            </span>
            <h1 className="text-7xl md:text-[72px] font-serif text-black leading-[1.1] mb-8 tracking-tight font-normal">
              घर जैसा स्वाद,<br />हर दिन।
            </h1>
            <p className="text-lg md:text-xl text-black leading-relaxed mb-10 max-w-lg">
              Premium, hygienic, and homemade meals delivered to your doorstep. Experience the authenticity of Indian flavors at Kadambari Bhojnalaya.
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <Link
                to="/menu"
                className="btn-premium btn-premium-primary"
              >
                Order Now
              </Link>
              <Link
                to="/contact"
                className="btn-premium btn-premium-secondary"
              >
                View Menu
              </Link>
            </div>
          </motion.div>

          {/* Floating Food Images */}
          <div className="relative h-[500px] lg:h-full">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 md:w-[500px] md:h-[500px]"
            >
              <div className="w-full h-full rounded-full bg-sage-light/30 blur-3xl absolute animate-pulse" />
              <img
                src="images/pnr.png"
                alt="Delicious Indian Thali"
                className="w-full h-full object-cover rounded-full border-[15px] border-white premium-shadow relative z-10 brightness-[1.05] contrast-[1.1]"
                referrerPolicy="no-referrer"
              />
              
              {/* Badge elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-[15%] -right-10 bg-white shadow-2xl p-6 rounded-xl border border-cream z-20 hidden md:block w-[180px]"
              >
                <h4 className="text-[11px] uppercase font-bold tracking-widest text-black mb-2 opacity-60">Today's Special</h4>
                <p className="text-sm font-bold text-black leading-tight">Paneer Butter Masala & Garlic Naan</p>
                <span className="text-[10px] text-orange-600 font-bold block mt-2">BEST SELLER</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-10 -left-10 bg-white/90 backdrop-blur-md p-5 rounded-2xl shadow-xl z-20 hidden md:block"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-black p-2 rounded-full text-white">
                    <Clock size={20} />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-bold text-gray-400">Delivery</div>
                    <div className="text-sm font-bold text-black">Fast & Safe</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 border-t border-sage pt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { icon: '✓', title: 'Hygienic Prep', desc: 'FSSAI Certified Kitchen' },
            { icon: '☘', title: 'Fresh Ingredients', desc: 'Locally sourced daily' },
            { icon: '₹', title: 'Student Friendly', desc: 'Affordable monthly plans' },
          ].map((feature, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-5 group"
            >
              <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center shrink-0 font-bold text-xl">
                {feature.icon}
              </div>
              <div className="feature-text">
                <h5 className="text-lg font-serif font-bold text-black mb-1">{feature.title}</h5>
                <p className="text-black/80 text-sm">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Popular Dishes */}
      <section className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl">
            <span className="text-black/60 font-bold uppercase tracking-widest text-xs mb-4 block">Our Signature Items</span>
            <h2 className="text-4xl md:text-5xl font-serif text-black font-bold">Popular Among Foodies</h2>
          </div>
          <Link to="/menu" className="text-black font-bold flex items-center gap-2 group">
            Explore Full Menu <ArrowRight size={20} className="transition-transform group-hover:translate-x-2" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {popularDishes.map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* App Promotion / Subscription */}
      <section className="container mx-auto px-4">
        <div className="bg-olive rounded-[40px] overflow-hidden grid lg:grid-cols-2 items-center">
          <div className="p-12 lg:p-20 text-cream">
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8 leading-tight">
              Subscribe to Our <br /> <span className="text-sage-light">Monthly Mess Plan</span>
            </h2>
            <p className="text-cream/70 mb-10 text-lg">
              Starting at just ₹2500/month. Perfect for students and bachelor professionals. Use the promo code <span className="bg-sage-light text-olive px-2 py-0.5 rounded font-mono font-bold">HOME20</span> for 20% off your first month.
            </p>
            <div className="flex gap-4">
              <Link to="/contact" className="bg-sage-light text-olive px-8 py-4 rounded-full font-bold hover:bg-cream transition-all">
                Join Now
              </Link>
              <Link to="/menu" className="border border-cream/30 text-cream px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-all">
                Learn More
              </Link>
            </div>
          </div>
          <div className="h-full min-h-[400px]">
            <img
              src="https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Dining Experience"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-sage-light/20 py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h4 className="text-[11px] uppercase font-bold tracking-widest text-black mb-4 block opacity-60">Voice of Rau Residents</h4>
            <h2 className="text-4xl md:text-5xl font-serif text-black font-bold tracking-tight">What Our Customers Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-10 rounded-2xl border border-cream shadow-sm relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-sage-light/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-sage-light/20 transition-all duration-700" />
                <div className="flex items-center gap-4 mb-8">
                  <img src={t.avatar} alt={t.name} className="w-14 h-14 rounded-full border-4 border-cream" />
                  <div>
                    <h4 className="font-serif font-bold text-black">{t.name}</h4>
                    <p className="text-[10px] text-black/50 font-bold uppercase tracking-widest">{t.role}</p>
                  </div>
                </div>
                <p className="text-black/80 italic leading-relaxed relative z-10">
                  "{t.content}"
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
