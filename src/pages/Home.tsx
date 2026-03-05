import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  Star, 
  Clock, 
  Users, 
  ChefHat,
  Utensils
} from 'lucide-react';
import { MENU_ITEMS, REVIEWS } from '../constants';

export default function Home() {
  const featuredDishes = MENU_ITEMS.slice(0, 3);

  return (
    <div className="bg-zinc-950">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/restaurant-hero/1920/1080" 
            alt="Restaurant Interior" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="text-primary font-semibold tracking-widest uppercase mb-4 block">Welcome to Lumina</span>
            <h1 className="text-6xl md:text-8xl font-display font-bold text-white leading-tight mb-6">
              Elevate Your <br />
              <span className="text-primary italic">Dining Experience</span>
            </h1>
            <p className="text-xl text-zinc-300 mb-10 leading-relaxed max-w-xl">
              Discover a symphony of flavors crafted with passion. From farm-to-table freshness to artisanal techniques, every bite tells a story.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/menu" className="btn-primary flex items-center gap-2 px-8 py-4">
                Order Now <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/reservations" className="btn-outline px-8 py-4">
                Book a Table
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Floating elements */}
        <div className="absolute bottom-10 right-10 hidden lg:block animate-float">
          <div className="glass p-6 rounded-2xl flex items-center gap-4">
            <div className="bg-primary/20 p-3 rounded-xl">
              <ChefHat className="text-primary w-8 h-8" />
            </div>
            <div>
              <p className="text-white font-bold">Master Chef</p>
              <p className="text-zinc-400 text-sm">Award Winning Cuisine</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Signature Dishes</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">Hand-picked by our chef, these favorites represent the heart and soul of our kitchen.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredDishes.map((dish, index) => (
              <motion.div
                key={dish.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative bg-zinc-900 rounded-3xl overflow-hidden border border-white/5 hover:border-primary/30 transition-all"
              >
                <div className="h-64 overflow-hidden">
                  <img 
                    src={dish.image} 
                    alt={dish.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-white">{dish.name}</h3>
                    <span className="text-primary font-bold">${dish.price}</span>
                  </div>
                  <p className="text-zinc-400 text-sm mb-6 leading-relaxed">
                    {dish.description}
                  </p>
                  <Link to="/menu" className="text-white font-semibold flex items-center gap-2 group-hover:text-primary transition-colors">
                    Order Now <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-zinc-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img 
                src="https://picsum.photos/seed/chef-cooking/800/1000" 
                alt="Chef at work" 
                className="rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-8 -right-8 bg-primary p-8 rounded-3xl hidden md:block">
                <p className="text-white text-4xl font-bold">15+</p>
                <p className="text-white/80 text-sm uppercase tracking-wider">Years of Excellence</p>
              </div>
            </div>
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                Crafting Culinary <br />
                <span className="text-primary">Masterpieces</span> Daily
              </h2>
              <p className="text-zinc-400 text-lg leading-relaxed">
                We believe that great food starts with great ingredients. Our chefs work closely with local farmers to bring you the freshest seasonal produce, prepared with modern techniques and a touch of tradition.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center">
                    <Utensils className="text-primary w-6 h-6" />
                  </div>
                  <h4 className="text-white font-bold">Fresh Ingredients</h4>
                  <p className="text-zinc-500 text-sm">Sourced daily from local organic farms.</p>
                </div>
                <div className="space-y-3">
                  <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center">
                    <Clock className="text-primary w-6 h-6" />
                  </div>
                  <h4 className="text-white font-bold">Fast Delivery</h4>
                  <p className="text-zinc-500 text-sm">Hot and fresh food delivered to your door.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">What Our Guests Say</h2>
            <div className="flex justify-center gap-1 text-primary">
              {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-5 h-5 fill-current" />)}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-zinc-900/50 p-8 rounded-3xl border border-white/5"
              >
                <div className="flex items-center gap-4 mb-6">
                  <img src={review.image} alt={review.name} className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
                  <div>
                    <h4 className="text-white font-bold">{review.name}</h4>
                    <div className="flex gap-0.5 text-primary">
                      {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                    </div>
                  </div>
                </div>
                <p className="text-zinc-400 italic leading-relaxed">"{review.comment}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-8">Ready to taste the extraordinary?</h2>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/reservations" className="bg-white text-primary px-10 py-4 rounded-full font-bold text-lg hover:bg-zinc-100 transition-all shadow-xl">
              Book Your Table
            </Link>
            <Link to="/menu" className="bg-zinc-950 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-zinc-900 transition-all shadow-xl">
              View Our Menu
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
