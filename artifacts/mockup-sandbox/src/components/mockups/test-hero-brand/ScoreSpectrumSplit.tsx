import './_group.css';
import { FlaskConical, Droplet, ShieldCheck, Microchip, ArrowRight, Activity } from 'lucide-react';
import botFavicon from './assets/brand-bot-favicon.svg';
import kitImg from './assets/kit-box-closed.png';

export function ScoreSpectrumSplit() {
  return (
    <div className="thb-root">
      <section className="min-h-[100dvh] flex flex-col lg:flex-row relative overflow-hidden bg-white">
        
        {/* Left Column: Everyday Clarity */}
        <div className="w-full lg:w-1/2 relative flex flex-col justify-center px-8 py-16 lg:px-16 xl:px-24 z-10">
          
          <div className="max-w-xl mx-auto lg:mx-0 w-full">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center p-2 shadow-sm">
                <img src={botFavicon} alt="" className="w-full h-full object-contain" />
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-slate-600 font-bold text-xs shadow-sm">
                <FlaskConical className="w-3.5 h-3.5 text-[var(--bot-red)]" />
                Clinical RBC Panel
              </div>
            </div>

            {/* Title Lockup */}
            <h1 className="flex flex-col leading-[0.95] mb-6">
              <span className="font-brand text-[4rem] lg:text-[5rem] tracking-tight text-[var(--bot-red)]">Brain</span>
              <span className="font-brand-light text-[3.5rem] lg:text-[4.5rem] tracking-tight flex items-start text-[var(--bot-red)]">
                Omega Test
                <sup className="text-2xl mt-4 ml-1">&trade;</sup>
              </span>
            </h1>

            <p className="text-2xl lg:text-3xl font-display font-bold text-[var(--bot-navy)] mb-6 leading-tight">
              Test, don't guess when it comes to your brain health.
            </p>

            <div className="text-[17px] text-slate-600 leading-relaxed space-y-5 font-medium mb-10">
              <p>
                The Brain Omega Test is a simple, accurate at-home blood test. Collect your sample at home, send it into our lab, and results are posted to your personal dashboard within 7 days.
              </p>
              <p>
                Results provide clear, actionable assessment of key biomarkers linked to brain health, metabolic health, inflammation tone, and cellular fluidity. Our patent-pending Brain Omega Index score gives you comprehensive insight into your results.
              </p>
            </div>

            {/* Features Checklist */}
            <div className="space-y-4 mb-12">
              {[
                { icon: Droplet, text: "Pain-free at-home finger prick collection" },
                { icon: ShieldCheck, text: "CLIA-certified independent lab analysis" },
                { icon: Microchip, text: "Personalized cognitive report & protocol" }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 text-[15px] font-bold text-[var(--bot-navy)]">
                  <div className="w-7 h-7 rounded-full bg-[var(--bot-bg)] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <item.icon className="w-4 h-4 text-[var(--bot-cyan)]" />
                  </div>
                  <span className="pt-1">{item.text}</span>
                </div>
              ))}
            </div>

            {/* CTA Card */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row gap-6 items-center shadow-sm">
              <div className="w-24 h-24 sm:w-28 sm:h-28 bg-white rounded-xl p-3 flex items-center justify-center shrink-0 border border-slate-100 shadow-sm relative z-10 group">
                <img src={kitImg} alt="Test Kit" className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 ease-out" />
              </div>
              
              <div className="flex-1 flex flex-col items-center sm:items-start text-center sm:text-left">
                <div className="text-xl font-bold font-display text-[var(--bot-navy)] mb-3 flex items-center gap-2">
                  Order Kit <span className="text-[var(--bot-cyan)]">- $199</span>
                </div>
                
                <button className="w-full bg-[var(--bot-red)] text-white font-display font-bold text-[15px] h-12 rounded shadow-[0_4px_14px_rgba(230,30,38,0.25)] transition-all hover:bg-[#CC1A22] hover:shadow-[0_6px_20px_rgba(230,30,38,0.4)] flex items-center justify-center gap-2 group/btn">
                  Get Your Score
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
                
                <div className="w-full flex items-center justify-between mt-3 px-1">
                  <span className="text-[11px] font-bold text-slate-500">Free Shipping Both Ways</span>
                  <span className="text-[11px] font-bold text-[var(--bot-cyan)]">HSA/FSA Eligible</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* The Crisp Spectrum Gradient Seam */}
        <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-1.5 z-20 bg-gradient-to-b from-[var(--bot-red)] via-[var(--bot-gold)] to-[var(--bot-cyan)] shadow-[0_0_20px_rgba(0,0,0,0.3)]"></div>

        {/* Right Column: Science Engine */}
        <div className="w-full lg:w-1/2 bg-[var(--bot-navy)] text-white relative flex items-center justify-center p-8 lg:p-12 xl:p-20 overflow-hidden min-h-[60vh] lg:min-h-screen z-10 shadow-[-20px_0_40px_rgba(0,0,0,0.1)]">
          
          {/* Ambient Glows */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--bot-cyan)]/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none" />
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[var(--bot-red)]/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[var(--bot-gold)]/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none" />
          
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.2) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

          {/* Central Gauge UI */}
          <div className="relative z-10 w-full max-w-[550px] aspect-square flex items-center justify-center">
            {/* The SVG Gauge */}
            <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full drop-shadow-[0_0_30px_rgba(0,174,239,0.2)]">
              <defs>
                <linearGradient id="ss-score-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="var(--bot-red)" />
                  <stop offset="35%" stopColor="var(--bot-gold)" />
                  <stop offset="100%" stopColor="var(--bot-cyan)" />
                </linearGradient>
                <filter id="ss-glow">
                  <feGaussianBlur stdDeviation="8" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              
              {/* Background Track (3/4 Circle) */}
              <circle 
                cx="200" cy="200" r="160" 
                fill="none" 
                stroke="rgba(255,255,255,0.05)" 
                strokeWidth="16" 
                strokeDasharray="753 1005" 
                strokeDashoffset="-126" 
                transform="rotate(90 200 200)" 
                strokeLinecap="round"
              />
              
              {/* Fill Track (representing score 82) */}
              <circle 
                cx="200" cy="200" r="160" 
                fill="none" 
                stroke="url(#ss-score-gradient)" 
                strokeWidth="16" 
                strokeDasharray="617 1005" 
                strokeDashoffset="-126" 
                transform="rotate(90 200 200)" 
                strokeLinecap="round"
                filter="url(#ss-glow)"
                className="animate-[pulse_4s_ease-in-out_infinite]"
              />

              {/* Tick marks */}
              <g opacity="0.3">
                {[...Array(40)].map((_, i) => {
                  const angle = (i * 6.75) - 225; // 270 degrees total span
                  if (angle > 45) return null;
                  return (
                    <line 
                      key={i}
                      x1="200" y1="20" x2="200" y2="30" 
                      stroke="white" strokeWidth="2"
                      transform={`rotate(${angle} 200 200)`} 
                    />
                  );
                })}
              </g>
            </svg>

            {/* Gauge Content */}
            <div className="relative z-10 flex flex-col items-center text-center mt-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 font-bold text-[11px] mb-3">
                <Activity className="w-3 h-3 text-[var(--bot-cyan)]" />
                Example Report Score
              </div>
              <div className="font-display text-[7rem] leading-none font-bold text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.4)]">
                82
              </div>
              <div className="font-display text-xl text-[var(--bot-cyan)] font-bold mt-2">
                Brain Omega Index
              </div>
              <div className="text-[13px] text-slate-400 mt-2 font-medium max-w-[200px]">
                Optimal cellular fluidity and low inflammation tone.
              </div>
            </div>

            {/* Orbiting Biomarker Chips */}
            {/* Top Left */}
            <div className="absolute top-[12%] left-[2%] bg-slate-900/60 backdrop-blur-md border border-white/10 rounded-full pl-2 pr-4 py-2 flex items-center gap-3 shadow-lg transform -translate-x-2 hover:translate-x-0 transition-transform cursor-default">
              <div className="w-8 h-8 rounded-full bg-[var(--bot-cyan)]/20 border border-[var(--bot-cyan)]/40 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[var(--bot-cyan)] shadow-[0_0_8px_var(--bot-cyan)]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-slate-400 font-bold leading-tight">Omega 3 Index</span>
                <span className="text-[13px] font-display font-bold text-white leading-tight">8.4%</span>
              </div>
            </div>

            {/* Top Right */}
            <div className="absolute top-[10%] right-[2%] bg-slate-900/60 backdrop-blur-md border border-white/10 rounded-full pl-2 pr-4 py-2 flex items-center gap-3 shadow-lg transform translate-x-2 hover:translate-x-0 transition-transform cursor-default">
              <div className="w-8 h-8 rounded-full bg-[var(--bot-cyan)]/20 border border-[var(--bot-cyan)]/40 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[var(--bot-cyan)] shadow-[0_0_8px_var(--bot-cyan)]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-slate-400 font-bold leading-tight">DHA</span>
                <span className="text-[13px] font-display font-bold text-white leading-tight">5.2%</span>
              </div>
            </div>

            {/* Middle Left */}
            <div className="absolute top-[45%] -left-[8%] bg-slate-900/60 backdrop-blur-md border border-white/10 rounded-full pl-2 pr-4 py-2 flex items-center gap-3 shadow-lg transform -translate-x-2 hover:translate-x-0 transition-transform cursor-default">
              <div className="w-8 h-8 rounded-full bg-[var(--bot-gold)]/20 border border-[var(--bot-gold)]/40 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[var(--bot-gold)] shadow-[0_0_8px_var(--bot-gold)]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-slate-400 font-bold leading-tight">AA/EPA Ratio</span>
                <span className="text-[13px] font-display font-bold text-white leading-tight">12.1</span>
              </div>
            </div>

            {/* Middle Right */}
            <div className="absolute top-[48%] -right-[6%] bg-slate-900/60 backdrop-blur-md border border-white/10 rounded-full pl-2 pr-4 py-2 flex items-center gap-3 shadow-lg transform translate-x-2 hover:translate-x-0 transition-transform cursor-default">
              <div className="w-8 h-8 rounded-full bg-[var(--bot-cyan)]/20 border border-[var(--bot-cyan)]/40 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[var(--bot-cyan)] shadow-[0_0_8px_var(--bot-cyan)]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-slate-400 font-bold leading-tight">EPA</span>
                <span className="text-[13px] font-display font-bold text-white leading-tight">3.2%</span>
              </div>
            </div>

            {/* Bottom Left */}
            <div className="absolute bottom-[20%] left-[0%] bg-slate-900/60 backdrop-blur-md border border-white/10 rounded-full pl-2 pr-4 py-2 flex items-center gap-3 shadow-lg transform -translate-x-2 hover:translate-x-0 transition-transform cursor-default">
              <div className="w-8 h-8 rounded-full bg-[var(--bot-red)]/20 border border-[var(--bot-red)]/40 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[var(--bot-red)] shadow-[0_0_8px_var(--bot-red)]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-slate-400 font-bold leading-tight">Omega 6/3 Ratio</span>
                <span className="text-[13px] font-display font-bold text-white leading-tight">8.5</span>
              </div>
            </div>

            {/* Bottom Right */}
            <div className="absolute bottom-[18%] right-[2%] bg-slate-900/60 backdrop-blur-md border border-white/10 rounded-full pl-2 pr-4 py-2 flex items-center gap-3 shadow-lg transform translate-x-2 hover:translate-x-0 transition-transform cursor-default">
              <div className="w-8 h-8 rounded-full bg-[var(--bot-cyan)]/20 border border-[var(--bot-cyan)]/40 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[var(--bot-cyan)] shadow-[0_0_8px_var(--bot-cyan)]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-slate-400 font-bold leading-tight">Oleic Acid</span>
                <span className="text-[13px] font-display font-bold text-white leading-tight">Optimal</span>
              </div>
            </div>

          </div>
        </div>

      </section>
    </div>
  );
}
