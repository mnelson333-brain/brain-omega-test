import React from 'react';
import './_group.css';
import { FlaskConical, Check, ShieldCheck } from 'lucide-react';
import botFavicon from './assets/brand-bot-favicon.svg';
import kitImg from './assets/kit-box-closed.png';

const BackgroundWaves = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-[#F0F7FD]">
    <svg 
      className="absolute w-[200%] h-[130%] left-0 bottom-[-10%] opacity-90 mix-blend-color-burn" 
      viewBox="0 0 1200 400" 
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="waveGradVivid" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00AEEF" />
          <stop offset="25%" stopColor="#FDBA16" />
          <stop offset="50%" stopColor="#00AEEF" />
          <stop offset="75%" stopColor="#FDBA16" />
          <stop offset="100%" stopColor="#00AEEF" />
        </linearGradient>
        <style>
          {`
            @keyframes flowVivid {
              0% { transform: translateX(0%); }
              100% { transform: translateX(-50%); }
            }
            .wave-layer-vivid { animation: flowVivid 18s linear infinite; }
            .wave-layer-slow-vivid { animation: flowVivid 26s linear infinite; }
            .wave-layer-fast-vivid { animation: flowVivid 12s linear infinite; }
          `}
        </style>
      </defs>

      <g className="wave-layer-slow-vivid opacity-60">
        <path d="M0,200 C150,320 350,80 600,200 C850,320 1050,80 1200,200 C1350,320 1550,80 1800,200 C2050,320 2250,80 2400,200 L2400,400 L0,400 Z" fill="url(#waveGradVivid)" />
      </g>
      <g className="wave-layer-vivid opacity-70">
        <path d="M0,250 C200,90 400,380 600,250 C800,120 1000,380 1200,250 C1400,120 1600,380 1800,250 C2000,120 2200,380 2400,250 L2400,400 L0,400 Z" fill="url(#waveGradVivid)" />
      </g>
      <g className="wave-layer-fast-vivid opacity-50">
        <path d="M0,300 C250,120 350,420 600,300 C850,180 950,420 1200,300 C1450,180 1550,420 1800,300 C2050,180 2150,420 2400,300 L2400,400 L0,400 Z" fill="url(#waveGradVivid)" />
      </g>
    </svg>
    <div className="absolute inset-0 backdrop-blur-[20px] bg-gradient-to-t from-white/40 to-transparent" />
    
    {/* Floating accent dots */}
    <div className="absolute top-[20%] left-[10%] w-3 h-3 rounded-full bg-[var(--bot-cyan)] shadow-[0_0_15px_var(--bot-cyan)] animate-pulse" style={{ animationDuration: '3s' }} />
    <div className="absolute top-[60%] left-[45%] w-4 h-4 rounded-full bg-[var(--bot-gold)] shadow-[0_0_20px_var(--bot-gold)] animate-pulse" style={{ animationDuration: '4s', animationDelay: '1s' }} />
    <div className="absolute top-[30%] right-[15%] w-2 h-2 rounded-full bg-[var(--bot-red)] shadow-[0_0_10px_var(--bot-red)] animate-pulse" style={{ animationDuration: '2.5s', animationDelay: '0.5s' }} />
    <div className="absolute bottom-[20%] right-[30%] w-3.5 h-3.5 rounded-full bg-[var(--bot-cyan)] shadow-[0_0_15px_var(--bot-cyan)] animate-pulse" style={{ animationDuration: '3.5s', animationDelay: '1.5s' }} />
  </div>
);

