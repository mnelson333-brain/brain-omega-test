import React from 'react';
import './_group.css';
import { FlaskConical, Check, ShieldCheck } from 'lucide-react';
import botFavicon from './assets/brand-bot-favicon.svg';
import kitImg from './assets/kit-box-closed.png';

const BackgroundWaves = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-[#FCFBF8]">
    {/* Subtle paper grain texture */}
    <div className="absolute inset-0 opacity-[0.04] mix-blend-multiply" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
    
    <svg 
      className="absolute w-[200%] h-[120%] left-0 bottom-0 opacity-60" 
      viewBox="0 0 1200 400" 
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="waveGradWarm" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--bot-cyan)" stopOpacity="0.7" />
          <stop offset="25%" stopColor="#D99C2B" stopOpacity="0.8" /> {/* Deeper amber gold */}
          <stop offset="50%" stopColor="var(--bot-red)" stopOpacity="0.6" />
          <stop offset="75%" stopColor="#D99C2B" stopOpacity="0.8" />
          <stop offset="100%" stopColor="var(--bot-cyan)" stopOpacity="0.7" />
        </linearGradient>
        <style>
          {`
            @keyframes flowWarm {
              0% { transform: translateX(0%); }
              100% { transform: translateX(-50%); }
            }
            .wave-layer-w { animation: flowWarm 22s ease-in-out infinite alternate; }
            .wave-layer-slow-w { animation: flowWarm 32s ease-in-out infinite alternate-reverse; }
            .wave-layer-fast-w { animation: flowWarm 18s ease-in-out infinite alternate; }
          `}
        </style>
      </defs>

      {/* Repeating paths to allow smooth horizontal translation */}
      <g className="wave-layer-slow-w opacity-[0.35] mix-blend-multiply">
        <path d="M0,200 C150,300 350,100 600,200 C850,300 1050,100 1200,200 C1350,300 1550,100 1800,200 C2050,300 2250,100 2400,200 L2400,400 L0,400 Z" fill="url(#waveGradWarm)" />
      </g>
      <g className="wave-layer-w opacity-[0.45] mix-blend-multiply">
        <path d="M0,250 C200,100 400,350 600,250 C800,150 1000,350 1200,250 C1400,150 1600,350 1800,250 C2000,150 2200,350 2400,250 L2400,400 L0,400 Z" fill="url(#waveGradWarm)" />
      </g>
      <g className="wave-layer-fast-w opacity-50 mix-blend-multiply">
        <path d="M0,300 C250,150 350,400 600,300 C850,200 950,400 1200,300 C1450,200 1550,400 1800,300 C2050,200 2150,400 2400,300 L2400,400 L0,400 Z" fill="url(#waveGradWarm)" />
      </g>
    </svg>
    <div className="absolute inset-0 backdrop-blur-[35px] bg-gradient-to-t from-transparent to-[#FCFBF8]/85" />
  </div>
);

