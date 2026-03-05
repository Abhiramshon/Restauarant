import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mail, 
  Lock, 
  User as UserIcon, 
  Camera, 
  ArrowRight, 
  AlertCircle, 
  CheckCircle2,
  Loader2,
  UtensilsCrossed
} from 'lucide-react';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  sendEmailVerification,
  sendPasswordResetEmail,
  signOut
} from 'firebase/auth';
import { auth, db } from '../firebase';
import { doc, setDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photo, setPhoto] = useState<File | null>(null);

  const navigate = useNavigate();

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setPhoto(file);
      setPhotoPreview(URL.createObjectURL(file));
    }
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      if (isLogin) {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        if (!userCredential.user.emailVerified) {
          setError('Please verify your email before logging in.');
          await signOut(auth);
          return;
        }
        navigate('/');
      } else {
        if (password !== confirmPassword) {
          setError('Passwords do not match');
          setLoading(false);
          return;
        }
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        
        // Add to Firestore
        await setDoc(doc(db, 'users', userCredential.user.uid), {
          name: name,
          email: email,
          photoFileName: photo ? photo.name : 'default.jpg',
          isAdmin: false, // Default to false
          createdAt: new Date().toISOString()
        });

        await sendEmailVerification(userCredential.user);
        await signOut(auth);
        setSuccess('Account created! Please check your email for verification.');
        setIsLogin(true);
      }
    } catch (err: any) {
      console.error(err);
      if (isLogin) {
        setError('Invalid email or password.');
      } else {
        setError(err.message || 'An error occurred during registration.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      await sendPasswordResetEmail(auth, email);
      setSuccess('Password reset link sent to your email.');
    } catch (err: any) {
      console.error(err);
      setError('Failed to send reset link.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-4 pt-32 pb-24">
      <div className="max-w-md w-full">
        <div className="text-center mb-10">
          <div className="inline-flex bg-primary/10 p-4 rounded-3xl mb-6">
            <UtensilsCrossed className="text-primary w-10 h-10" />
          </div>
          <h1 className="text-4xl font-display font-bold text-white tracking-tight">
            {isForgotPassword ? 'Reset Password' : (isLogin ? 'Welcome Back' : 'Join Lumina')}
          </h1>
          <p className="text-zinc-500 mt-3">
            {isForgotPassword 
              ? 'Enter your email to receive a reset link' 
              : (isLogin ? 'Sign in to manage your reservations and orders' : 'Create an account to get exclusive offers')}
          </p>
        </div>

        <motion.div 
          layout
          className="bg-zinc-900 p-8 md:p-10 rounded-[3rem] border border-white/5 shadow-2xl"
        >
          <form onSubmit={isForgotPassword ? handleForgotPassword : handleAuth} className="space-y-6">
            <AnimatePresence mode="wait">
              {!isLogin && !isForgotPassword && (
                <motion.div
                  key="signup-fields"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-6"
                >
                  {/* Photo Upload */}
                  <div className="flex flex-col items-center mb-4">
                    <label className="relative cursor-pointer group">
                      <div className="w-24 h-24 bg-zinc-950 rounded-full flex items-center justify-center border-2 border-dashed border-white/10 group-hover:border-primary/50 transition-colors overflow-hidden">
                        {photoPreview ? (
                          <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
                        ) : (
                          <Camera className="w-8 h-8 text-zinc-600" />
                        )}
                      </div>
                      <input type="file" className="hidden" onChange={handlePhotoChange} accept="image/*" />
                      <div className="absolute bottom-0 right-0 bg-primary p-2 rounded-full shadow-lg">
                        <Plus className="w-4 h-4 text-white" />
                      </div>
                    </label>
                    <span className="text-xs text-zinc-500 mt-3 font-bold uppercase tracking-widest">Profile Photo</span>
                  </div>

                  {/* Name Input */}
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-zinc-400 ml-1">Full Name</label>
                    <div className="relative">
                      <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600" />
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full pl-12 pr-4 py-4 bg-zinc-950 border border-white/10 rounded-2xl text-white focus:outline-none focus:border-primary transition-all"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Email Input */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-zinc-400 ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full pl-12 pr-4 py-4 bg-zinc-950 border border-white/10 rounded-2xl text-white focus:outline-none focus:border-primary transition-all"
                />
              </div>
            </div>

            {/* Password Input */}
            {!isForgotPassword && (
              <div className="space-y-2">
                <div className="flex justify-between items-center ml-1">
                  <label className="text-sm font-semibold text-zinc-400">Password</label>
                  {isLogin && (
                    <button
                      type="button"
                      onClick={() => setIsForgotPassword(true)}
                      className="text-xs font-bold text-primary hover:underline underline-offset-4"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-12 pr-4 py-4 bg-zinc-950 border border-white/10 rounded-2xl text-white focus:outline-none focus:border-primary transition-all"
                  />
                </div>
              </div>
            )}

            <AnimatePresence>
              {!isLogin && !isForgotPassword && (
                <motion.div
                  key="confirm-password"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-2"
                >
                  <label className="text-sm font-semibold text-zinc-400 ml-1">Confirm Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600" />
                    <input
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-12 pr-4 py-4 bg-zinc-950 border border-white/10 rounded-2xl text-white focus:outline-none focus:border-primary transition-all"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Error/Success Messages */}
            <AnimatePresence mode="wait">
              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 text-red-500 bg-red-500/10 p-4 rounded-2xl text-sm border border-red-500/20"
                >
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <span>{error}</span>
                </motion.div>
              )}
              {success && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 text-emerald-500 bg-emerald-500/10 p-4 rounded-2xl text-sm border border-emerald-500/20"
                >
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>{success}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-4 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (isForgotPassword ? 'Get Reset Link' : (isLogin ? 'Sign In' : 'Create Account'))}
            </button>
          </form>

          <div className="mt-10 pt-8 border-t border-white/5 text-center">
            <p className="text-zinc-500 text-sm">
              {isForgotPassword 
                ? "Remember your password?" 
                : (isLogin ? "Don't have an account?" : "Already have an account?")}{' '}
              <button
                onClick={() => {
                  if (isForgotPassword) {
                    setIsForgotPassword(false);
                    setIsLogin(true);
                  } else {
                    setIsLogin(!isLogin);
                  }
                  setError('');
                  setSuccess('');
                }}
                className="text-primary font-bold hover:underline underline-offset-4"
              >
                {isForgotPassword ? 'Sign In' : (isLogin ? 'Sign Up' : 'Sign In')}
              </button>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function Plus({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
    </svg>
  );
}
