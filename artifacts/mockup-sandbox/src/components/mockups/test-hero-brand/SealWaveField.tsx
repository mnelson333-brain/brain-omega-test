import React from 'react';
import './_group.css';
import { FlaskConical, Check, ShieldCheck } from 'lucide-react';
import botFavicon from './assets/brand-bot-favicon.svg';
import kitImg from './assets/kit-box-closed.png';

const BackgroundWaves = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-[#F4F7FB]">
    <svg 
      className="absolute w-[200%] h-[120%] left-0 bottom-0 opacity-80" 
      viewBox="0 0 1200 400" 
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="waveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--bot-cyan)" />
          <stop offset="25%" stopColor="var(--bot-gold)" />
          <stop offset="50%" stopColor="var(--bot-red)" />
          <stop offset="75%" stopColor="var(--bot-gold)" />
          <stop offset="100%" stopColor="var(--bot-cyan)" />
        </linearGradient>
        <style>
          {`
            @keyframes flow {
              0% { transform: translateX(0%); }
              100% { transform: translateX(-50%); }
            }
            .wave-layer { animation: flow 20s linear infinite; }
            .wave-layer-slow { animation: flow 30s linear infinite; }
            .wave-layer-fast { animation: flow 15s linear infinite; }
          `}
        </style>
      </defs>

      {/* Repeating paths to allow smooth horizontal translation */}
      <g className="wave-layer-slow opacity-30 mix-blend-multiply">
        <path d="M0,200 C150,300 350,100 600,200 C850,300 1050,100 1200,200 C1350,300 1550,100 1800,200 C2050,300 2250,100 2400,200 L2400,400 L0,400 Z" fill="url(#waveGrad)" />
      </g>
      <g className="wave-layer opacity-40 mix-blend-multiply">
        <path d="M0,250 C200,100 400,350 600,250 C800,150 1000,350 1200,250 C1400,150 1600,350 1800,250 C2000,150 2200,350 2400,250 L2400,400 L0,400 Z" fill="url(#waveGrad)" />
      </g>
      <g className="wave-layer-fast opacity-50 mix-blend-multiply">
        <path d="M0,300 C250,150 350,400 600,300 C850,200 950,400 1200,300 C1450,200 1550,400 1800,300 C2050,200 2150,400 2400,300 L2400,400 L0,400 Z" fill="url(#waveGrad)" />
      </g>
    </svg>
    <div className="absolute inset-0 backdrop-blur-[30px] bg-gradient-to-t from-transparent to-[#F4F7FB]/80" />
  </div>
);