export function WaveWarmEditorial() {
  return (
    <div className="thb-root">
      <section className="min-h-[100dvh] pt-16 pb-24 relative flex items-center">
        <BackgroundWaves />

        <div className="container px-4 md:px-8 mx-auto max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            {/* Left Column: The Certificate */}
            <div className="lg:col-span-7 order-2 lg:order-1 flex flex-col justify-center">
              
              {/* Brand Lockup Emblem */}
              <div className="mb-10 relative z-20 flex flex-col items-start">
                <div className="flex items-center gap-6">
                  <div className="w-[5.5rem] h-[5.5rem] bg-[#FCFBF8] rounded-full shadow-[0_8px_24px_rgba(140,120,100,0.12)] border-[3px] border-[#F2EDE4] flex items-center justify-center p-3 relative z-10">
                    <img src={botFavicon} alt="" className="w-full h-full object-contain opacity-90 drop-shadow-sm" />
                  </div>
                  <h1 className="flex flex-col leading-[0.92] text-[var(--bot-red)]">
                    <span className="font-brand text-[3.75rem] md:text-[4.75rem] tracking-tight drop-shadow-sm">Brain</span>
                    <span className="font-brand-light text-[3.75rem] md:text-[4.75rem] tracking-tight flex items-start drop-shadow-sm">
                      Omega Test
                      <sup className="text-2xl md:text-3xl mt-2.5 ml-1 opacity-75">&trade;</sup>
                    </span>
                  </h1>
                </div>
              </div>

              {/* Certificate Body */}
              <div className="relative bg-[#FFFFFF]/95 backdrop-blur-xl rounded-[2rem] shadow-[0_24px_60px_-12px_rgba(160,140,120,0.15)] border border-[#F2EDE4] p-10 md:p-14 z-10 overflow-hidden group hover:bg-[#FFFFFF] transition-colors duration-700">
                {/* Spectrum Top Border - Softened for Warm Editorial */}
                <div className="absolute top-0 left-0 right-0 h-2.5 bg-gradient-to-r from-[var(--bot-red)] via-[#D99C2B] to-[#45C4F0] opacity-80 group-hover:opacity-100 transition-opacity duration-700"></div>
                
                {/* Watermark */}
                <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-[30%] opacity-[0.02] group-hover:opacity-[0.035] transition-opacity duration-1000 pointer-events-none">
                  <ShieldCheck className="w-[28rem] h-[28rem] text-[#D99C2B]" />
                </div>

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-10">
                    <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#F5F2ED] border border-[#EBE5DC] text-[#4A4640] font-bold text-[12px] tracking-[0.15em] shadow-sm">
                      <FlaskConical className="w-4 h-4 text-[#45C4F0]" />
                      Clinical RBC Panel
                    </div>
                  </div>

                  <p className="text-[1.75rem] md:text-[2.25rem] font-display font-semibold text-[#2C2A26] mb-8 leading-[1.2] tracking-tight">
                    Test, don't guess when it comes to your brain health.
                  </p>

                  <p className="text-[1.125rem] text-[#635E56] mb-12 leading-[1.85] font-normal">
                    The Brain Omega Test is a simple, accurate at-home blood test. Collect your sample at home, send it into our lab, and results are posted to your personal dashboard within 7 days after the lab receives your sample. Results provide clear, actionable assessment of key biomarkers linked to brain health, metabolic health, inflammation tone, and cellular fluidity. Our patent-pending Brain Omega Index score gives you comprehensive insight into your overall Brain Omega Test results. Repeat testing tracks your progress over time, and adding family members to your dashboard extends that insight to the people who matter most &mdash; starting with their brain health.
                  </p>

                  <div className="bg-[#FAF8F5] border border-[#EAE3DA] rounded-2xl p-7 mb-12 relative overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-2 bg-[#D99C2B]/40"></div>
                    <ul className="space-y-5 relative z-10 pl-2">
                      {["Pain-free at-home finger prick collection", "CLIA-certified independent lab analysis", "Personalized cognitive report & targeted protocol"].map((item, i) => (
                        <li key={i} className="flex items-start gap-4 text-[1.05rem] font-medium text-[#4A4640]">
                          <div className="w-6 h-6 rounded-full bg-[#F5F2ED] border border-[#EAE3DA] shadow-sm flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="w-3.5 h-3.5 text-[#D99C2B]" strokeWidth={3} />
                          </div>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-8 items-center pt-10 border-t border-[#EAE3DA]">
                    <button className="w-full sm:w-auto h-14 px-12 text-[15px] tracking-[0.15em] font-display font-bold bg-[var(--bot-red)] hover:bg-[#CC1A22] text-white rounded-xl shadow-[0_8px_20px_rgba(230,30,38,0.2)] transition-all hover:-translate-y-0.5 active:translate-y-0 relative overflow-hidden group/btn">
                      <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 ease-in-out"></div>
                      <span className="relative z-10">Order Kit - $199</span>
                    </button>
                    <div className="text-[14px] text-[#635E56] font-semibold tracking-wide flex flex-col items-center sm:items-start gap-2">
                      <span>Free Shipping Both Ways</span>
                      <span className="text-[12px] text-[#8C867B] font-normal">HSA/FSA Eligible</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Product Image */}
            <div className="lg:col-span-5 order-1 lg:order-2 relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[28rem] perspective-[1200px]">
                
                {/* 3D floating effect containers */}
                <div className="absolute inset-0 bg-[#FAF8F5]/80 backdrop-blur-2xl rounded-[3rem] shadow-[0_40px_80px_-20px_rgba(160,140,120,0.2)] border border-[#FFFFFF] rotate-3 scale-105 transition-transform duration-1000 hover:rotate-6 translate-z-[-30px]"></div>
                
                <div className="relative aspect-[4/5] rounded-[3rem] bg-gradient-to-br from-[#FFFFFF] to-[#F5F2ED] backdrop-blur-3xl border border-[#FFFFFF] p-10 flex items-center justify-center shadow-2xl overflow-hidden z-10 group hover:shadow-[0_50px_100px_-20px_rgba(160,140,120,0.25)] transition-all duration-1000">
                  
                  {/* Subtle spectrum background blur behind the kit */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-br from-[#E61E26]/5 via-[#D99C2B]/10 to-[#00AEEF]/5 blur-[60px] rounded-full mix-blend-multiply group-hover:scale-125 transition-transform duration-1000"></div>
                  
                  <img
                    src={kitImg}
                    alt="Brain Omega Test Kit"
                    className="w-full h-auto object-contain drop-shadow-[0_30px_50px_rgba(120,110,100,0.15)] relative z-10 group-hover:scale-105 group-hover:-translate-y-6 transition-all duration-1000 ease-out"
                  />
                  
                  {/* Small clinical stamp on image */}
                  <div className="absolute bottom-10 right-10 w-24 h-24 bg-[#FFFFFF] rounded-full shadow-[0_15px_40px_rgba(140,120,100,0.15)] border border-[#F5F2ED] flex items-center justify-center z-20 group-hover:-rotate-12 transition-transform duration-700">
                    <img src={botFavicon} alt="" className="w-11 h-11 opacity-85" />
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
