import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Calendar, 
  Phone, 
  Mail, 
  User as UserIcon,
  CheckCircle2,
  AlertCircle,
  Loader2
} from 'lucide-react';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import emailjs from '@emailjs/browser';

export default function Reservations() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    reservationDate: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // 1. Store in Firestore
      await addDoc(collection(db, 'reservations'), {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        reservationDate: formData.reservationDate,
        timestamp: serverTimestamp()
      });

      // 2. Send Email via EmailJS
      const templateParams = {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        reservationDate: formData.reservationDate,
      };

      await emailjs.send(
        'service_sr59b3a',
        'template_katfcol',
        templateParams,
        '_bTSzRxPljlSn-C0G'
      );

      setSuccess(true);
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        reservationDate: ''
      });
    } catch (err: any) {
      console.error('Reservation error:', err);
      setError('Failed to book table. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="pt-32 pb-24 bg-zinc-950 min-h-screen flex items-center justify-center px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-zinc-900 p-12 rounded-3xl border border-white/5 max-w-lg w-full text-center"
        >
          <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="w-10 h-10 text-emerald-500" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Reservation Confirmed!</h2>
          <p className="text-zinc-400 mb-8 leading-relaxed">
            Your reservation has been booked successfully. Please check your email for confirmation.
          </p>
          <button 
            onClick={() => setSuccess(false)}
            className="btn-primary w-full"
          >
            Book Another Table
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-zinc-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Info Side */}
          <div className="space-y-12">
            <div>
              <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6">Reserve Your <br /><span className="text-primary italic">Experience</span></h1>
              <p className="text-zinc-400 text-lg leading-relaxed max-w-lg">
                Whether it's a romantic dinner, a family celebration, or a business lunch, we provide the perfect setting for your special moments.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-xl">
                  <Phone className="text-primary w-6 h-6" />
                </div>
                <div>
                  <p className="text-white font-bold">Call Us Directly</p>
                  <p className="text-zinc-500">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-xl">
                  <Mail className="text-primary w-6 h-6" />
                </div>
                <div>
                  <p className="text-white font-bold">Email Support</p>
                  <p className="text-zinc-500">reservations@luminagrill.com</p>
                </div>
              </div>
            </div>

            <div className="bg-zinc-900/50 p-8 rounded-3xl border border-white/5">
              <h4 className="text-white font-bold mb-4">Reservation Policy</h4>
              <ul className="space-y-3 text-zinc-500 text-sm">
                <li>• We hold tables for 15 minutes after the reservation time.</li>
                <li>• For parties larger than 8, please call us directly.</li>
                <li>• Cancellations must be made at least 2 hours in advance.</li>
              </ul>
            </div>
          </div>

          {/* Form Side */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-zinc-900 p-8 md:p-12 rounded-3xl border border-white/5 shadow-2xl"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-zinc-400 ml-1">Full Name</label>
                <div className="relative">
                  <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600" />
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                    placeholder="John Doe"
                    className="w-full pl-12 pr-4 py-3 bg-zinc-950 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-zinc-400 ml-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600" />
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="john@example.com"
                    className="w-full pl-12 pr-4 py-3 bg-zinc-950 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-zinc-400 ml-1">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600" />
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="+1 (555) 000-0000"
                    className="w-full pl-12 pr-4 py-3 bg-zinc-950 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-zinc-400 ml-1">Date</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600" />
                  <input
                    type="date"
                    required
                    value={formData.reservationDate}
                    onChange={(e) => setFormData({...formData, reservationDate: e.target.value})}
                    className="w-full pl-12 pr-4 py-3 bg-zinc-950 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary transition-all"
                  />
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-2 text-red-500 bg-red-500/10 p-4 rounded-xl text-sm border border-red-500/20">
                  <AlertCircle className="w-4 h-4" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary py-4 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Confirm Reservation'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