export function SealWaveField() {
  return (
    <div className="thb-root">
      <section className="min-h-[100dvh] pt-16 pb-24 relative flex items-center">
        <BackgroundWaves />

        <div className="container px-4 md:px-8 mx-auto max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            {/* Left Column: The Certificate */}
            <div className="lg:col-span-7 order-2 lg:order-1 flex flex-col justify-center">
              
              {/* Brand Lockup Emblem */}
              <div className="mb-8 relative z-20 flex flex-col items-start">
                <div className="flex items-center gap-5">
                  <div className="w-20 h-20 bg-white rounded-full shadow-lg border-4 border-white flex items-center justify-center p-3 relative z-10">
                    <div className="absolute inset-[-4px] rounded-full border border-[var(--bot-border)]"></div>
                    <img src={botFavicon} alt="" className="w-full h-full object-contain drop-shadow-sm" />
                  </div>
                  <h1 className="flex flex-col leading-[0.95] text-[var(--bot-red)]">
                    <span className="font-brand text-[3.5rem] md:text-[4.5rem] tracking-tight drop-shadow-sm">Brain</span>
                    <span className="font-brand-light text-[3.5rem] md:text-[4.5rem] tracking-tight flex items-start drop-shadow-sm">
                      Omega Test
                      <sup className="text-2xl md:text-3xl mt-2 ml-1 opacity-80">&trade;</sup>
                    </span>
                  </h1>
                </div>
              </div>

              {/* Certificate Body */}
              <div className="relative bg-white/90 backdrop-blur-md rounded-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-white/50 p-8 md:p-12 z-10 overflow-hidden group hover:bg-white transition-colors duration-500">
                {/* Spectrum Top Border */}
                <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-[var(--bot-red)] via-[var(--bot-gold)] to-[var(--bot-cyan)] opacity-90 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Watermark */}
                <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 opacity-[0.02] group-hover:opacity-[0.04] transition-opacity duration-700 pointer-events-none">
                  <ShieldCheck className="w-80 h-80" />
                </div>

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-8">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[var(--bot-bg)] border border-[var(--bot-border)] text-[var(--bot-navy)] font-bold text-[11px] tracking-[0.2em] shadow-sm">
                      <FlaskConical className="w-4 h-4 text-[var(--bot-cyan)]" />
                      Clinical RBC Panel
                    </div>
                  </div>

                  <p className="text-2xl md:text-[2rem] font-display font-bold text-[var(--bot-navy)] mb-6 leading-tight">
                    Test, don't guess when it comes to your brain health.
                  </p>

                  <p className="text-[1.05rem] text-[var(--bot-slate)] mb-10 leading-[1.8] font-medium">
                    The Brain Omega Test is a simple, accurate at-home blood test. Collect your sample at home, send it into our lab, and results are posted to your personal dashboard within 7 days after the lab receives your sample. Results provide clear, actionable assessment of key biomarkers linked to brain health, metabolic health, inflammation tone, and cellular fluidity. Our patent-pending Brain Omega Index score gives you comprehensive insight into your overall Brain Omega Test results. Repeat testing tracks your progress over time, and adding family members to your dashboard extends that insight to the people who matter most &mdash; starting with their brain health.
                  </p>

                  <div className="bg-[#F8FAFC]/80 backdrop-blur-sm border border-[#E2E8F0] rounded-xl p-6 mb-10 relative overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-[var(--bot-cyan)] to-[var(--bot-cyan)]/30 rounded-l-xl"></div>
                    <ul className="space-y-4 relative z-10">
                      {["Pain-free at-home finger prick collection", "CLIA-certified independent lab analysis", "Personalized cognitive report & targeted protocol"].map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-[15px] font-bold text-[var(--bot-navy)]">
                          <div className="w-6 h-6 rounded-full bg-white border border-[#E2E8F0] shadow-sm flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="w-3.5 h-3.5 text-[var(--bot-cyan)]" strokeWidth={3.5} />
                          </div>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-6 items-center pt-8 border-t border-[var(--bot-border)]">
                    <button className="w-full sm:w-auto h-14 px-10 text-[15px] tracking-widest font-display font-bold bg-[var(--bot-red)] hover:bg-[#CC1A22] text-white rounded shadow-[0_4px_14px_rgba(230,30,38,0.25)] transition-all hover:-translate-y-0.5 active:translate-y-0 relative overflow-hidden group/btn">
                      <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700"></div>
                      <span className="relative z-10">Order Kit - $199</span>
                    </button>
                    <div className="text-[13px] text-[var(--bot-slate)] font-bold tracking-widest flex flex-col items-center sm:items-start gap-1.5">
                      <span>Free Shipping Both Ways</span>
                      <span className="text-[11px] text-[var(--bot-navy)] opacity-70">HSA/FSA Eligible</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Product Image */}
            <div className="lg:col-span-5 order-1 lg:order-2 relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md perspective-[1000px]">
                
                {/* 3D floating effect containers */}
                <div className="absolute inset-0 bg-white/80 backdrop-blur-xl rounded-[2rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)] border border-white rotate-6 scale-105 transition-transform duration-700 hover:rotate-12 translate-z-[-20px]"></div>
                
                <div className="relative aspect-[4/5] rounded-[2rem] bg-gradient-to-br from-white/90 to-white/50 backdrop-blur-2xl border border-white/60 p-8 flex items-center justify-center shadow-xl overflow-hidden z-10 group hover:shadow-2xl transition-all duration-700">
                  
                  {/* Subtle spectrum background blur behind the kit */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-to-br from-[var(--bot-red)]/10 via-[var(--bot-gold)]/10 to-[var(--bot-cyan)]/10 blur-[50px] rounded-full mix-blend-multiply group-hover:scale-110 transition-transform duration-700"></div>
                  
                  <img
                    src={kitImg}
                    alt="Brain Omega Test Kit"
                    className="w-full h-auto object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.15)] relative z-10 group-hover:scale-105 group-hover:-translate-y-4 transition-all duration-700 ease-out"
                  />
                  
                  {/* Small clinical stamp on image */}
                  <div className="absolute bottom-8 right-8 w-20 h-20 bg-white rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.1)] border border-[var(--bot-border)] flex items-center justify-center z-20 group-hover:-rotate-12 transition-transform duration-500">
                    <img src={botFavicon} alt="" className="w-10 h-10 opacity-80" />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
