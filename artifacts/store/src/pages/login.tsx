import React from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { LogIn, Lock } from 'lucide-react';
import botFavicon from '@/assets/brand/brand-bot-favicon.svg';

export default function Login() {
  const [, navigate] = useLocation();

  return (
    <div className="w-full min-h-[80vh] bg-[var(--dash-bg)] flex items-center justify-center px-4 py-24">
      <div className="w-full max-w-md bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-8 relative overflow-hidden">
        <div
          className="absolute left-0 top-0 right-0 h-1.5"
          style={{ background: 'linear-gradient(90deg, #00AEEF 0%, #FDBA16 50%, #E61E26 100%)' }}
        />
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center p-2">
            <img src={botFavicon} alt="" className="w-full h-full object-contain" />
          </div>
          <div>
            <h1 className="font-display font-bold text-xl text-[var(--bot-navy)] leading-tight">Customer Login</h1>
            <p className="text-xs text-slate-500 font-medium">Access your dashboard and test results</p>
          </div>
        </div>

        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            navigate('/sample-report');
          }}
        >
          <div>
            <label htmlFor="email" className="block text-xs font-bold text-slate-500 tracking-widest mb-1.5">Email</label>
            <input
              id="email"
              type="email"
              required
              placeholder="you@example.com"
              className="w-full h-11 rounded-lg border border-slate-200 px-3 text-sm text-[#1D2939] focus:outline-none focus:ring-2 focus:ring-[var(--bot-cyan)]/40 focus:border-[var(--bot-cyan)]"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-xs font-bold text-slate-500 tracking-widest mb-1.5">Password</label>
            <input
              id="password"
              type="password"
              required
              placeholder="••••••••"
              className="w-full h-11 rounded-lg border border-slate-200 px-3 text-sm text-[#1D2939] focus:outline-none focus:ring-2 focus:ring-[var(--bot-cyan)]/40 focus:border-[var(--bot-cyan)]"
            />
          </div>

          <Button
            type="submit"
            className="w-full h-11 bg-[var(--bot-red)] hover:bg-[#CC1A22] text-white font-display font-bold tracking-widest text-sm rounded-lg flex items-center justify-center gap-2"
          >
            <LogIn className="w-4 h-4" />
            Log In
          </Button>
        </form>

        <div className="mt-6 pt-5 border-t border-slate-100 flex items-center gap-2 text-[11px] text-slate-500 font-medium">
          <Lock className="w-3.5 h-3.5 text-[var(--bot-cyan)] shrink-0" />
          Demo portal — logging in opens a sample results dashboard while the customer portal is in development.
        </div>
      </div>
    </div>
  );
}
