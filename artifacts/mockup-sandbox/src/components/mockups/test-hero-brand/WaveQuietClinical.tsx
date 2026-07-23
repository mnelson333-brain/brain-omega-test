import React from 'react';
import './_group.css';
import { FlaskConical, Check, ShieldCheck } from 'lucide-react';
import botFavicon from './assets/brand-bot-favicon.svg';
import kitImg from './assets/kit-box-closed.png';

const BackgroundWaves = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-[#FAFAFA]">
    {/* Clean, precise, thin-line clinical waves */}
    <svg 
      className="absolute w-[200%] h-[120%] left-0 bottom-0 opacity-40" 
      viewBox="0 0 1200 400" 
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <style>
          {`
            @keyframes flow-clinical {
              0% { transform: translateX(0%); }
              100% { transform: translateX(-50%); }
            }
            .clinical-line { 
              animation: flow-clinical 40s linear infinite; 
              fill: none;
              stroke-width: 0.5;
            }
          `}
        </style>
      </defs>

      {/* Repeating thin clinical paths */}
      <g className="clinical-line" stroke="var(--bot-cyan)" opacity="0.3">
        <path d="M0,200 C150,300 350,100 600,200 C850,300 1050,100 1200,200 C1350,300 1550,100 1800,200 C2050,300 2250,100 2400,200 L2400,200 L0,200 Z" />
      </g>
      <g className="clinical-line" stroke="var(--bot-slate)" opacity="0.15" style={{ animationDuration: '30s' }}>
        <path d="M0,250 C200,100 400,350 600,250 C800,150 1000,350 1200,250 C1400,150 1600,350 1800,250 C2000,150 2200,350 2400,250 L2400,250 L0,250 Z" />
      </g>
      <g className="clinical-line" stroke="var(--bot-slate)" opacity="0.1" style={{ animationDuration: '50s' }}>
        <path d="M0,300 C250,150 350,400 600,300 C850,200 950,400 1200,300 C1450,200 1550,400 1800,300 C2050,200 2150,400 2400,300 L2400,300 L0,300 Z" />
      </g>
    </svg>
    <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-transparent to-[#FAFAFA]/90" />
  </div>
);

export function WaveQuietClinical() {
  return (
    <div className="thb-root">
      <section className="min-h-[100dvh] pt-16 pb-24 relative flex items-center bg-[#FAFAFA]">
        <BackgroundWaves />

        <div className="container px-4 md:px-8 mx-auto max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            {/* Left Column: The Certificate */}
            <div className="lg:col-span-7 order-2 lg:order-1 flex flex-col justify-center">
              
              {/* Brand Lockup Emblem */}
              <div className="mb-10 relative z-20 flex flex-col items-start">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-white border border-[#E2E8F0] flex items-center justify-center p-2.5 relative z-10 rounded-sm">
                    <img src={botFavicon} alt="" className="w-full h-full object-contain" />
                  </div>
                  <h1 className="flex flex-col leading-[0.9] text-[var(--bot-red)]">
                    <span className="font-brand text-[3.25rem] md:text-[4.25rem] tracking-tight">Brain</span>
                    <span className="font-brand-light text-[3.25rem] md:text-[4.25rem] tracking-tight flex items-start">
                      Omega Test
                      <sup className="text-xl md:text-2xl mt-1.5 ml-1 opacity-80">&trade;</sup>
                    </span>
                  </h1>
                </div>
              </div>

              {/* Certificate Body */}
              <div className="relative bg-white rounded-sm border border-[#E2E8F0] p-10 md:p-14 z-10 overflow-hidden group">
                {/* Thin Spectrum Top Border */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[var(--bot-red)] via-[var(--bot-gold)] to-[var(--bot-cyan)] opacity-80"></div>
                
                {/* Precise Watermark */}
                <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/3 opacity-[0.02] pointer-events-none">
                  <ShieldCheck className="w-96 h-96 stroke-1" />
                </div>

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-10">
                    <div className="inline-flex items-center gap-2.5 px-3 py-1 bg-white border border-[#E2E8F0] text-[var(--bot-slate)] font-bold text-[11px] tracking-[0.2em] rounded-sm">
                      <FlaskConical className="w-3.5 h-3.5 text-[var(--bot-cyan)] stroke-2" />
                      Clinical RBC Panel
                    </div>
                  </div>

                  <p className="text-2xl md:text-[1.85rem] font-display font-medium text-[var(--bot-navy)] mb-8 leading-[1.15] tracking-tight max-w-[90%]">
                    Test, don't guess when it comes to your brain health.
                  </p>

                  <p className="text-[15px] text-[#64748B] mb-12 leading-[1.8] font-normal max-w-prose">
                    The Brain Omega Test is a simple, accurate at-home blood test. Collect your sample at home, send it into our lab, and results are posted to your personal dashboard within 7 days after the lab receives your sample. Results provide clear, actionable assessment of key biomarkers linked to brain health, metabolic health, inflammation tone, and cellular fluidity. Our patent-pending Brain Omega Index score gives you comprehensive insight into your overall Brain Omega Test results. Repeat testing tracks your progress over time, and adding family members to your dashboard extends that insight to the people who matter most &mdash; starting with their brain health.
                  </p>

                  <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-sm p-8 mb-12 relative overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-[var(--bot-cyan)]"></div>
                    <ul className="space-y-5 relative z-10">
                      {["Pain-free at-home finger prick collection", "CLIA-certified independent lab analysis", "Personalized cognitive report & targeted protocol"].map((item, i) => (
                        <li key={i} className="flex items-start gap-4 text-[14px] font-medium text-[var(--bot-slate)]">
                          <div className="w-5 h-5 bg-white border border-[#E2E8F0] flex items-center justify-center flex-shrink-0 mt-0.5 rounded-sm">
                            <Check className="w-3 h-3 text-[var(--bot-cyan)]" strokeWidth={3} />
                          </div>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-8 items-center pt-10 border-t border-[#E2E8F0]">
                    <button className="w-full sm:w-auto h-12 px-10 text-[14px] tracking-widest font-display font-bold bg-[var(--bot-red)] hover:bg-[#CC1A22] text-white rounded-sm transition-colors relative overflow-hidden">
                      <span className="relative z-10">Order Kit - $199</span>
                    </button>
                    <div className="text-[13px] text-[#64748B] font-medium tracking-wide flex flex-col items-center sm:items-start gap-1">
                      <span>Free Shipping Both Ways</span>
                      <span className="text-[11px] text-[#94A3B8]">HSA/FSA Eligible</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Product Image */}
            <div className="lg:col-span-5 order-1 lg:order-2 relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md">
                
                <div className="relative aspect-[4/5] bg-white border border-[#E2E8F0] p-10 flex items-center justify-center overflow-hidden z-10 rounded-sm">
                  
                  {/* Faint analytical background */}
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--bot-cyan)_0%,transparent_70%)] opacity-[0.03]"></div>
                  
                  <img
                    src={kitImg}
                    alt="Brain Omega Test Kit"
                    className="w-full h-auto object-contain relative z-10 group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                  />
                  
                  {/* Precision badge */}
                  <div className="absolute bottom-6 right-6 w-16 h-16 bg-white border border-[#E2E8F0] flex items-center justify-center z-20 rounded-sm">
                    <img src={botFavicon} alt="" className="w-8 h-8 opacity-60 grayscale" />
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
