import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User as UserIcon, 
  Mail, 
  Camera, 
  LogOut, 
  Trash2, 
  Edit2, 
  Save, 
  X, 
  CheckCircle2, 
  AlertCircle,
  ShieldCheck,
  Calendar,
  ArrowRight
} from 'lucide-react';
import { User, signOut, deleteUser } from 'firebase/auth';
import { auth, db } from '../firebase';
import { doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { UserProfile } from '../types';
import { useNavigate, Link } from 'react-router-dom';

interface ProfileProps {
  user: User;
  profile: UserProfile | null;
}

export default function Profile({ user, profile }: ProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(profile?.name || '');
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/');
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const userDocRef = doc(db, 'users', user.uid);
      await updateDoc(userDocRef, { name });
      setIsEditing(false);
      setSuccess('Profile updated successfully!');
    } catch (err: any) {
      console.error(err);
      setError('Failed to update profile.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (!window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) return;
    setLoading(true);
    try {
      await deleteDoc(doc(db, 'users', user.uid));
      await deleteUser(user);
      navigate('/');
    } catch (err: any) {
      console.error(err);
      setError('Failed to delete account. You may need to re-authenticate.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 pt-32 pb-24 px-4">
      <div className="max-w-2xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-zinc-900 rounded-[3rem] border border-white/5 overflow-hidden shadow-2xl"
        >
          {/* Cover */}
          <div className="h-40 bg-gradient-to-r from-primary/20 to-orange-600/20"></div>
          
          <div className="px-8 pb-12 -mt-20">
            <div className="flex flex-col md:flex-row items-end gap-6 mb-12">
              <div className="relative group">
                <div className="w-40 h-40 bg-zinc-950 rounded-[2.5rem] border-4 border-zinc-900 flex items-center justify-center overflow-hidden shadow-2xl">
                  {photoPreview ? (
                    <img src={photoPreview} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <UserIcon className="w-16 h-16 text-zinc-700" />
                  )}
                </div>
                {isEditing && (
                  <label className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-[2.5rem] cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity">
                    <Camera className="text-white w-8 h-8" />
                    <input type="file" className="hidden" accept="image/*" />
                  </label>
                )}
              </div>
              
              <div className="flex-grow pb-4">
                <div className="flex items-center gap-3 mb-1">
                  <h1 className="text-3xl font-bold text-white">{profile?.name || 'Anonymous User'}</h1>
                  {profile?.isAdmin && (
                    <div className="bg-primary/20 text-primary px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" />
                      ADMIN
                    </div>
                  )}
                </div>
                <p className="text-zinc-500 flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  {user.email}
                </p>
              </div>

              {!isEditing && (
                <button 
                  onClick={() => setIsEditing(true)}
                  className="bg-zinc-800 text-white p-4 rounded-2xl hover:bg-zinc-700 transition-colors mb-4"
                >
                  <Edit2 className="w-5 h-5" />
                </button>
              )}
            </div>

            <AnimatePresence mode="wait">
              {isEditing ? (
                <motion.form 
                  key="edit-form"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  onSubmit={handleUpdateProfile}
                  className="space-y-8"
                >
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-zinc-400 ml-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-6 py-4 bg-zinc-950 border border-white/10 rounded-2xl text-white focus:outline-none focus:border-primary transition-all"
                    />
                  </div>
                  
                  <div className="flex gap-4">
                    <button type="submit" className="flex-grow btn-primary flex items-center justify-center gap-2">
                      <Save className="w-5 h-5" />
                      Save Changes
                    </button>
                    <button 
                      type="button" 
                      onClick={() => setIsEditing(false)}
                      className="px-8 bg-zinc-800 text-white rounded-full font-bold hover:bg-zinc-700 transition-all"
                    >
                      Cancel
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div 
                  key="profile-info"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-8"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-zinc-950/50 p-6 rounded-3xl border border-white/5">
                      <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-2">Member Since</p>
                      <p className="text-white font-medium">March 2026</p>
                    </div>
                    <div className="bg-zinc-950/50 p-6 rounded-3xl border border-white/5">
                      <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-2">Account Status</p>
                      <p className="text-emerald-500 font-medium flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4" />
                        Verified
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 pt-8 border-t border-white/5">
                    {profile?.isAdmin && (
                      <Link 
                        to="/admin/bookings" 
                        className="w-full flex items-center justify-between p-6 bg-primary/10 border border-primary/20 rounded-3xl group hover:bg-primary/20 transition-all"
                      >
                        <div className="flex items-center gap-4">
                          <div className="bg-primary p-3 rounded-2xl">
                            <Calendar className="text-white w-6 h-6" />
                          </div>
                          <div className="text-left">
                            <p className="text-white font-bold">Manage Bookings</p>
                            <p className="text-zinc-500 text-sm">View and manage all restaurant reservations</p>
                          </div>
                        </div>
                        <ArrowRight className="text-primary w-6 h-6 group-hover:translate-x-2 transition-transform" />
                      </Link>
                    )}

                    <button 
                      onClick={handleLogout}
                      className="w-full flex items-center gap-4 p-6 bg-zinc-950/50 border border-white/5 rounded-3xl text-zinc-400 hover:text-white hover:bg-zinc-900 transition-all"
                    >
                      <LogOut className="w-6 h-6" />
                      <span className="font-bold">Sign Out</span>
                    </button>

                    <button 
                      onClick={handleDeleteAccount}
                      className="w-full flex items-center gap-4 p-6 bg-red-500/5 border border-red-500/10 rounded-3xl text-red-500 hover:bg-red-500/10 transition-all"
                    >
                      <Trash2 className="w-6 h-6" />
                      <span className="font-bold">Delete Account</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {error && (
              <div className="mt-8 flex items-center gap-3 text-red-500 bg-red-500/10 p-4 rounded-2xl text-sm border border-red-500/20">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>{error}</span>
              </div>
            )}
            {success && (
              <div className="mt-8 flex items-center gap-3 text-emerald-500 bg-emerald-500/10 p-4 rounded-2xl text-sm border border-emerald-500/20">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>{success}</span>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