export function WaveVividEnergy() {
  return (
    <div className="thb-root">
      <section className="min-h-[100dvh] pt-16 pb-24 relative flex items-center bg-white overflow-hidden">
        <BackgroundWaves />

        <div className="container px-4 md:px-8 mx-auto max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            {/* Left Column: The Certificate */}
            <div className="lg:col-span-7 order-2 lg:order-1 flex flex-col justify-center">
              
              {/* Brand Lockup Emblem */}
              <div className="mb-10 relative z-20 flex flex-col items-start">
                <div className="flex items-center gap-5">
                  <div className="w-20 h-20 bg-white rounded-[1.5rem] shadow-[0_10px_25px_rgba(0,174,239,0.2)] border-2 border-white flex items-center justify-center p-3 relative z-10 rotate-3 hover:rotate-0 transition-transform duration-300">
                    <img src={botFavicon} alt="" className="w-full h-full object-contain" />
                  </div>
                  <h1 className="flex flex-col leading-[0.95] text-[var(--bot-red)]">
                    <span className="font-brand text-[3.5rem] md:text-[4.5rem] tracking-tight drop-shadow-md">Brain</span>
                    <span className="font-brand-light text-[3.5rem] md:text-[4.5rem] tracking-tight flex items-start drop-shadow-md">
                      Omega Test
                      <sup className="text-2xl md:text-3xl mt-2 ml-1 opacity-80">&trade;</sup>
                    </span>
                  </h1>
                </div>
              </div>

              {/* Certificate Body */}
              <div className="relative bg-white/95 backdrop-blur-xl rounded-[2rem] shadow-[0_30px_80px_-20px_rgba(0,174,239,0.25)] border-2 border-white p-8 md:p-12 z-10 overflow-hidden group">
                {/* Chunky Spectrum Top Border */}
                <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-r from-[var(--bot-red)] via-[var(--bot-gold)] to-[var(--bot-cyan)]"></div>
                
                {/* Watermark */}
                <div className="absolute -bottom-10 -right-10 opacity-[0.03] group-hover:opacity-[0.05] group-hover:scale-110 transition-all duration-700 pointer-events-none">
                  <ShieldCheck className="w-96 h-96 text-[var(--bot-cyan)]" />
                </div>

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-8">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--bot-cyan)]/10 text-[var(--bot-cyan)] font-display font-bold text-[13px] tracking-widest shadow-sm">
                      <FlaskConical className="w-4 h-4" />
                      Clinical RBC Panel
                    </div>
                  </div>

                  <p className="text-3xl md:text-[2.25rem] font-display font-black text-[var(--bot-navy)] mb-6 leading-[1.1] tracking-tight">
                    Test, don't guess when it comes to your brain health.
                  </p>

                  <p className="text-[1.125rem] text-[var(--bot-slate)] mb-10 leading-[1.7] font-medium">
                    The Brain Omega Test is a simple, accurate at-home blood test. Collect your sample at home, send it into our lab, and results are posted to your personal dashboard within 7 days after the lab receives your sample. Results provide clear, actionable assessment of key biomarkers linked to brain health, metabolic health, inflammation tone, and cellular fluidity. Our patent-pending Brain Omega Index score gives you comprehensive insight into your overall Brain Omega Test results. Repeat testing tracks your progress over time, and adding family members to your dashboard extends that insight to the people who matter most &mdash; starting with their brain health.
                  </p>

                  <div className="bg-[#F0F7FD] rounded-2xl p-6 mb-10 relative overflow-hidden border border-[#D0E8FA] shadow-inner">
                    <div className="absolute left-0 top-0 bottom-0 w-2 bg-[var(--bot-cyan)]"></div>
                    <ul className="space-y-5 relative z-10 ml-2">
                      {["Pain-free at-home finger prick collection", "CLIA-certified independent lab analysis", "Personalized cognitive report & targeted protocol"].map((item, i) => (
                        <li key={i} className="flex items-start gap-4 text-[16px] font-bold text-[var(--bot-navy)] leading-snug">
                          <div className="w-6 h-6 rounded-full bg-[var(--bot-cyan)] shadow-[0_0_10px_rgba(0,174,239,0.4)] flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="w-3.5 h-3.5 text-white" strokeWidth={4} />
                          </div>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-6 items-center pt-8 border-t-2 border-[#F0F4F8]">
                    <button className="w-full sm:w-auto h-14 px-10 text-[16px] tracking-[0.15em] font-display font-black bg-[var(--bot-red)] hover:bg-[#CC1A22] text-white rounded-xl shadow-[0_15px_30px_-10px_rgba(230,30,38,0.5)] transition-all hover:-translate-y-1 active:translate-y-0 active:shadow-md relative overflow-hidden group/btn">
                      <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700"></div>
                      <span className="relative z-10">Order Kit - $199</span>
                    </button>
                    <div className="text-[14px] text-[var(--bot-slate)] font-bold tracking-wider flex flex-col items-center sm:items-start gap-1">
                      <span>Free Shipping Both Ways</span>
                      <span className="text-[12px] text-[var(--bot-cyan)] bg-[var(--bot-cyan)]/10 px-2 py-0.5 rounded-md mt-1 inline-block">HSA/FSA Eligible</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Product Image */}
            <div className="lg:col-span-5 order-1 lg:order-2 relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md perspective-[1200px]">
                
                {/* Vibrant glow behind card */}
                <div className="absolute inset-0 bg-[var(--bot-cyan)] blur-[80px] opacity-20 rounded-full"></div>
                <div className="absolute -inset-10 bg-[var(--bot-gold)] blur-[100px] opacity-20 rounded-full translate-x-10 translate-y-10"></div>
                
                {/* 3D floating effect containers */}
                <div className="absolute inset-0 bg-white rounded-[2.5rem] shadow-[0_40px_80px_-20px_rgba(0,174,239,0.3)] rotate-3 scale-105 transition-transform duration-500 hover:rotate-6 translate-z-[-30px]"></div>
                
                <div className="relative aspect-[4/5] rounded-[2.5rem] bg-gradient-to-br from-[#F0F7FD] to-white border-4 border-white p-8 flex items-center justify-center shadow-2xl overflow-hidden z-10 group hover:-translate-y-2 transition-all duration-500">
                  
                  {/* Energetic inner glow */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[var(--bot-cyan)]/20 blur-[40px] rounded-full group-hover:scale-125 transition-transform duration-700"></div>
                  
                  <img
                    src={kitImg}
                    alt="Brain Omega Test Kit"
                    className="w-full h-auto object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,0.2)] relative z-10 group-hover:scale-110 group-hover:-translate-y-4 transition-all duration-500 ease-out"
                  />
                  
                  {/* Sporty clinical stamp */}
                  <div className="absolute bottom-6 right-6 w-20 h-20 bg-[var(--bot-red)] rounded-2xl shadow-[0_15px_30px_rgba(230,30,38,0.3)] border-4 border-white flex items-center justify-center z-20 group-hover:rotate-12 transition-transform duration-500">
                    <img src={botFavicon} alt="" className="w-10 h-10 brightness-0 invert" />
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
