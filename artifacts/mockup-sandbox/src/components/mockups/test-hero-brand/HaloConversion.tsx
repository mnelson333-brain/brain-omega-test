import React from 'react';
import './_group.css';
import { FlaskConical, Check, ArrowRight, Truck, ShieldPlus } from 'lucide-react';
import botFavicon from './assets/brand-bot-favicon.svg';
import kitImg from './assets/kit-box-closed.png';

export function HaloConversion() {
  return (
    <div className="thb-root">
      <section className="relative min-h-[100dvh] bg-[#0A111F] text-white overflow-hidden flex flex-col justify-start pt-20 md:pt-32 pb-24">
        
        {/* Ambient Spectrum Halo (Centered) */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1200px] h-[800px] pointer-events-none flex justify-center items-start z-0">
          <div className="absolute top-[-20%] w-[600px] h-[600px] bg-[var(--bot-red)]/10 rounded-full blur-[100px] mix-blend-screen animate-pulse" style={{ animationDuration: '8s' }} />
          <div className="absolute top-[-10%] w-[500px] h-[500px] bg-[var(--bot-gold)]/10 rounded-full blur-[100px] mix-blend-screen animate-pulse" style={{ animationDuration: '11s', animationDelay: '2s' }} />
          <div className="absolute top-[0%] w-[700px] h-[700px] bg-[var(--bot-cyan)]/10 rounded-full blur-[120px] mix-blend-screen animate-pulse" style={{ animationDuration: '14s', animationDelay: '5s' }} />
          
          {/* Subtle noise/grid */}
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        </div>

        <div className="container px-4 md:px-8 mx-auto max-w-5xl relative z-10 flex flex-col items-center text-center">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-white font-medium text-sm shadow-sm backdrop-blur-md mb-8">
            <FlaskConical className="w-4 h-4 text-[var(--bot-cyan)]" />
            Clinical RBC Panel
          </div>

          {/* Centered Lockup */}
          <div className="flex flex-col items-center mb-6">
            <div className="w-16 h-16 bg-white/5 backdrop-blur-xl rounded-full shadow-[0_0_30px_rgba(230,30,38,0.2)] border border-white/10 flex items-center justify-center p-3 mb-6">
              <img src={botFavicon} alt="" className="w-full h-full object-contain drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
            </div>
            
            <h1 className="flex flex-col md:flex-row items-center gap-x-3 leading-[1.1] text-[var(--bot-red)] drop-shadow-[0_0_30px_rgba(230,30,38,0.3)]">
              <span className="font-brand text-[3.5rem] md:text-[5rem] tracking-tight">Brain</span>
              <span className="font-brand-light text-[3.5rem] md:text-[5rem] tracking-tight text-[var(--bot-red)] brightness-125 flex items-start">
                Omega Test
                <sup className="text-2xl md:text-3xl mt-3 ml-1 opacity-80">&trade;</sup>
              </span>
            </h1>
          </div>

          {/* Tagline */}
          <p className="text-2xl md:text-3xl font-display font-bold text-white mb-16 leading-tight max-w-2xl text-center text-slate-100 drop-shadow-md">
            Test, don't guess when it comes to your brain health.
          </p>

          {/* Central Decision Module (CTA) */}
          <div className="w-full max-w-xl relative bg-white/[0.03] backdrop-blur-2xl rounded-3xl border border-white/10 p-8 md:p-10 mb-20 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.5)] group overflow-hidden">
            {/* Glowing borders */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--bot-red)] via-[var(--bot-gold)] to-[var(--bot-cyan)] opacity-70"></div>
            
            {/* Product visual hint */}
            <div className="absolute -right-10 -top-10 w-48 h-48 opacity-20 pointer-events-none group-hover:opacity-40 group-hover:scale-110 transition-all duration-700 ease-out">
              <img src={kitImg} alt="" className="w-full h-full object-contain filter blur-[2px]" />
            </div>

            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="text-5xl font-display font-bold text-white mb-2 tracking-tight">$199</div>
              <div className="text-sm text-slate-400 font-medium mb-8">One-time purchase, everything included.</div>
              
              <button className="relative w-full h-16 rounded-xl bg-[var(--bot-red)] text-white font-display font-bold text-xl shadow-[0_0_30px_rgba(230,30,38,0.3)] hover:shadow-[0_0_50px_rgba(230,30,38,0.5)] hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3 overflow-hidden isolate">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full hover:animate-[shimmer_1.5s_infinite] z-[-1]"></div>
                Order Kit
                <ArrowRight className="w-6 h-6" />
              </button>

              <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-8 mt-6 w-full">
                <div className="flex items-center gap-2 text-sm text-slate-300 font-medium">
                  <Truck className="w-4 h-4 text-[var(--bot-cyan)]" />
                  Free Shipping Both Ways
                </div>
                <div className="w-1 h-1 rounded-full bg-white/20 hidden sm:block"></div>
                <div className="flex items-center gap-2 text-sm text-slate-300 font-medium">
                  <ShieldPlus className="w-4 h-4 text-[var(--bot-cyan)]" />
                  HSA/FSA Eligible
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Below the Fold: Secondary Cards */}
        <div className="container px-4 md:px-8 mx-auto max-w-6xl relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Context Card */}
            <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-8 shadow-xl">
              <h3 className="font-display text-xl font-bold text-white mb-4 flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[var(--bot-cyan)]/20 flex items-center justify-center">
                  <FlaskConical className="w-4 h-4 text-[var(--bot-cyan)]" />
                </div>
                Complete Clinical Picture
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed font-medium">
                The Brain Omega Test is a simple, accurate at-home blood test. Collect your sample at home, send it into our lab, and results are posted to your personal dashboard within 7 days after the lab receives your sample. Results provide clear, actionable assessment of key biomarkers linked to brain health, metabolic health, inflammation tone, and cellular fluidity. Our patent-pending Brain Omega Index score gives you comprehensive insight into your overall Brain Omega Test results. Repeat testing tracks your progress over time, and adding family members to your dashboard extends that insight to the people who matter most &mdash; starting with their brain health.
              </p>
            </div>

            {/* Checklist Card */}
            <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-8 shadow-xl relative overflow-hidden">
              <div className="absolute right-0 bottom-0 w-64 h-64 bg-[var(--bot-gold)]/5 rounded-full blur-[60px] pointer-events-none"></div>
              <h3 className="font-display text-xl font-bold text-white mb-6 flex items-center gap-2 relative z-10">
                <div className="w-8 h-8 rounded-full bg-[var(--bot-gold)]/20 flex items-center justify-center">
                  <Check className="w-4 h-4 text-[var(--bot-gold)]" strokeWidth={3} />
                </div>
                What to Expect
              </h3>
              <ul className="space-y-5 relative z-10">
                {[
                  "Pain-free at-home finger prick collection",
                  "CLIA-certified independent lab analysis",
                  "Personalized cognitive report & targeted protocol"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4 text-base font-medium text-slate-200 bg-white/5 p-4 rounded-xl border border-white/5">
                    <div className="w-6 h-6 rounded-full bg-[var(--bot-cyan)]/20 border border-[var(--bot-cyan)]/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 text-[var(--bot-cyan)]" strokeWidth={3} />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

      </section>
    </div>
  );
}
