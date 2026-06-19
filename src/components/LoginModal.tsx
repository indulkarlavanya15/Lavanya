import React, { useState } from 'react';
import { X, Mail, ShieldCheck, UserPlus, LogIn, Lock, Sparkles, Coffee } from 'lucide-react';

interface LoginModalProps {
  onClose: () => void;
  onLoginSuccess: (name: string, email: string) => void;
}

export default function LoginModal({ onClose, onLoginSuccess }: LoginModalProps) {
  const [emailInput, setEmailInput] = useState('indulkarlavanya15@gmail.com');
  const [passwordInput, setPasswordInput] = useState('••••••••••••');
  const [nameInput, setNameInput] = useState('Lavanya Indulkar');
  const [isRegistering, setIsRegistering] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLoginSuccess(isRegistering ? nameInput : 'Lavanya Indulkar', emailInput);
    onClose();
  };

  const handleQuickLogin = (email: string, name: string) => {
    onLoginSuccess(name, email);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/60 backdrop-blur-md" id="login-modal-frame">
      <div className="bg-[#fcfbf7] rounded-2xl w-full max-w-md shadow-2xl relative border border-stone-200 overflow-hidden">
        
        {/* Visual Brand Accent Head */}
        <div className="bg-[#0c2340] text-[#fcfbf7] p-6 text-center space-y-2 relative border-b border-blue-950">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-stone-300 hover:text-white p-2 hover:bg-white/10 rounded-full transition-colors font-mono text-xs cursor-pointer h-8 w-8 flex items-center justify-center"
          >
            ✕
          </button>
          
          <div className="bg-amber-400 text-slate-900 mx-auto w-12 h-12 rounded-full flex items-center justify-center font-bold shadow-md transform hover:rotate-12 transition-transform">
            <Coffee className="h-6 w-6 stroke-[2.2]" />
          </div>

          <span className="font-sans text-xl font-bold tracking-tight block uppercase leading-none pt-2">
            Café Vendôme Membership
          </span>
          <p className="text-[10px] text-amber-200 uppercase font-mono tracking-widest font-semibold flex items-center justify-center gap-1">
            <Sparkles className="h-3 w-3" /> Specialty Coffee Account
          </p>
        </div>

        {/* Form Body */}
        <div className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {isRegistering && (
              <div className="space-y-1.5 animate-fade-in text-xs">
                <label className="text-[10px] font-mono text-stone-500 uppercase tracking-wide block font-bold">Your Name</label>
                <input
                  type="text"
                  required
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="e.g. Lavanya Indulkar"
                  className="w-full px-3 py-2 border border-stone-200 rounded-lg text-stone-800 bg-white"
                />
              </div>
            )}

            <div className="space-y-1.5 text-xs">
              <label className="text-[10px] font-mono text-stone-500 uppercase tracking-wide block font-bold">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-stone-400" />
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="name@domain.com"
                  className="w-full pl-9 pr-3 py-2 border border-stone-200 rounded-lg text-stone-800 bg-white"
                />
              </div>
            </div>

            <div className="space-y-1.5 text-xs">
              <label className="text-[10px] font-mono text-stone-500 uppercase tracking-wide block font-bold">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-stone-400" />
                <input
                  type="password"
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-9 pr-3 py-2 border border-stone-200 rounded-lg text-stone-800 bg-white"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#0c2340] hover:bg-slate-900 text-white rounded-lg font-sans font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-1.5 shadow"
            >
              {isRegistering ? <UserPlus className="h-4 w-4" /> : <LogIn className="h-4 w-4" />}
              <span>{isRegistering ? 'Register & Begin Savoring' : 'Authenticate & Unlock Perks'}</span>
            </button>
          </form>

          {/* Toggle Registering view */}
          <button
            onClick={() => setIsRegistering(!isRegistering)}
            className="text-[11px] text-stone-500 hover:text-[#0c2340] font-sans text-center block mx-auto mt-4 underline font-medium"
          >
            {isRegistering ? 'Already possess a roastery account? Login' : 'First-time savorer? Register an account'}
          </button>

          {/* Sponsoring quick presets */}
          <div className="mt-5 pt-4 border-t border-stone-200 space-y-2">
            <span className="text-[9px] font-mono text-stone-400 block text-center font-bold">QUICK AUTORECORD PRESET FOR EVALUATION</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleQuickLogin('indulkarlavanya15@gmail.com', 'Lavanya Indulkar')}
                className="p-2 border border-blue-900/40 hover:border-blue-950 bg-blue-50/20 rounded-lg text-[10px] text-[#0c2340] font-sans text-center transition-colors font-bold flex flex-col justify-center"
              >
                <span>Login as Lavanya</span>
                <span className="text-[8px] font-normal text-stone-400">indulkarlavanya15@gmail.com</span>
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('guest@cafevendome.in', 'Vendôme Guest')}
                className="p-2 border border-stone-200 hover:border-stone-400 bg-white rounded-lg text-[10px] text-stone-600 font-sans text-center transition-colors font-bold flex flex-col justify-center"
              >
                <span>Login as Guest</span>
                <span className="text-[8px] font-normal text-stone-400">guest@cafevendome.in</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
