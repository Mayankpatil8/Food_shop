import React from 'react';
import { motion } from 'motion/react';
import { FoodItem } from '@/src/types';
import { ShoppingCart, Star } from 'lucide-react';

interface FoodCardProps {
  item: FoodItem;
  key?: string | number;
}

export default function FoodCard({ item }: FoodCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="bg-white rounded-xl overflow-hidden premium-shadow group border border-cream transition-all duration-300"
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          {item.tags?.map((tag) => (
            <span key={tag} className="bg-sage text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-[4px] shadow-sm">
              {tag}
            </span>
          ))}
          <span className="bg-olive/90 text-cream text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-[4px] shadow-sm">
            {item.category}
          </span>
        </div>
      </div>

      <div className="p-7">
        <div className="flex justify-between items-start mb-3 text-black">
          <h3 className="text-xl font-serif font-bold group-hover:opacity-70 transition-opacity leading-tight">
            {item.name}
          </h3>
          <span className="font-bold font-serif text-lg tracking-tighter">₹{item.price}</span>
        </div>
        
        <p className="text-black/80 text-[13px] leading-relaxed mb-8 line-clamp-2">
          {item.description}
        </p>

        <div className="flex items-center justify-between pt-6 border-t border-cream">
          <div className="flex items-center gap-1.5 text-yellow-600">
            <Star size={14} fill="currentColor" />
            <span className="text-[11px] font-bold text-black opacity-40 uppercase tracking-widest">4.9 Rating</span>
          </div>
          
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="btn-premium btn-premium-primary py-2.5 px-6 text-[11px] bg-black text-white hover:bg-black/90"
          >
            Order Now
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
