import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { RequireAuth } from './components/RequireAuth';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Booking from './pages/Booking';
import { ShieldCheck } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#faf9f6]/90 font-sans text-stone-850" id="app-root-wrapper">
      <AuthProvider>
        <BrowserRouter>
          
          {/* Main Top Header Block */}
          <header className="bg-white border-b border-stone-200/60 sticky top-0 z-50 shadow-xs" id="app-nav-header">
            <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
              <Link to="/" className="flex items-center space-x-2.5 hover:opacity-90 transition duration-150" id="header-brand-logo">
                <span className="p-1.5 bg-emerald-800 text-white rounded-lg flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </span>
                <span className="font-serif text-lg font-bold text-stone-900 tracking-wide">
                  Sagepath Counseling
                </span>
              </Link>
              <div className="flex items-center space-x-1.5 bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide border border-emerald-100">
                <code className="font-mono text-[10px]">Step 8</code>
                <span>Interactive PoC</span>
              </div>
            </div>
          </header>

          {/* Root Content Platform */}
          <main className="py-6" id="app-main-content-flow">
            <Routes>
              <Route path="/" element={<Profile />} />
              <Route path="/login" element={<Login />} />
              <Route 
                path="/booking" 
                element={
                  <RequireAuth>
                    <Booking />
                  </RequireAuth>
                } 
              />
            </Routes>
          </main>

          {/* Simple Clean Footer */}
          <footer className="border-t border-stone-250/20 py-8 text-center bg-white" id="app-footer">
            <div className="max-w-4xl mx-auto px-4 space-y-2">
              <p className="text-xs text-stone-450 font-medium">
                Sagepath Healthcare Services • HIPAA Compliant Protected Booking Flow
              </p>
              <p className="text-[10px] text-stone-400">
                This app is a client-side routing demo simulating Auth Guard state preservation. Built via React 19, react-router-dom, and Tailwind.
              </p>
            </div>
          </footer>

        </BrowserRouter>
      </AuthProvider>
    </div>
  );
}
