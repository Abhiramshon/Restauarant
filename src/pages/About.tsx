import React from 'react';
import { motion } from 'motion/react';
import { ChefHat, Utensils, Award, Heart } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-32 pb-24 bg-zinc-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <span className="text-primary font-semibold tracking-widest uppercase">Our Story</span>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white leading-tight">
              A Legacy of <br /><span className="text-primary italic">Flavor & Passion</span>
            </h1>
            <p className="text-zinc-400 text-lg leading-relaxed">
              Founded in 2010, Lumina Grill & Bistro started as a small family-owned kitchen with a simple dream: to bring people together through the power of exceptional food. Over the years, we've grown into a culinary destination, but our core values remain the same.
            </p>
            <p className="text-zinc-400 text-lg leading-relaxed">
              We believe that every dish should be a masterpiece, crafted with the finest seasonal ingredients and a touch of innovation. Our kitchen is a laboratory of flavors, where traditional techniques meet modern inspiration.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-4">
              <div className="space-y-2">
                <h3 className="text-white text-3xl font-bold">150+</h3>
                <p className="text-zinc-500 text-sm uppercase tracking-wider">Unique Recipes</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-white text-3xl font-bold">25k+</h3>
                <p className="text-zinc-500 text-sm uppercase tracking-wider">Happy Guests</p>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img 
              src="https://picsum.photos/seed/restaurant-story/800/1000" 
              alt="Restaurant Interior" 
              className="rounded-3xl shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-8 -left-8 bg-zinc-900 p-8 rounded-3xl border border-white/5 hidden md:block">
              <Utensils className="text-primary w-12 h-12 mb-4" />
              <p className="text-white font-bold text-xl">Farm to Table</p>
              <p className="text-zinc-500 text-sm">100% Fresh Ingredients</p>
            </div>
          </motion.div>
        </div>

        {/* Chef Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32 bg-zinc-900/30 rounded-[3rem] p-8 md:p-16 border border-white/5">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <img 
              src="https://picsum.photos/seed/chef-portrait/800/800" 
              alt="Executive Chef" 
              className="rounded-3xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8 order-1 lg:order-2"
          >
            <span className="text-primary font-semibold tracking-widest uppercase">Meet the Chef</span>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white leading-tight">
              Chef <span className="text-primary">Julian Vance</span>
            </h2>
            <p className="text-zinc-400 text-lg leading-relaxed italic">
              "Cooking is not just about following a recipe; it's about understanding the soul of the ingredients and creating an emotional connection with the guest."
            </p>
            <p className="text-zinc-400 text-lg leading-relaxed">
              With over 20 years of experience in Michelin-starred kitchens across Europe and Asia, Chef Julian brings a global perspective to Lumina. His philosophy centers on simplicity, balance, and the relentless pursuit of perfection.
            </p>
            <div className="flex gap-6">
              <div className="flex flex-col items-center gap-2">
                <div className="bg-primary/10 p-4 rounded-2xl">
                  <Award className="text-primary w-8 h-8" />
                </div>
                <span className="text-zinc-500 text-xs font-bold uppercase">3 Michelin Stars</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="bg-primary/10 p-4 rounded-2xl">
                  <Heart className="text-primary w-8 h-8" />
                </div>
                <span className="text-zinc-500 text-xs font-bold uppercase">Passion Driven</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quality Statement */}
        <div className="text-center max-w-4xl mx-auto">
          <ChefHat className="text-primary w-16 h-16 mx-auto mb-8" />
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Our Commitment to Quality</h2>
          <p className="text-zinc-400 text-xl leading-relaxed italic">
            "At Lumina, we don't just serve food; we serve memories. Every plate that leaves our kitchen is a testament to our dedication to quality, freshness, and the art of hospitality. We invite you to join us and experience the difference that passion makes."
          </p>
        </div>
      </div>
    </div>
  );
}
