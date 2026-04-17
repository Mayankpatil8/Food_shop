import { motion } from 'motion/react';
import { GALLERY_IMAGES } from '@/src/constants';

export default function Gallery() {
  return (
    <div className="container mx-auto px-4 pb-24">
      <header className="py-16 text-center">
        <motion.span
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sage font-bold uppercase tracking-widest text-xs mb-4 block"
        >
          Visual Glimpse
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-serif text-black font-bold mb-8"
        >
          Our <span className="italic opacity-60">Gallery</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-black/60 max-w-2xl mx-auto font-medium"
        >
          Take a look at our kitchen hygiene, dining space, and the freshness of our ingredients. 
          We believe in transparency.
        </motion.p>
      </header>

      <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
        {GALLERY_IMAGES.map((img, i) => (
          <motion.div
            key={img.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="break-inside-avoid relative group cursor-pointer overflow-hidden rounded-2xl border-4 border-white shadow-xl"
          >
            <img 
              src={img.url} 
              alt={img.title} 
              className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-olive/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
              <span className="text-sage-light font-bold text-[10px] uppercase tracking-widest mb-2 block">
                {img.category}
              </span>
              <h3 className="text-white font-serif font-bold text-2xl">
                {img.title}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Decorative Full Width Image */}
      <section className="mt-32 relative h-[500px] rounded-2xl overflow-hidden">
        <img 
          src="https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=1600" 
          alt="Atmospheric Dining" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-center p-4">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">
              A space that feels like <span className="text-sage italic">Home.</span>
            </h2>
            <p className="text-white/80 text-lg">
              Visit us today and experience the warmth of true Indian hospitality.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
