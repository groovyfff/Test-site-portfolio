import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShieldCheck, ArrowLeft, ArrowRight, Sparkles, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Safely extract the redirect path or fallback to the root path
  const from = location.state?.from?.pathname || '/';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your full name to simulate login.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    try {
      await login(name, email);
      // Navigate to the referring route or root
      navigate(from, { replace: true });
    } catch (err) {
      setError('Failed to authenticate, please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="max-w-md mx-auto px-4 py-16"
      id="login-page-container"
    >
      <div className="bg-white border border-stone-200/80 rounded-2xl shadow-sm p-8 relative overflow-hidden" id="login-card">
        {/* Soft emerald aesthetic header element */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-emerald-800" />

        {/* Back Link */}
        <Link 
          to="/" 
          className="inline-flex items-center space-x-1.5 text-xs font-semibold text-stone-500 hover:text-stone-850 transition duration-150 mb-6"
          id="back-to-home-link"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Exit to Profile</span>
        </Link>

        {/* Header Text */}
        <div className="mb-6 space-y-1.5" id="login-card-header">
          <h2 className="text-2xl font-serif font-semibold text-stone-900">Secure Client Access</h2>
          <p className="text-xs text-stone-500 leading-relaxed">
            Please log in to continue scheduling your appointment with Dr. Vance.
          </p>
        </div>

        {/* Deep linking redirection notification banner */}
        {location.state?.from && (
          <div 
            className="mb-6 p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 rounded-xl text-xs flex items-start space-x-2.5 animate-pulse" 
            id="redirect-alert-banner"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-800 mt-0.5 flex-shrink-0" />
            <div>
              <span className="font-semibold">Authentication Guard Enabled</span>: You tried to access <code className="bg-emerald-800/15 px-1 py-0.5 rounded font-mono font-bold text-[10px]">{from}</code>. Please authenticate below, and we'll instantly pass you through.
            </div>
          </div>
        )}

        {/* Auth Error Alarm Banner */}
        {error && (
          <div className="mb-5 p-3 bg-red-500/10 border border-red-500/20 text-red-800 rounded-xl text-xs flex items-start space-x-2.5" id="login-error-banner">
            <AlertCircle className="w-4 h-4 text-red-700 mt-0.5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Entry fields Form */}
        <form onSubmit={handleSubmit} className="space-y-4" id="login-form">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-stone-600 block">Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Jessica Miller"
              className="w-full px-3.5 py-2.5 text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-800/25 focus:border-emerald-800 transition duration-150 text-stone-850"
              id="input-name"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-stone-600 block">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="jessica.miller@example.com"
              className="w-full px-3.5 py-2.5 text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-800/25 focus:border-emerald-800 transition duration-150 text-stone-850"
              id="input-email"
            />
          </div>

          {/* Quick simulation helper badge */}
          <div className="p-3 bg-stone-50 rounded-xl border border-stone-200/50 space-y-1" id="login-simulation-hint">
            <div className="flex items-center space-x-1.5 text-xs text-stone-600 font-medium">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Simulation Demo Protocol</span>
            </div>
            <p className="text-[11px] text-stone-500 leading-normal">
              No real database account required. Simply enter any name and email to mock log in securely.
            </p>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full bg-emerald-800 hover:bg-emerald-900 border border-emerald-950/10 text-white font-medium py-3 rounded-xl shadow-md cursor-pointer transition duration-150 flex items-center justify-center space-x-2 text-sm mt-2 ${isSubmitting ? 'opacity-80 pointer-events-none' : ''}`}
            id="login-submit-btn"
          >
            {isSubmitting ? (
              <span className="flex items-center space-x-2 justify-center">
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                <span>Decrypting Guard Link...</span>
              </span>
            ) : (
              <>
                <span>Secure Sign In & Redirect</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </motion.div>
  );
}
