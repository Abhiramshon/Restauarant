import React from 'react';
import { motion } from 'motion/react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  MessageCircle, 
  Clock, 
  Send,
  Instagram,
  Facebook,
  Twitter
} from 'lucide-react';

export default function Contact() {
  const whatsappNumber = '15551234567';
  const whatsappUrl = `https://wa.me/${whatsappNumber}`;

  return (
    <div className="pt-32 pb-24 bg-zinc-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6">Get in <span className="text-primary italic">Touch</span></h1>
          <p className="text-zinc-400 max-w-2xl mx-auto">Have a question, feedback, or just want to say hello? We'd love to hear from you. Reach out through any of the channels below.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-24">
          {/* Contact Cards */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-zinc-900 p-10 rounded-[2.5rem] border border-white/5 text-center space-y-6 hover:border-primary/30 transition-all"
          >
            <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto">
              <Phone className="text-primary w-8 h-8" />
            </div>
            <h3 className="text-white text-2xl font-bold">Call Us</h3>
            <p className="text-zinc-500">Available during opening hours for inquiries and bookings.</p>
            <p className="text-primary text-xl font-bold">+1 (555) 123-4567</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-zinc-900 p-10 rounded-[2.5rem] border border-white/5 text-center space-y-6 hover:border-primary/30 transition-all"
          >
            <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto">
              <Mail className="text-primary w-8 h-8" />
            </div>
            <h3 className="text-white text-2xl font-bold">Email Us</h3>
            <p className="text-zinc-500">Send us an email for events, catering, or general feedback.</p>
            <p className="text-primary text-xl font-bold">hello@luminagrill.com</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-zinc-900 p-10 rounded-[2.5rem] border border-white/5 text-center space-y-6 hover:border-primary/30 transition-all"
          >
            <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto">
              <MessageCircle className="text-primary w-8 h-8" />
            </div>
            <h3 className="text-white text-2xl font-bold">WhatsApp</h3>
            <p className="text-zinc-500">Quick chat for orders, table status, or instant support.</p>
            <a 
              href={whatsappUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block bg-[#25D366] text-white px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform"
            >
              Chat Now
            </a>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-24">
          {/* Contact Form */}
          <div className="bg-zinc-900 p-10 rounded-[3rem] border border-white/5">
            <h2 className="text-3xl font-bold text-white mb-8">Send a Message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  className="w-full px-6 py-4 bg-zinc-950 border border-white/10 rounded-2xl text-white focus:outline-none focus:border-primary transition-all"
                />
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  className="w-full px-6 py-4 bg-zinc-950 border border-white/10 rounded-2xl text-white focus:outline-none focus:border-primary transition-all"
                />
              </div>
              <input 
                type="text" 
                placeholder="Subject" 
                className="w-full px-6 py-4 bg-zinc-950 border border-white/10 rounded-2xl text-white focus:outline-none focus:border-primary transition-all"
              />
              <textarea 
                placeholder="Your Message" 
                rows={5}
                className="w-full px-6 py-4 bg-zinc-950 border border-white/10 rounded-2xl text-white focus:outline-none focus:border-primary transition-all resize-none"
              ></textarea>
              <button className="w-full btn-primary py-4 flex items-center justify-center gap-2">
                <Send className="w-5 h-5" />
                Send Message
              </button>
            </form>
          </div>

          {/* Location & Hours */}
          <div className="space-y-12">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-white">Visit Us</h2>
              <div className="flex items-start gap-4">
                <MapPin className="text-primary w-6 h-6 shrink-0" />
                <div>
                  <p className="text-white font-bold">Our Location</p>
                  <p className="text-zinc-500">123 Culinary Ave, Food District, New York, NY 10001</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="text-primary w-6 h-6 shrink-0" />
                <div>
                  <p className="text-white font-bold">Opening Hours</p>
                  <p className="text-zinc-500">Mon - Sat: 11:00 AM - 11:00 PM</p>
                  <p className="text-zinc-500">Sunday: 10:00 AM - 9:00 PM</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 rounded-2xl bg-zinc-900 border border-white/5 flex items-center justify-center text-zinc-400 hover:bg-primary hover:text-white transition-all">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="w-12 h-12 rounded-2xl bg-zinc-900 border border-white/5 flex items-center justify-center text-zinc-400 hover:bg-primary hover:text-white transition-all">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="w-12 h-12 rounded-2xl bg-zinc-900 border border-white/5 flex items-center justify-center text-zinc-400 hover:bg-primary hover:text-white transition-all">
                <Twitter className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="rounded-[3rem] overflow-hidden border border-white/5 h-[500px] relative">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.617543867613!2d-73.9854284!3d40.7484405!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1625500000000!5m2!1sen!2sus" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy"
            title="Restaurant Location"
          ></iframe>
        </div>
      </div>
    </div>
  );
}
