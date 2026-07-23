import React from 'react';
import './_group.css';
import { FlaskConical, Check, ShieldCheck } from 'lucide-react';
import kitImg from './assets/kit-box-closed.png';

export function HaloKitReveal() {
  return (
    <div className="thb-root">
      <section className="min-h-[100dvh] overflow-hidden relative bg-[#0A111F] text-white flex flex-col justify-between pt-12 pb-24">
        {/* Ambient Luminous Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Spotlight from top */}
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-b from-[var(--bot-cyan)]/20 via-[var(--bot-gold)]/5 to-transparent rounded-full blur-[80px] mix-blend-screen" />
          
          <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-[var(--bot-red)]/10 rounded-full blur-[120px] mix-blend-screen" />
          <div className="absolute bottom-1/4 right-1/4 w-[800px] h-[800px] bg-[var(--bot-cyan)]/10 rounded-full blur-[150px] mix-blend-screen" />
          
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        </div>

        {/* Compact Header Lockup */}
        <div className="container px-4 mx-auto relative z-20 flex flex-col items-center text-center mt-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-200 font-bold text-sm shadow-sm backdrop-blur-md mb-8">
            <FlaskConical className="w-4 h-4 text-[var(--bot-cyan)]" />
            Clinical RBC Panel
          </div>

          <h1 className="flex flex-col md:flex-row items-center gap-3 leading-[1] text-[var(--bot-red)] drop-shadow-[0_0_30px_rgba(230,30,38,0.4)] mb-4">
            <span className="font-brand text-[3rem] md:text-[4rem] tracking-tight text-[var(--bot-red)]">Brain</span>
            <span className="font-brand-light text-[3rem] md:text-[4rem] tracking-tight flex items-start text-[var(--bot-red)] brightness-125">
              Omega Test
              <sup className="text-xl md:text-2xl mt-2 ml-1 opacity-80">™</sup>
            </span>
          </h1>

          <p className="text-xl md:text-2xl font-display font-bold text-white mb-6 max-w-2xl drop-shadow-md">
            Test, don't guess when it comes to your brain health.
          </p>
        </div>

        {/* Product Centerpiece with Callouts */}
        <div className="container px-4 mx-auto relative z-10 flex-grow flex items-center justify-center my-12">
          <div className="relative w-full max-w-5xl aspect-[16/9] md:aspect-auto flex items-center justify-center">
            
            {/* Base platform glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/4 w-[60%] h-[20%] bg-gradient-to-r from-transparent via-[var(--bot-cyan)]/20 to-transparent blur-[40px] rounded-[100%] pointer-events-none"></div>

            {/* The Kit Image */}
            <div className="relative z-20 max-w-[300px] md:max-w-[450px]">
              <img
                src={kitImg}
                alt="Brain Omega Test Kit"
                className="w-full h-auto object-contain drop-shadow-[0_40px_80px_rgba(0,0,0,0.8)] relative z-10 hover:scale-105 transition-transform duration-700 ease-out"
              />
              
              {/* Product Internal Glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[var(--bot-cyan)]/0 via-[var(--bot-gold)]/10 to-[var(--bot-red)]/0 rounded-3xl mix-blend-overlay pointer-events-none z-20"></div>
            </div>

            {/* Annotations / Callouts (Desktop) */}
            <div className="hidden md:block absolute inset-0 z-30 pointer-events-none">
              
              {/* Callout 1: Top Left */}
              <div className="absolute top-[10%] left-0 w-[30%] flex flex-col items-end text-right">
                <div className="text-slate-200 font-bold mb-2 flex items-center gap-2">
                  Pain-free at-home finger prick collection
                  <div className="w-6 h-6 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 text-[var(--bot-cyan)]" />
                  </div>
                </div>
                <svg className="w-32 h-16 opacity-40 overflow-visible" viewBox="0 0 100 50">
                  <path d="M 100,50 Q 80,50 50,25 T 0,0" fill="none" stroke="url(#line-grad-1)" strokeWidth="1.5" strokeDasharray="4 4" />
                  <circle cx="100" cy="50" r="3" fill="var(--bot-cyan)" />
                </svg>
              </div>

              {/* Callout 2: Bottom Left */}
              <div className="absolute bottom-[20%] left-0 w-[28%] flex flex-col items-end text-right">
                <div className="text-slate-200 font-bold mb-2 flex items-center gap-2">
                  CLIA-certified independent lab analysis
                  <div className="w-6 h-6 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 text-[var(--bot-gold)]" />
                  </div>
                </div>
                <svg className="w-40 h-24 opacity-40 overflow-visible" viewBox="0 0 100 50">
                  <path d="M 100,0 Q 60,0 30,25 T 0,50" fill="none" stroke="url(#line-grad-2)" strokeWidth="1.5" strokeDasharray="4 4" />
                  <circle cx="100" cy="0" r="3" fill="var(--bot-gold)" />
                </svg>
              </div>

              {/* Callout 3: Center Right */}
              <div className="absolute top-[40%] right-0 w-[30%] flex flex-col items-start text-left">
                <div className="text-slate-200 font-bold mb-2 flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 text-[var(--bot-red)]" />
                  </div>
                  Personalized cognitive report & targeted protocol
                </div>
                <svg className="w-32 h-12 opacity-40 overflow-visible" viewBox="0 0 100 50" style={{ transform: 'scaleX(-1)' }}>
                  <path d="M 100,25 L 0,25" fill="none" stroke="url(#line-grad-3)" strokeWidth="1.5" strokeDasharray="4 4" />
                  <circle cx="100" cy="25" r="3" fill="var(--bot-red)" />
                </svg>
              </div>

              {/* Gradients for Lines */}
              <svg width="0" height="0">
                <defs>
                  <linearGradient id="line-grad-1" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                    <stop offset="100%" stopColor="var(--bot-cyan)" />
                  </linearGradient>
                  <linearGradient id="line-grad-2" x1="0" y1="1" x2="1" y2="0">
                    <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                    <stop offset="100%" stopColor="var(--bot-gold)" />
                  </linearGradient>
                  <linearGradient id="line-grad-3" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                    <stop offset="100%" stopColor="var(--bot-red)" />
                  </linearGradient>
                </defs>
              </svg>

            </div>
          </div>
        </div>

        {/* Mobile Callouts (Visible only on small screens) */}
        <div className="container px-6 mx-auto md:hidden relative z-20 mb-10">
          <ul className="space-y-4">
            {["Pain-free at-home finger prick collection", "CLIA-certified independent lab analysis", "Personalized cognitive report & targeted protocol"].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-[15px] font-bold text-slate-200 bg-white/5 border border-white/10 rounded-xl p-4 backdrop-blur-sm">
                <div className="w-6 h-6 rounded-full bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0">
                  <Check className={`w-3.5 h-3.5 ${i === 0 ? 'text-[var(--bot-cyan)]' : i === 1 ? 'text-[var(--bot-gold)]' : 'text-[var(--bot-red)]'}`} strokeWidth={3} />
                </div>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Long Text & CTA Area */}
        <div className="container px-4 mx-auto relative z-20 flex flex-col items-center max-w-4xl text-center">
          <div className="mb-10 text-sm md:text-base text-slate-400 leading-relaxed font-medium bg-white/5 p-6 md:p-8 rounded-2xl border border-white/10 backdrop-blur-xl shadow-xl">
            The Brain Omega Test is a simple, accurate at-home blood test. Collect your sample at home, send it into our lab, and results are posted to your personal dashboard within 7 days after the lab receives your sample. Results provide clear, actionable assessment of key biomarkers linked to brain health, metabolic health, inflammation tone, and cellular fluidity. Our patent-pending Brain Omega Index score gives you comprehensive insight into your overall Brain Omega Test results. Repeat testing tracks your progress over time, and adding family members to your dashboard extends that insight to the people who matter most &mdash; starting with their brain health.
          </div>

          <div className="flex flex-col sm:flex-row gap-6 items-center justify-center">
            <button className="relative w-full sm:w-auto h-14 px-12 text-[17px] font-display font-bold bg-[var(--bot-red)] text-white rounded-lg shadow-[0_0_30px_rgba(230,30,38,0.4)] transition-all hover:bg-[#CC1A22] hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(230,30,38,0.6)] group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
              Order Kit - $199
            </button>
            <div className="text-sm text-slate-400 font-bold flex flex-col items-center sm:items-start gap-1">
              <span className="text-white drop-shadow-sm flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[var(--bot-cyan)]" /> Free Shipping Both Ways
              </span>
              <span className="text-[12px] text-[var(--bot-cyan)] opacity-90 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" /> HSA/FSA Eligible
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
