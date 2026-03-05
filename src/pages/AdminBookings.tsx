import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  Clock, 
  Users, 
  Phone, 
  Mail, 
  User as UserIcon,
  CheckCircle2,
  XCircle,
  Clock3,
  Search,
  ChevronDown,
  Filter,
  Trash2,
  Loader2
} from 'lucide-react';
import { db } from '../firebase';
import { collection, query, orderBy, onSnapshot, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { Reservation } from '../types';

export default function AdminBookings() {
  const [bookings, setBookings] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'confirmed' | 'cancelled'>('all');

  useEffect(() => {
    const q = query(collection(db, 'reservations'), orderBy('timestamp', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Reservation[];
      setBookings(data);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const updateStatus = async (id: string, status: string) => {
    try {
      await updateDoc(doc(db, 'reservations', id), { status });
    } catch (err) {
      console.error('Error updating status:', err);
    }
  };

  const deleteBooking = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this reservation?')) return;
    try {
      await deleteDoc(doc(db, 'reservations', id));
    } catch (err) {
      console.error('Error deleting reservation:', err);
    }
  };

  const filteredBookings = bookings.filter(b => {
    const matchesSearch = b.fullName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          b.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          b.phone.includes(searchQuery);
    const matchesFilter = filterStatus === 'all' || (b as any).status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center pt-32">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 pt-32 pb-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-2">Restaurant Bookings</h1>
            <p className="text-zinc-500">Manage all table reservations and guest inquiries.</p>
          </div>
          
          <div className="flex flex-wrap gap-4 w-full md:w-auto">
            <div className="relative flex-grow md:flex-grow-0">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600" />
              <input 
                type="text" 
                placeholder="Search guests..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full md:w-64 pl-12 pr-4 py-3 bg-zinc-900 border border-white/10 rounded-2xl text-white focus:outline-none focus:border-primary transition-all"
              />
            </div>
            <div className="relative flex-grow md:flex-grow-0">
              <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600" />
              <select 
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as any)}
                className="w-full md:w-48 pl-12 pr-10 py-3 bg-zinc-900 border border-white/10 rounded-2xl text-white focus:outline-none focus:border-primary transition-all appearance-none"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="cancelled">Cancelled</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredBookings.map((booking) => (
              <motion.div
                key={booking.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-zinc-900 p-6 md:p-8 rounded-[2.5rem] border border-white/5 flex flex-col lg:flex-row gap-8 items-start lg:items-center hover:border-white/10 transition-all"
              >
                {/* Guest Info */}
                <div className="flex items-center gap-6 flex-grow min-w-[250px]">
                  <div className="w-16 h-16 bg-zinc-950 rounded-2xl flex items-center justify-center border border-white/5 shrink-0">
                    <UserIcon className="text-zinc-700 w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">{booking.fullName}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-zinc-500">
                      <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" /> {booking.email}</span>
                      <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" /> {booking.phone}</span>
                    </div>
                  </div>
                </div>

                {/* Booking Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-grow">
                  <div className="space-y-1">
                    <p className="text-zinc-600 text-[10px] font-bold uppercase tracking-widest">Reservation Date</p>
                    <p className="text-white font-medium flex items-center gap-2"><Calendar className="w-4 h-4 text-primary" /> {booking.reservationDate}</p>
                  </div>
                </div>

                {/* Status & Actions */}
                <div className="flex flex-wrap items-center gap-4 w-full lg:w-auto pt-6 lg:pt-0 border-t lg:border-t-0 border-white/5">
                  <div className="flex gap-2">
                    <button 
                      onClick={() => updateStatus(booking.id!, 'confirmed')}
                      className={`p-3 rounded-xl transition-all ${ (booking as any).status === 'confirmed' ? 'bg-emerald-500 text-white' : 'bg-zinc-950 text-emerald-500 hover:bg-emerald-500/10'}`}
                      title="Confirm"
                    >
                      <CheckCircle2 className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => updateStatus(booking.id!, 'pending')}
                      className={`p-3 rounded-xl transition-all ${ (booking as any).status === 'pending' ? 'bg-amber-500 text-white' : 'bg-zinc-950 text-amber-500 hover:bg-amber-500/10'}`}
                      title="Set Pending"
                    >
                      <Clock3 className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => updateStatus(booking.id!, 'cancelled')}
                      className={`p-3 rounded-xl transition-all ${ (booking as any).status === 'cancelled' ? 'bg-red-500 text-white' : 'bg-zinc-950 text-red-500 hover:bg-red-500/10'}`}
                      title="Cancel"
                    >
                      <XCircle className="w-5 h-5" />
                    </button>
                  </div>
                  <button 
                    onClick={() => deleteBooking(booking.id!)}
                    className="p-3 bg-zinc-950 text-zinc-600 hover:text-white hover:bg-zinc-800 rounded-xl transition-all"
                    title="Delete"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredBookings.length === 0 && (
            <div className="text-center py-32 bg-zinc-900/30 rounded-[3rem] border border-dashed border-white/10">
              <Calendar className="w-16 h-16 text-zinc-800 mx-auto mb-6" />
              <p className="text-zinc-500 text-xl">No bookings found matching your filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
