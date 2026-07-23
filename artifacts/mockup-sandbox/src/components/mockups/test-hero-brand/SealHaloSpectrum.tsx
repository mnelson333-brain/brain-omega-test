import './_group.css';
import { FlaskConical, Check, ShieldCheck, Activity, HeartPulse } from 'lucide-react';
import botFavicon from './assets/brand-bot-favicon.svg';
import kitImg from './assets/kit-box-closed.png';

export function SealHaloSpectrum() {
  return (
    <div className="thb-root">
      <section className="pt-16 pb-24 min-h-[100dvh] overflow-hidden relative bg-[#0A111F] text-white flex items-center">
        {/* Ambient Luminous Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 -left-1/4 w-[1000px] h-[1000px] bg-[var(--bot-red)]/10 rounded-full blur-[120px] mix-blend-screen" />
          <div className="absolute top-1/2 left-1/4 w-[800px] h-[800px] bg-[var(--bot-gold)]/10 rounded-full blur-[120px] mix-blend-screen" />
          <div className="absolute bottom-1/4 right-0 w-[1200px] h-[1200px] bg-[var(--bot-cyan)]/10 rounded-full blur-[150px] mix-blend-screen" />
          
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.15) 1px, transparent 1px)', backgroundSize: '22px 22px' }} />
        </div>

        <div className="container px-4 md:px-8 mx-auto max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-center">

            {/* Left Column: The Content & Radiant Centerpiece */}
            <div className="lg:col-span-7 flex flex-col justify-center relative">
              
              {/* Radiant Centerpiece Lockup */}
              <div className="relative mb-12 flex flex-col items-start z-20">
                
                {/* The Halo Background */}
                <div className="absolute -inset-20 z-[-1] pointer-events-none flex items-center justify-start opacity-70">
                  <div className="relative w-96 h-96 -ml-16">
                    {/* Glowing orbs */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-[var(--bot-red)] via-[var(--bot-gold)] to-[var(--bot-cyan)] rounded-full blur-[40px] opacity-40 animate-pulse" />
                    <div className="absolute inset-10 bg-gradient-to-bl from-[var(--bot-red)] via-[var(--bot-gold)] to-[var(--bot-cyan)] rounded-full blur-[20px] opacity-60" />
                    
                    {/* Precision Rings */}
                    <svg className="absolute inset-[-20%] w-[140%] h-[140%] origin-center animate-[spin_60s_linear_infinite]" viewBox="0 0 400 400" fill="none">
                      <circle cx="200" cy="200" r="180" stroke="url(#halo-grad)" strokeWidth="1" strokeDasharray="4 8" opacity="0.6" />
                      <circle cx="200" cy="200" r="160" stroke="url(#halo-grad)" strokeWidth="0.5" opacity="0.3" />
                      <circle cx="200" cy="200" r="140" stroke="url(#halo-grad)" strokeWidth="2" strokeDasharray="1 12" opacity="0.8" />
                      <defs>
                        <linearGradient id="halo-grad" x1="0" y1="0" x2="400" y2="400" gradientUnits="userSpaceOnUse">
                          <stop stopColor="var(--bot-red)" />
                          <stop offset="0.5" stopColor="var(--bot-gold)" />
                          <stop offset="1" stopColor="var(--bot-cyan)" />
                        </linearGradient>
                      </defs>
                    </svg>

                    <svg className="absolute inset-0 w-full h-full origin-center animate-[spin_40s_linear_infinite_reverse]" viewBox="0 0 400 400" fill="none">
                      <circle cx="200" cy="200" r="120" stroke="var(--bot-cyan)" strokeWidth="1" strokeDasharray="2 4" opacity="0.5" />
                      <circle cx="200" cy="200" r="100" stroke="var(--bot-gold)" strokeWidth="0.5" strokeDasharray="10 20" opacity="0.7" />
                    </svg>
                  </div>
                </div>

                <div className="flex items-center gap-6 relative">
                  <div className="w-24 h-24 bg-white/10 backdrop-blur-xl rounded-full shadow-[0_0_40px_rgba(230,30,38,0.3)] border border-white/20 flex items-center justify-center p-4 relative z-10 isolate">
                    <div className="absolute inset-0 rounded-full border border-white/40 shadow-[inset_0_0_20px_rgba(255,255,255,0.2)]"></div>
                    <img src={botFavicon} alt="" className="w-full h-full object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.8)] relative z-10" />
                  </div>
                  <h1 className="flex flex-col leading-[0.95] text-[var(--bot-red)] drop-shadow-[0_0_30px_rgba(230,30,38,0.4)]">
                    <span className="font-brand text-[4rem] md:text-[5.5rem] tracking-tight">Brain</span>
                    <span className="font-brand-light text-[4rem] md:text-[5.5rem] tracking-tight flex items-start text-[var(--bot-red)] brightness-125">
                      Omega Test
                      <sup className="text-3xl md:text-4xl mt-3 ml-1 opacity-80">&trade;</sup>
                    </span>
                  </h1>
                </div>
              </div>

              {/* Glassmorphic Panel */}
              <div className="relative bg-white/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-8 md:p-10 z-10 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.4)]">
                {/* Embedded Spectrum Edge */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--bot-red)] via-[var(--bot-gold)] to-[var(--bot-cyan)] opacity-80"></div>
                <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-8">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-white font-bold text-[11px] tracking-[0.2em] shadow-sm backdrop-blur-md">
                      <FlaskConical className="w-4 h-4 text-[var(--bot-cyan)]" />
                      Clinical RBC Panel
                    </div>
                  </div>

                  <p className="text-3xl md:text-4xl font-display font-bold text-white mb-6 leading-tight drop-shadow-md">
                    Test, don't guess when it comes to your brain health.
                  </p>

                  <p className="text-lg text-slate-300 mb-10 leading-relaxed font-medium">
                    The Brain Omega Test is a simple, accurate at-home blood test. Collect your sample at home, send it into our lab, and results are posted to your personal dashboard within 7 days after the lab receives your sample. Results provide clear, actionable assessment of key biomarkers linked to brain health, metabolic health, inflammation tone, and cellular fluidity. Our patent-pending Brain Omega Index score gives you comprehensive insight into your overall Brain Omega Test results. Repeat testing tracks your progress over time, and adding family members to your dashboard extends that insight to the people who matter most &mdash; starting with their brain health.
                  </p>

                  <div className="bg-black/20 border border-white/5 rounded-xl p-6 mb-10 relative overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[var(--bot-cyan)] to-[var(--bot-gold)] opacity-80"></div>
                    <ul className="space-y-4">
                      {["Pain-free at-home finger prick collection", "CLIA-certified independent lab analysis", "Personalized cognitive report & targeted protocol"].map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm font-bold text-slate-200">
                          <div className="w-5 h-5 rounded-full bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="w-3 h-3 text-[var(--bot-cyan)]" strokeWidth={3} />
                          </div>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-6 items-center pt-8 border-t border-white/10">
                    <button className="relative w-full sm:w-auto h-14 px-10 text-[15px] tracking-widest font-display font-bold bg-[var(--bot-red)] text-white rounded shadow-[0_0_20px_rgba(230,30,38,0.4)] transition-all hover:bg-[#CC1A22] hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(230,30,38,0.6)] group overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                      Order Kit - $199
                    </button>
                    <div className="text-xs text-slate-400 font-bold tracking-widest flex flex-col items-center sm:items-start gap-1.5">
                      <span className="text-white drop-shadow-sm">Free Shipping Both Ways</span>
                      <span className="text-[10px] text-[var(--bot-cyan)] opacity-90">HSA/FSA Eligible</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Product Image & Ambient Glow */}
            <div className="lg:col-span-5 relative flex justify-center lg:justify-end z-10">
              <div className="relative w-full max-w-lg">
                
                {/* 3D Platform / Base */}
                <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-3/4 h-20 bg-[var(--bot-cyan)]/20 blur-[30px] rounded-full pointer-events-none"></div>

                <div className="relative aspect-[4/5] rounded-3xl bg-gradient-to-b from-white/5 to-white/0 border border-white/10 p-8 flex items-center justify-center shadow-2xl backdrop-blur-sm group hover:border-white/20 transition-all duration-700">
                  {/* Internal Glows */}
                  <div className="absolute top-1/4 right-1/4 w-32 h-32 bg-[var(--bot-gold)]/20 blur-[40px] rounded-full group-hover:scale-150 transition-transform duration-1000 ease-out"></div>
                  <div className="absolute bottom-1/4 left-1/4 w-40 h-40 bg-[var(--bot-cyan)]/20 blur-[50px] rounded-full group-hover:scale-150 transition-transform duration-1000 ease-out"></div>
                  
                  <img
                    src={kitImg}
                    alt="Brain Omega Test Kit"
                    className="w-full h-auto object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative z-10 group-hover:scale-105 group-hover:-translate-y-4 transition-transform duration-700 ease-out"
                  />
                  
                  {/* Luminous badge floating */}
                  <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-white/10 backdrop-blur-xl rounded-full shadow-[0_0_30px_rgba(0,174,239,0.3)] border border-[var(--bot-cyan)]/30 flex items-center justify-center z-20 group-hover:rotate-12 transition-transform duration-700">
                    <div className="absolute inset-2 border border-white/20 rounded-full border-dashed animate-[spin_20s_linear_infinite]"></div>
                    <img src={botFavicon} alt="" className="w-10 h-10 opacity-90 drop-shadow-lg" />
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
