import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Calendar, Award, BookOpen, Star, ShieldCheck, Heart, ArrowRight, UserCheck, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const navigate = useNavigate();
  const { isAuthenticated, logout, user } = useAuth();

  const handleBookClick = () => {
    navigate('/booking');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="max-w-4xl mx-auto px-4 py-8"
      id="profile-page-container"
    >
      {/* Mini Header / Auth Status Bar */}
      <div className="flex justify-between items-center mb-8 pb-4 border-b border-stone-200" id="profile-top-bar">
        <div className="flex items-center space-x-2 text-stone-500 text-xs font-medium tracking-wide uppercase">
          <ShieldCheck className="w-4 h-4 text-emerald-700" />
          <span>Verified Healthcare Provider</span>
        </div>
        {isAuthenticated ? (
          <div className="flex items-center space-x-3 text-sm" id="auth-status-panel">
            <span className="text-stone-600">
              Welcome, <span className="font-semibold text-stone-800">{user?.name}</span>
            </span>
            <button 
              onClick={logout}
              className="text-xs font-semibold text-stone-500 hover:text-red-600 border border-stone-300 hover:border-red-600/30 px-2.5 py-1 rounded-md transition duration-200"
              id="logout-btn"
            >
              Sign Out
            </button>
          </div>
        ) : (
          <button
            onClick={() => navigate('/login')}
            className="text-xs font-semibold text-emerald-800 hover:text-emerald-950 border border-emerald-800/20 hover:border-emerald-800/40 px-3 py-1 rounded-md transition duration-200"
            id="login-redirect-btn"
          >
            Client Login
          </button>
        )}
      </div>

      {/* Main Profile Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="profile-grid">
        
        {/* Left Column: Avatar & Quick Info Card */}
        <div className="space-y-6" id="profile-left-col">
          <div className="bg-white border border-stone-200/80 rounded-2xl p-6 text-center shadow-sm relative overflow-hidden">
            {/* Soft decorative background glow */}
            <div className="absolute top-0 left-0 right-0 h-2 bg-emerald-800" />
            
            {/* Custom crafted SVG Avatar */}
            <div className="w-28 h-28 bg-stone-100 border-2 border-emerald-800/20 rounded-full mx-auto flex items-center justify-center mb-4 shadow-inner relative">
              <span className="text-emerald-800 font-serif text-3xl font-medium tracking-wider">EV</span>
              <span className="absolute bottom-1 right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white" title="Accepting patients" />
            </div>

            <h1 className="text-xl font-serif font-semibold text-stone-900" id="doctor-name">Dr. Elena Vance, Psy.D.</h1>
            <p className="text-xs text-stone-500 mt-1 uppercase tracking-wider font-semibold">Clinical Psychologist</p>
            
            <div className="flex justify-center items-center mt-3 text-amber-500 space-x-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
              <span className="text-stone-700 text-xs font-semibold ml-1.5">(48 reviews)</span>
            </div>

            <hr className="my-5 border-stone-100" />

            <div className="space-y-3 text-left text-sm" id="doctor-quick-details">
              <div className="flex items-start space-x-3 text-stone-600">
                <Award className="w-4 h-4 text-emerald-700 mt-0.5 flex-shrink-0" />
                <span>12+ Years Licensed Experience</span>
              </div>
              <div className="flex items-start space-x-3 text-stone-600">
                <BookOpen className="w-4 h-4 text-emerald-700 mt-0.5 flex-shrink-0" />
                <span>Stanford University Alumna</span>
              </div>
              <div className="flex items-start space-x-3 text-stone-600">
                <ShieldCheck className="w-4 h-4 text-emerald-700 mt-0.5 flex-shrink-0" />
                <span>HIPAA Compliant & Telehealth Certified</span>
              </div>
            </div>

            <div className="mt-6">
              <button
                onClick={handleBookClick}
                className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-medium py-3 px-4 rounded-xl shadow-md cursor-pointer transition duration-200 flex items-center justify-center space-x-2 text-sm"
                id="cta-book-session"
              >
                <Calendar className="w-4 h-4" />
                <span>Book a Session</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-[11px] text-stone-400 mt-2">Next appointment available tomorrow</p>
            </div>
          </div>

          {/* Quick FAQ / Session Rates Card */}
          <div className="bg-stone-50 border border-stone-200/60 rounded-2xl p-5" id="profile-rates-card">
            <h3 className="text-xs uppercase tracking-wider text-stone-400 font-bold mb-3">Session Information</h3>
            <ul className="space-y-3 text-xs text-stone-500">
              <li className="flex justify-between border-b border-stone-200/40 pb-2">
                <span>Direct Telehealth Rate</span>
                <span className="font-semibold text-stone-800">$175 / session</span>
              </li>
              <li className="flex justify-between border-b border-stone-200/40 pb-2">
                <span>Duration</span>
                <span className="font-semibold text-stone-800">50 Minutes Appointment</span>
              </li>
              <li className="flex justify-between">
                <span>Insurance Accepted</span>
                <span className="font-semibold text-emerald-800">Aetna, BlueCross, Cigna</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Column: In-depth Biography & Specializations */}
        <div className="md:col-span-2 space-y-8" id="profile-right-col">
          
          {/* Biography Block */}
          <div className="bg-white border border-stone-200/60 rounded-2xl p-6 md:p-8 shadow-sm">
            <h2 className="text-2xl font-serif font-medium text-stone-900 mb-4" id="bio-title">Compassionate Care Tailored to You</h2>
            <div className="text-stone-600 space-y-4 leading-relaxed text-sm">
              <p>
                Welcome. Seeking professional guidance is an act of proactive self-love and courage. I specialize in evidence-based systems including Cognitive Behavioral Therapy (CBT), Gottman Method Couples Therapy, and trauma-informed care. My goal is to cultivate a secure, non-judgmental environment to unearth life-long breakthroughs.
              </p>
              <p className="font-serif italic text-stone-500 border-l-2 border-emerald-800/40 pl-4 my-6">
                "The core of therapy isn't merely alleviating transient issues, but rewriting the narratives of validation, connection, and restorative peace that structure your everyday life."
              </p>
              <p>
                Whether you are experiencing transitional friction, anxiety, relationship distress, or desiring to rediscover structural alignment within yourself, we will collaborate to establish measurable tools for your emotional wellness.
              </p>
            </div>
          </div>

          {/* Specializations Bento Grid */}
          <div className="bg-white border border-stone-200/60 rounded-2xl p-6 shadow-sm" id="profile-specialties">
            <h3 className="text-lg font-serif font-medium text-stone-900 mb-4">Areas of Specialty</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start p-3 bg-stone-50/60 rounded-xl border border-stone-100">
                <Heart className="w-5 h-5 text-emerald-800 mt-1 flex-shrink-0 mr-3" />
                <div>
                  <h4 className="font-medium text-stone-800 text-sm">Relationships & Intimacy</h4>
                  <p className="text-xs text-stone-500 mt-1">Interpersonal friction, Gottman couples work, building healthy attachment models.</p>
                </div>
              </div>

              <div className="flex items-start p-3 bg-stone-50/60 rounded-xl border border-stone-100">
                <ShieldCheck className="w-5 h-5 text-emerald-800 mt-1 flex-shrink-0 mr-3" />
                <div>
                  <h4 className="font-medium text-stone-800 text-sm">Anxiety & Emotional Regulation</h4>
                  <p className="text-xs text-stone-500 mt-1">Acceptance and Commitment Therapy (ACT) to handle high-stress life environments.</p>
                </div>
              </div>

              <div className="flex items-start p-3 bg-stone-50/60 rounded-xl border border-stone-100">
                <UserCheck className="w-5 h-5 text-emerald-800 mt-1 flex-shrink-0 mr-3" />
                <div>
                  <h4 className="font-medium text-stone-800 text-sm">Transitional Life Guidance</h4>
                  <p className="text-xs text-stone-500 mt-1">Retirement, geographic relocation, divorce mediation, identity exploration.</p>
                </div>
              </div>

              <div className="flex items-start p-3 bg-stone-50/60 rounded-xl border border-stone-100">
                <BookOpen className="w-5 h-5 text-emerald-800 mt-1 flex-shrink-0 mr-3" />
                <div>
                  <h4 className="font-medium text-stone-800 text-sm">Cognitive Behavioral Therapy</h4>
                  <p className="text-xs text-stone-500 mt-1">Disassembling unhelpful thought loops and realigning daily behavioral pathways.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Testimonial Panel */}
          <div className="bg-emerald-800/10 rounded-2xl p-6 border border-emerald-800/10 flex flex-col sm:flex-row items-start sm:items-center justify-between" id="testimonial-section">
            <div className="space-y-1 pr-4">
              <p className="text-xs font-semibold text-emerald-800 uppercase tracking-wider">Client Affirmations</p>
              <p className="text-stone-700 italic text-sm">
                "Dr. Vance transformed how my partner and I address conflict. Her frameworks are practical, compassionate, and deeply rational."
              </p>
              <p className="text-[11px] text-stone-500 font-semibold">— Verified Client of 2 Years</p>
            </div>
            <button
              onClick={handleBookClick}
              className="mt-4 sm:mt-0 flex-shrink-0 text-xs font-semibold text-white bg-emerald-800 hover:bg-emerald-900 px-4 py-2.5 rounded-lg flex items-center space-x-1.5 shadow-sm transition duration-150"
              id="cta-testimonial-book"
            >
              <span>Schedule Session</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

      </div>
    </motion.div>
  );
}
