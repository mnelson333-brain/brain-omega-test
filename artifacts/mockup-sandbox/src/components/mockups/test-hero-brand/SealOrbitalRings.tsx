import './_group.css';
import { Activity, Check, Sparkles } from 'lucide-react';
import botFavicon from './assets/brand-bot-favicon.svg';
import kitImg from './assets/kit-box-closed.png';

export function SealOrbitalRings() {
  return (
    <div className="thb-root">
      <section className="pt-16 pb-24 overflow-hidden relative bg-white min-h-[900px]">
        {/* Subtle grid/graph texture */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{ 
            backgroundImage: 'linear-gradient(var(--bot-navy) 1px, transparent 1px), linear-gradient(90deg, var(--bot-navy) 1px, transparent 1px)', 
            backgroundSize: '40px 40px' 
          }} 
        />

        <div className="container px-4 md:px-8 mx-auto max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: The Certificate */}
            <div className="lg:col-span-7 order-2 lg:order-1 flex flex-col justify-center">
              
              {/* Brand Lockup Emblem with Orbital Rings */}
              <div className="mb-10 relative z-20 flex flex-col items-start pl-4 md:pl-8">
                
                {/* Orbital Graphic Container */}
                <div className="absolute -left-20 -top-24 md:-left-32 md:-top-32 w-80 h-80 md:w-96 md:h-96 pointer-events-none opacity-40">
                  <svg viewBox="0 0 400 400" className="w-full h-full animate-[spin_60s_linear_infinite]">
                    <ellipse cx="200" cy="200" rx="160" ry="60" fill="none" stroke="var(--bot-cyan)" strokeWidth="1" transform="rotate(30 200 200)" />
                    <circle cx="65" cy="120" r="4" fill="var(--bot-cyan)" />
                    <circle cx="335" cy="280" r="3" fill="var(--bot-cyan)" />
                  </svg>
                  <svg viewBox="0 0 400 400" className="w-full h-full absolute inset-0 animate-[spin_45s_linear_infinite_reverse]">
                    <ellipse cx="200" cy="200" rx="140" ry="70" fill="none" stroke="var(--bot-gold)" strokeWidth="1" transform="rotate(-45 200 200)" />
                    <circle cx="100" cy="290" r="5" fill="var(--bot-gold)" />
                  </svg>
                  <svg viewBox="0 0 400 400" className="w-full h-full absolute inset-0 animate-[spin_75s_linear_infinite]">
                    <ellipse cx="200" cy="200" rx="180" ry="80" fill="none" stroke="var(--bot-red)" strokeWidth="0.5" strokeDasharray="4 4" transform="rotate(15 200 200)" />
                    <circle cx="370" cy="245" r="4" fill="var(--bot-red)" />
                  </svg>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 relative z-10">
                  {/* Central Node / Droplet */}
                  <div className="w-20 h-20 md:w-24 md:h-24 bg-white rounded-full shadow-[0_0_30px_rgba(0,174,239,0.15)] border-2 border-[var(--bot-cyan)] flex items-center justify-center p-3 md:p-4 relative z-10">
                    <div className="absolute inset-[2px] rounded-full border border-[var(--bot-border)]"></div>
                    <img src={botFavicon} alt="" className="w-full h-full object-contain relative z-10" />
                    {/* Inner glowing pulse */}
                    <div className="absolute inset-0 rounded-full bg-[var(--bot-cyan)]/5 animate-pulse"></div>
                  </div>
                  
                  <h1 className="flex flex-col leading-[0.95] text-[var(--bot-red)]">
                    <span className="font-brand text-[3.5rem] md:text-[4.5rem] tracking-tight">Brain</span>
                    <span className="font-brand-light text-[3.5rem] md:text-[4.5rem] tracking-tight flex items-start">
                      Omega Test
                      <sup className="text-2xl md:text-3xl mt-2 ml-1 opacity-80">&trade;</sup>
                    </span>
                  </h1>
                </div>
              </div>

              {/* Certificate Body */}
              <div className="relative bg-white/80 backdrop-blur-sm rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#E2E8F0] p-8 md:p-10 z-10">
                {/* Techy Accent Corners */}
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[var(--bot-cyan)] rounded-tl-lg"></div>
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[var(--bot-gold)] rounded-tr-lg"></div>
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[var(--bot-red)] rounded-bl-lg"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-8">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-[var(--bot-bg)] border border-[var(--bot-border)] text-[var(--bot-navy)] font-bold text-[11px] tracking-[0.2em] shadow-sm">
                      <Activity className="w-4 h-4 text-[var(--bot-cyan)]" />
                      Clinical RBC Panel
                    </div>
                  </div>

                  <p className="text-2xl md:text-3xl font-display font-bold text-[var(--bot-navy)] mb-6 leading-tight">
                    Test, don't guess when it comes to your brain health.
                  </p>

                  <div className="relative p-6 mb-10 border border-[#E2E8F0] bg-white rounded-lg shadow-sm">
                    <div className="absolute -left-[1px] top-4 bottom-4 w-[3px] bg-gradient-to-b from-[var(--bot-red)] via-[var(--bot-gold)] to-[var(--bot-cyan)] rounded-r-md"></div>
                    <p className="text-lg text-[var(--bot-slate)] leading-relaxed font-medium">
                      The Brain Omega Test is a simple, accurate at-home blood test. Collect your sample at home, send it into our lab, and results are posted to your personal dashboard within 7 days after the lab receives your sample. Results provide clear, actionable assessment of key biomarkers linked to brain health, metabolic health, inflammation tone, and cellular fluidity. Our patent-pending Brain Omega Index score gives you comprehensive insight into your overall Brain Omega Test results. Repeat testing tracks your progress over time, and adding family members to your dashboard extends that insight to the people who matter most &mdash; starting with their brain health.
                    </p>
                  </div>

                  <div className="mb-10">
                    <ul className="space-y-4">
                      {["Pain-free at-home finger prick collection", "CLIA-certified independent lab analysis", "Personalized cognitive report & targeted protocol"].map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm font-bold text-[var(--bot-navy)]">
                          <div className="w-5 h-5 rounded-full bg-[var(--bot-bg)] border border-[var(--bot-cyan)]/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="w-3 h-3 text-[var(--bot-cyan)]" strokeWidth={3} />
                          </div>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-6 items-center pt-6 border-t border-[var(--bot-border)]">
                    <button className="w-full sm:w-auto h-14 px-10 text-[15px] tracking-widest font-display font-bold bg-[var(--bot-red)] hover:bg-[#CC1A22] text-white rounded shadow-md transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2 group">
                      Order Kit - $199
                      <Sparkles className="w-4 h-4 opacity-70 group-hover:opacity-100 transition-opacity" />
                    </button>
                    <div className="text-xs text-[var(--bot-slate)] font-bold tracking-widest flex flex-col items-center sm:items-start gap-1.5">
                      <span>Free Shipping Both Ways</span>
                      <span className="text-[10px] text-[var(--bot-cyan)] opacity-90">HSA/FSA Eligible</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Product Image */}
            <div className="lg:col-span-5 order-1 lg:order-2 relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md mt-12 lg:mt-0">
                {/* Orbital Graphic Container Right */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] md:w-[500px] md:h-[500px] pointer-events-none opacity-20">
                  <svg viewBox="0 0 500 500" className="w-full h-full animate-[spin_90s_linear_infinite_reverse]">
                    <circle cx="250" cy="250" r="200" fill="none" stroke="var(--bot-navy)" strokeWidth="0.5" strokeDasharray="2 6" />
                    <circle cx="50" cy="250" r="3" fill="var(--bot-navy)" />
                    <circle cx="450" cy="250" r="3" fill="var(--bot-navy)" />
                  </svg>
                  <svg viewBox="0 0 500 500" className="w-full h-full absolute inset-0 animate-[spin_60s_linear_infinite]">
                    <circle cx="250" cy="250" r="160" fill="none" stroke="var(--bot-cyan)" strokeWidth="1" />
                    <circle cx="250" cy="90" r="4" fill="var(--bot-cyan)" />
                    <circle cx="135" cy="365" r="4" fill="var(--bot-cyan)" />
                  </svg>
                </div>

                <div className="relative aspect-[4/5] bg-white rounded-xl shadow-lg border border-[var(--bot-border)] flex items-center justify-center p-8 z-10 group overflow-hidden">
                  {/* Inner subtle glow */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-tr from-[var(--bot-gold)]/10 via-[var(--bot-cyan)]/5 to-transparent blur-[40px] rounded-full"></div>
                  
                  <img
                    src={kitImg}
                    alt="Brain Omega Test Kit"
                    className="w-full h-auto object-contain drop-shadow-2xl relative z-10 group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  
                  {/* Hover scanline effect */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-[var(--bot-cyan)]/30 blur-[2px] -translate-y-full group-hover:animate-[scan_2s_ease-in-out_infinite]"></div>
                </div>
              </div>
            </div>

          </div>
        </div>
        <style>{`
          @keyframes scan {
            0% { transform: translateY(-100%); }
            100% { transform: translateY(500px); }
          }
        `}</style>
      </section>
    </div>
  );
}
