import { motion } from 'motion/react';
import { Heart, UserCheck, Sprout } from 'lucide-react';

export default function About() {
  return (
    <div className="pb-24">
      {/* Header */}
      <section className="container mx-auto px-4 py-16 text-center">
        <motion.span
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sage font-bold uppercase tracking-widest text-xs mb-4 block"
        >
          Our Heritage
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-serif text-black font-bold mb-8"
        >
          Dedicated to <span className="italic opacity-70">Taste & Hygiene</span>
        </motion.h1>
      </section>

      {/* Story Section */}
      <section className="container mx-auto px-4 grid lg:grid-cols-2 gap-20 items-center mb-32">
        <motion.div
           initial={{ opacity: 0, x: -30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           className="relative"
        >
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-sage-light rounded-full -z-10" />
          <img 
            src="https://images.pexels.com/photos/4253302/pexels-photo-4253302.jpeg?auto=compress&cs=tinysrgb&w=1200" 
            alt="Cooking with Love" 
            className="rounded-[3rem] shadow-2xl relative z-10"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-xl shadow-xl z-20 hidden lg:block border border-cream">
             <div className="flex items-center gap-4 text-black">
                <div className="text-4xl font-serif font-bold">10+</div>
                <div className="text-[10px] font-bold uppercase tracking-widest leading-tight opacity-60">
                   Years of <br /> Excellence
                </div>
             </div>
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, x: 30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           className="space-y-8"
        >
          <h2 className="text-4xl font-serif font-bold text-black leading-tight">
            How Kadambari Bhojnalaya started with a simple vision.
          </h2>
          <p className="text-black/80 leading-relaxed text-lg">
            Our journey began in 2015 when our founder realized that students staying away from home in Rau faced a common problem: missing the authentic taste of their mother's cooking. Typical messes were oily and unhygienic.
          </p>
          <p className="text-black/80 leading-relaxed text-lg">
            Kadambari Bhojnalaya was born as a small family-run kitchen with one core value: **Hygiene First**. We treat every customer like an extended family member, ensuring that the food is light on the stomach and rich in nutrition.
          </p>
          <div className="grid grid-cols-2 gap-8 pt-8 border-t border-cream">
             {[
               { icon: <Heart className="text-black" />, title: 'Made with Love', desc: 'Family recipes passed down.' },
               { icon: <UserCheck className="text-black" />, title: 'Student Trusted', desc: 'The most popular mess in Rau.' },
             ].map((item, i) => (
               <div key={i} className="flex gap-4">
                  <div className="shrink-0">{item.icon}</div>
                  <div>
                    <h4 className="font-bold text-black mb-1">{item.title}</h4>
                    <p className="text-[11px] text-black/60">{item.desc}</p>
                  </div>
               </div>
             ))}
          </div>
        </motion.div>
      </section>

      {/* Values */}
      <section className="bg-olive py-32 overflow-hidden relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
             <h2 className="text-4xl md:text-5xl font-serif font-bold text-cream mb-6">Our Core Values</h2>
             <p className="text-cream/60 max-w-xl mx-auto">What makes us stand out from traditional messes is our commitment to standards.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
             {[
               { title: 'Zero Compromise Hygiene', desc: 'Our kitchen maintains hospital-grade cleanliness standards at all times.' },
               { title: 'Home-Grown Ingredients', desc: 'We source spices and grains directly from farmers to ensure purity.' },
               { title: 'Empowering Community', desc: 'Our staff consists of local women, helping them achieve financial independence.' }
             ].map((v, i) => (
                <div key={i} className="bg-white/5 p-10 rounded-[3rem] border border-white/10 hover:bg-white/10 transition-all text-center group">
                   <div className="text-6xl font-serif font-bold text-sage-light/20 mb-6 group-hover:text-sage transition-colors">0{i+1}</div>
                   <h3 className="text-2xl font-serif font-bold text-cream mb-4">{v.title}</h3>
                   <p className="text-cream/60 leading-relaxed">{v.desc}</p>
                </div>
             ))}
          </div>
        </div>
      </section>
      
      {/* Team Info */}
      <section className="container mx-auto px-4 py-32">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
           <div className="lg:w-1/2">
              <span className="text-black/60 font-bold uppercase tracking-widest text-[11px] mb-4 block">Meet the Hands</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-black mb-8 tracking-tight">Meet Our Master Chefs</h2>
              <p className="text-black/70 text-lg mb-8 leading-relaxed">
                Our kitchen is led by cooks who have decades of experience in traditional Indian cuisine. They don't just cook; they craft experiences that take you back to your childhood memories.
              </p>
              <ul className="space-y-4">
                 {[
                   'Standardized cooking processes',
                   'Quality checks for every batch',
                   'Nutritional balance in every thali',
                   'Low oil and no artificial colors'
                 ].map(item => (
                   <li key={item} className="flex items-center gap-3 font-semibold text-black">
                      <Sprout size={20} className="text-black/40" /> {item}
                   </li>
                 ))}
              </ul>
           </div>
           <div className="lg:w-1/2 grid grid-cols-2 gap-4">
              <motion.img 
                 initial={{ y: 20, opacity: 0 }}
                 whileInView={{ y: 0, opacity: 1 }}
                 viewport={{ once: true }}
                 src="https://images.pexels.com/photos/4252139/pexels-photo-4252139.jpeg?auto=compress&cs=tinysrgb&w=600" 
                 alt="Chef preparing thali" 
                 className="rounded-[2rem] h-80 w-full object-cover"
                 referrerPolicy="no-referrer"
              />
              <motion.img 
                 initial={{ y: -20, opacity: 0 }}
                 whileInView={{ y: 0, opacity: 1 }}
                 viewport={{ once: true }}
                 transition={{ delay: 0.1 }}
                 src="https://images.pexels.com/photos/2544829/pexels-photo-2544829.jpeg?auto=compress&cs=tinysrgb&w=600" 
                 alt="Fresh ingredients" 
                 className="rounded-[2rem] h-80 w-full object-cover mt-12"
                 referrerPolicy="no-referrer"
              />
           </div>
        </div>
      </section>
    </div>
  );
}
