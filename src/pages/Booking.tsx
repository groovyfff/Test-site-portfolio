import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar as CalIcon, Users, User, Clock, ArrowLeft, Check, 
  MapPin, MessageSquare, AlertCircle, Heart, Star, Sparkles, CheckCircle2 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Booking() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  // Step state: 'selection' or 'confirmed'
  const [step, setStep] = useState<'selection' | 'confirmed'>('selection');

  // Interactive booking states
  const [therapyType, setTherapyType] = useState<'Individual' | 'Couple' | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [errorStatus, setErrorStatus] = useState<string>('');

  // Pre-configured options
  const therapyOptions = [
    {
      id: 'Individual' as const,
      title: 'Individual Therapy',
      subtitle: 'One-on-one custom counseling',
      duration: '50 Min session',
      rate: 175,
      icon: User,
      description: 'Focuses on personal growth, stress mitigation, anxiety patterns, and personalized thought alignment.'
    },
    {
      id: 'Couple' as const,
      title: 'Couples Counseling',
      subtitle: 'Partnership & attachment repair',
      duration: '50 Min session',
      rate: 210,
      icon: Users,
      description: 'Employs Gottman Method frameworks to restore structural alignment, trust, and loving communication.'
    }
  ];

  // Simple next-7-days generation for a custom calendar strip
  const getNextDays = () => {
    const days = [];
    const dateOpts: Intl.DateTimeFormatOptions = { weekday: 'short' };
    const dayOpts: Intl.DateTimeFormatOptions = { day: 'numeric' };

    for (let i = 1; i <= 6; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      const isWeekend = d.getDay() === 0 || d.getDay() === 6;
      if (!isWeekend) { // Skip weekends for professional psychologist schedule
        days.push({
          rawDate: d.toISOString().split('T')[0],
          dayName: d.toLocaleDateString('en-US', dateOpts),
          dayNum: d.toLocaleDateString('en-US', dayOpts)
        });
      }
    }
    return days;
  };

  const availableDays = getNextDays();

  const timeSlots = [
    '09:00 AM', '10:30 AM', '01:00 PM', '02:30 PM', '04:00 PM'
  ];

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorStatus('');

    if (!therapyType) {
      setErrorStatus('Please select a therapy type.');
      return;
    }
    if (!selectedDate) {
      setErrorStatus('Please select a preferred date.');
      return;
    }
    if (!selectedTime) {
      setErrorStatus('Please select a preferred time slot.');
      return;
    }

    setStep('confirmed');
  };

  const selectedTherapyObj = therapyOptions.find(o => o.id === therapyType);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8" id="booking-container">
      {/* Back Button & Top Navigation */}
      <div className="flex justify-between items-center mb-8" id="booking-nav-bar">
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center space-x-2 text-sm font-semibold text-stone-500 hover:text-stone-850 transition duration-150"
          id="back-profile-btn"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Exit Booking Portal</span>
        </button>

        <div className="flex items-center space-x-3 text-sm">
          <span className="text-stone-500 text-xs font-semibold mr-1 bg-emerald-800/10 text-emerald-800 px-2 py-0.5 rounded-full uppercase tracking-wider">
            Secure Session
          </span>
          <span className="text-stone-600 font-medium">Logged in as: <span className="font-bold text-stone-900">{user?.name}</span></span>
          <button 
            onClick={logout}
            className="text-xs text-red-600 border border-red-200 hover:bg-red-50 px-2.5 py-1 rounded-md transition duration-150"
            id="booking-logout-btn"
          >
            Logout
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === 'selection' ? (
          <motion.div
            key="selection-step"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            id="booking-form-grid"
          >
            {/* Left Content Column: The Form */}
            <div className="lg:col-span-2 space-y-6" id="booking-form-panel">
              <div className="bg-white border border-stone-200/80 rounded-2xl p-6 shadow-sm">
                
                {/* Main Header */}
                <div className="mb-6 space-y-1">
                  <h2 className="text-2xl font-serif font-semibold text-stone-900">Step 8: Booking Customizer</h2>
                  <p className="text-xs text-stone-500 leading-normal">
                    Demonstrating route protection logic. Select your treatment preferences to generate a formal booking slip with Dr. Vance.
                  </p>
                </div>

                {errorStatus && (
                  <div className="mb-5 p-3.5 bg-red-500/10 border border-red-500/20 text-red-800 rounded-xl text-xs flex items-start space-x-2.5" id="booking-form-error">
                    <AlertCircle className="w-4 h-4 text-red-700 mt-0.5 flex-shrink-0" />
                    <span className="font-medium">{errorStatus}</span>
                  </div>
                )}

                <form onSubmit={handleConfirmBooking} className="space-y-6">
                  
                  {/* Option 1: Choose Therapy Type */}
                  <div className="space-y-3" id="field-therapy-types">
                    <label className="text-xs uppercase font-bold tracking-wider text-stone-500 block">
                      1. Treatment Format
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {therapyOptions.map((option) => {
                        const IconComponent = option.icon;
                        const isSelected = therapyType === option.id;
                        return (
                          <div
                            key={option.id}
                            onClick={() => setTherapyType(option.id)}
                            className={`p-4 border rounded-xl cursor-pointer transition duration-150 flex flex-col justify-between h-40 ${
                              isSelected 
                                ? 'bg-emerald-800/10 border-emerald-800 ring-1 ring-emerald-800/20' 
                                : 'bg-white border-stone-200/80 hover:border-stone-300'
                            }`}
                            id={`therapy-${option.id}`}
                          >
                            <div>
                              <div className="flex justify-between items-start">
                                <span className={`p-2 rounded-lg ${isSelected ? 'bg-emerald-800 text-white' : 'bg-stone-50 text-stone-500'}`}>
                                  <IconComponent className="w-4 h-4" />
                                </span>
                                {isSelected && (
                                  <span className="bg-emerald-800 text-white p-0.5 rounded-full">
                                    <Check className="w-3.5 h-3.5" />
                                  </span>
                                )}
                              </div>
                              <h3 className="font-semibold text-stone-950 mt-3 text-sm">{option.title}</h3>
                              <p className="text-[11px] text-stone-500 mt-1 lines-clamp-2 leading-relaxed">{option.description}</p>
                            </div>
                            <div className="flex justify-between items-center border-t border-stone-100 pt-2 mt-2">
                              <span className="text-[10px] text-stone-400 font-semibold uppercase">{option.duration}</span>
                              <span className="text-xs font-bold text-stone-900">${option.rate}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Option 2: Date Selector (Horizontal Strip) */}
                  <div className="space-y-3" id="field-date-picker">
                    <label className="text-xs uppercase font-bold tracking-wider text-stone-500 block">
                      2. Available Counseling Date
                    </label>
                    <div className="grid grid-cols-5 gap-2.5">
                      {availableDays.map((day) => {
                        const isSelected = selectedDate === day.rawDate;
                        return (
                          <button
                            type="button"
                            key={day.rawDate}
                            onClick={() => setSelectedDate(day.rawDate)}
                            className={`flex flex-col items-center justify-center py-3 px-1 rounded-xl border transition duration-150 ${
                              isSelected
                                ? 'bg-emerald-800 text-white border-emerald-800 shadow-md ring-2 ring-emerald-800/10'
                                : 'bg-stone-50/50 border-stone-200 text-stone-600 hover:bg-stone-50 hover:border-stone-300'
                            }`}
                          >
                            <span className={`text-[10px] font-semibold uppercase ${isSelected ? 'text-emerald-100' : 'text-stone-400'}`}>
                              {day.dayName}
                            </span>
                            <span className="text-lg font-serif font-bold mt-0.5">
                              {day.dayNum}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Option 3: Time Slot Grid */}
                  <div className="space-y-3" id="field-time-picker">
                    <label className="text-xs uppercase font-bold tracking-wider text-stone-500 block">
                      3. Available Time Slot
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                      {timeSlots.map((time) => {
                        const isSelected = selectedTime === time;
                        return (
                          <button
                            type="button"
                            key={time}
                            onClick={() => setSelectedTime(time)}
                            className={`py-2 px-1 rounded-lg text-xs font-semibold border text-center transition duration-150 ${
                              isSelected
                                ? 'bg-emerald-800 text-white border-emerald-800'
                                : 'bg-stone-50/50 border-stone-200 text-stone-600 hover:bg-stone-50 hover:border-stone-300'
                            }`}
                          >
                            {time}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Option 4: Comments and Concerns */}
                  <div className="space-y-1.5" id="field-optional-notes">
                    <div className="flex justify-between items-center">
                      <label className="text-xs uppercase font-bold tracking-wider text-stone-500">
                        4. Consultation Notes (Optional)
                      </label>
                      <span className="text-[10px] text-stone-450 uppercase font-medium">Confidential HIPAA encrypted</span>
                    </div>
                    <textarea
                      placeholder="List any transitional friction, key patterns, or primary topics you would love to discuss with Dr. Vance..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      rows={3}
                      className="w-full px-3.5 py-2.5 text-sm bg-stone-50/50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-800/25 focus:border-emerald-800 transition duration-150 text-stone-850"
                    />
                  </div>

                  <hr className="border-stone-100 my-4" />

                  {/* Submit Session booking */}
                  <button
                    type="submit"
                    className="w-full bg-emerald-800 hover:bg-emerald-900 border border-emerald-950/10 text-white font-medium py-3 px-4 rounded-xl shadow-md transition duration-150 text-sm flex items-center justify-center space-x-2 cursor-pointer"
                    id="submit-booking-form-btn"
                  >
                    <CalIcon className="w-4 h-4" />
                    <span>Authorize & Secure Appointment Reservation</span>
                  </button>

                </form>
              </div>
            </div>

            {/* Right Column: Interactive Real-Time Receipt Summary */}
            <div className="space-y-6" id="booking-sidebar">
              <div className="bg-stone-50/80 border border-stone-200/60 rounded-2xl p-6 sticky top-6 shadow-sm space-y-4">
                <div className="border-b border-stone-200/50 pb-3">
                  <h3 className="text-sm font-serif font-bold text-stone-900">Session Breakdown</h3>
                  <p className="text-[10px] text-stone-400 mt-0.5">Real-time state summary generator</p>
                </div>

                {/* Patient Information block */}
                <div className="space-y-2 text-xs">
                  <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">Patient Information</span>
                  <div className="p-3 bg-white border border-stone-250/20 rounded-xl flex items-center space-x-3 text-stone-800">
                    <div className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center text-xs font-bold text-stone-600">
                      {user?.name?.[0]?.toUpperCase() || 'P'}
                    </div>
                    <div>
                      <p className="font-bold">{user?.name}</p>
                      <p className="text-[10px] text-stone-400">{user?.email}</p>
                    </div>
                  </div>
                </div>

                <hr className="border-stone-200/30" />

                {/* Session Type breakdown */}
                {therapyType ? (
                  <div className="space-y-3" id="sidebar-treatment-detail">
                    <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">Treatment Detail</span>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-stone-500">Selected Type:</span>
                        <span className="font-semibold text-stone-900 text-right">{selectedTherapyObj?.title}</span>
                      </div>
                      <div className="flex justify-between hidden"> {/* hidden just to keep list tidy */}
                        <span className="text-stone-500">Rate:</span>
                        <span className="font-semibold text-stone-900">${selectedTherapyObj?.rate}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-3 bg-stone-100/50 rounded-xl border border-dashed border-stone-200 text-center text-xs text-stone-400 py-4">
                    Please select a treatment format to generate rate breakdown.
                  </div>
                )}

                {/* Schedule strip summary */}
                <div className="space-y-2 text-xs">
                  <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">Discovered Schedule</span>
                  <div className="p-3 bg-white border border-stone-250/20 rounded-xl space-y-2">
                    <div className="flex items-center space-x-2 text-stone-600">
                      <CalIcon className="w-3.5 h-3.5 text-emerald-800" />
                      <span>{selectedDate ? `Date: ${selectedDate}` : 'No date selected'}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-stone-600">
                      <Clock className="w-3.5 h-3.5 text-emerald-800" />
                      <span>{selectedTime ? `Time Slot: ${selectedTime}` : 'No time slot selected'}</span>
                    </div>
                  </div>
                </div>

                {/* Final Cost computation */}
                {therapyType && (
                  <div className="bg-emerald-800/10 p-3.5 rounded-xl border border-emerald-800/10 space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold text-stone-600">Telehealth Tariff:</span>
                      <span className="text-stone-500">${selectedTherapyObj?.rate}.00</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold text-stone-600">HIPAA Connection Fee:</span>
                      <span className="text-emerald-800 font-semibold">Free</span>
                    </div>
                    <div className="border-t border-emerald-850/15 my-2 pt-2 flex justify-between items-baseline">
                      <span className="font-serif font-semibold text-stone-800 text-xs">Aetna Copay Est. Price</span>
                      <span className="text-lg font-serif font-extrabold text-stone-900">
                        ${selectedTherapyObj?.rate}.00
                      </span>
                    </div>
                  </div>
                )}

                <div className="flex items-start space-x-2 bg-stone-100/65 p-2.5 rounded-lg text-[10px] text-stone-400">
                  <Heart className="w-3.5 h-3.5 text-emerald-800 mt-0.5 flex-shrink-0" />
                  <span>By completing registration, you agree to our standard HIPAA data protection consent terms.</span>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          /* StepConfirmed: Success slip */
          <motion.div
            key="confirmed-step"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-2xl mx-auto py-12"
            id="confirmation-view-container"
          >
            <div className="bg-white border-2 border-stone-200/80 rounded-2xl shadow-lg p-8 relative overflow-hidden" id="confirmation-view-card">
              {/* Confetti-like upper strip */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-emerald-800 to-emerald-600" />

              <div className="text-center mb-8 space-y-3">
                <div className="w-16 h-16 bg-emerald-500/10 rounded-full mx-auto flex items-center justify-center mb-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-800" />
                </div>
                <h2 className="text-3xl font-serif font-bold text-stone-900">Session Confirmed</h2>
                <p className="text-sm text-stone-500 max-w-md mx-auto">
                  Your clinical session reservation has been parsed and authenticated successfully. We look forward to seeing you.
                </p>
              </div>

              {/* Secure printable ticket slip block */}
              <div className="border border-stone-200 rounded-xl bg-stone-50 p-6 space-y-4 text-sm text-stone-700" id="appointment-ticket">
                <div className="flex justify-between border-b border-stone-200/60 pb-3 items-center">
                  <div>
                    <h3 className="font-serif font-bold text-stone-900">Dr. Elena Vance, Psy.D.</h3>
                    <p className="text-[10px] uppercase font-bold tracking-wider text-stone-400 mt-0.5">Clinical Psychologist</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-stone-500">Receipt Ref:</p>
                    <p className="font-mono text-xs font-bold text-stone-800">#EV-{Math.floor(Math.random() * 900000 + 100000)}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">Patient Name</span>
                    <p className="font-bold text-stone-900">{user?.name}</p>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">Registered Email</span>
                    <p className="font-bold text-stone-900">{user?.email}</p>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">Appointment Format</span>
                    <p className="font-bold text-stone-900">{selectedTherapyObj?.title} (50m)</p>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">Time Slot Reservation</span>
                    <p className="font-bold text-emerald-800 flex items-center space-x-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{selectedTime} on {selectedDate}</span>
                    </p>
                  </div>
                </div>

                <hr className="border-stone-250/30 my-2" />

                <div className="flex items-center space-x-2.5 text-xs text-stone-500">
                  <MapPin className="w-4 h-4 text-stone-450 mt-0.5" />
                  <span>Interactive secure link will be dispatched to your email 15 minutes before session begins.</span>
                </div>

                {notes && (
                  <div className="p-3 bg-white border border-stone-200 rounded-xl space-y-1 text-xs">
                    <span className="text-[10px] uppercase font-bold text-stone-450">Session Focus Theme</span>
                    <p className="text-stone-600 leading-normal">{notes}</p>
                  </div>
                )}
              </div>

              {/* Action Buttons to continue demo */}
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center" id="exit-actions">
                <button
                  onClick={() => {
                    setStep('selection');
                    setTherapyType(null);
                    setSelectedDate('');
                    setSelectedTime('');
                    setNotes('');
                  }}
                  className="bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold py-3 px-6 rounded-xl transition duration-150 text-xs text-center cursor-pointer"
                >
                  Schedule Another Session
                </button>
                <button
                  onClick={() => navigate('/')}
                  className="bg-emerald-800 hover:bg-emerald-900 text-white font-semibold py-3 px-6 rounded-xl shadow transition duration-150 text-xs text-center cursor-pointer"
                >
                  Return to Professional Profile
                </button>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
