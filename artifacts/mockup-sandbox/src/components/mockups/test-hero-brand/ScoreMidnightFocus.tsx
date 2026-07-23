import './_group.css';
import { FlaskConical, Droplet, ShieldCheck, Microchip, ArrowRight, Activity } from 'lucide-react';
import botFavicon from './assets/brand-bot-favicon.svg';
import kitImg from './assets/kit-box-closed.png';

export function ScoreMidnightFocus() {
  return (
    <div className="thb-root">
      <section className="min-h-[100dvh] bg-[#050810] text-white overflow-hidden relative flex flex-col lg:flex-row">
        
        {/* Cinematic Vignette Spotlight */}
        <div className="absolute inset-0 z-0 pointer-events-none" style={{
          background: 'radial-gradient(circle at 40% 50%, transparent 10%, #050810 60%)'
        }}></div>
        <div className="absolute top-1/2 left-[40%] -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--bot-cyan)]/5 rounded-full blur-[150px] mix-blend-screen pointer-events-none" />

        {/* Left Column: Focused Gauge & Vertical Readout */}
        <div className="flex-1 relative z-10 flex items-center justify-center p-8 lg:p-20 min-h-[50vh] gap-12 lg:gap-24">
          
          {/* Central Gauge UI */}
          <div className="relative w-full max-w-[450px] aspect-square flex items-center justify-center">
            {/* The SVG Gauge */}
            <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full drop-shadow-[0_0_40px_rgba(0,174,239,0.3)]">
              <defs>
                <linearGradient id="score-gradient-3" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="var(--bot-red)" />
                  <stop offset="35%" stopColor="var(--bot-gold)" />
                  <stop offset="100%" stopColor="var(--bot-cyan)" />
                </linearGradient>
                <filter id="glow-3">
                  <feGaussianBlur stdDeviation="6" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              
              {/* Background Track */}
              <circle 
                cx="200" cy="200" r="160" 
                fill="none" 
                stroke="rgba(255,255,255,0.03)" 
                strokeWidth="12" 
                strokeDasharray="753 1005" 
                strokeDashoffset="-126" 
                transform="rotate(90 200 200)" 
                strokeLinecap="round"
              />
              
              {/* Fill Track (82) */}
              <circle 
                cx="200" cy="200" r="160" 
                fill="none" 
                stroke="url(#score-gradient-3)" 
                strokeWidth="12" 
                strokeDasharray="617 1005" 
                strokeDashoffset="-126" 
                transform="rotate(90 200 200)" 
                strokeLinecap="round"
                filter="url(#glow-3)"
                className="animate-[pulse_4s_ease-in-out_infinite]"
              />

              {/* Tick marks */}
              <g opacity="0.15">
                {[...Array(40)].map((_, i) => {
                  const angle = (i * 6.75) - 225;
                  if (angle > 45) return null;
                  return (
                    <line 
                      key={i}
                      x1="200" y1="24" x2="200" y2="36" 
                      stroke="white" strokeWidth="2"
                      transform={`rotate(${angle} 200 200)`} 
                    />
                  );
                })}
              </g>
            </svg>

            {/* Gauge Content */}
            <div className="relative z-10 flex flex-col items-center text-center mt-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/5 text-slate-400 font-bold text-xs tracking-wider mb-2">
                <Activity className="w-3 h-3 text-[var(--bot-cyan)]" />
                Example Report Score
              </div>
              <div className="font-display text-[8rem] leading-none font-bold text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                82
              </div>
              <div className="font-display text-2xl text-[var(--bot-cyan)] font-bold tracking-widest mt-2">
                Brain Omega Index
              </div>
            </div>
          </div>

          {/* Vertical Biomarker Readout */}
          <div className="hidden md:flex flex-col gap-6 border-l border-white/5 pl-8 py-4 shrink-0">
            {[
              { label: 'Omega 3 Index', val: '8.4%', color: 'var(--bot-cyan)' },
              { label: 'DHA', val: '5.2%', color: 'var(--bot-cyan)' },
              { label: 'EPA', val: '3.2%', color: 'var(--bot-cyan)' },
              { label: 'AA/EPA Ratio', val: '12.1', color: 'var(--bot-gold)' },
              { label: 'Omega 6/3 Ratio', val: '8.5', color: 'var(--bot-red)' },
              { label: 'Oleic Acid', val: 'Optimal', color: 'var(--bot-cyan)' },
            ].map((bm, i) => (
              <div key={i} className="flex flex-col">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: bm.color, boxShadow: `0 0 8px ${bm.color}` }} />
                  <span className="text-xs text-slate-500 font-bold tracking-wide">{bm.label}</span>
                </div>
                <span className="text-xl font-display font-bold text-white leading-none pl-3.5 drop-shadow-md">{bm.val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Tighter Copy & CTA */}
        <div className="w-full lg:w-[400px] xl:w-[440px] bg-[#03050A]/95 backdrop-blur-2xl border-l border-white/5 flex flex-col z-20 shrink-0 shadow-[-30px_0_50px_rgba(0,0,0,0.5)]">
          <div className="p-8 lg:p-12 flex flex-col min-h-full">
            
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center p-1.5">
                <img src={botFavicon} alt="" className="w-full h-full object-contain opacity-70" />
              </div>
              <div className="inline-flex items-center gap-2 text-slate-400 font-bold text-xs tracking-widest">
                <FlaskConical className="w-3.5 h-3.5" />
                Clinical RBC Panel
              </div>
            </div>

            {/* Title Lockup - MUST be red */}
            <h1 className="flex flex-col leading-[0.95] text-[var(--bot-red)] mb-6 drop-shadow-[0_0_20px_rgba(230,30,38,0.2)]">
              <span className="font-brand text-[3.25rem] tracking-tight">Brain</span>
              <span className="font-brand-light text-[3.25rem] tracking-tight flex items-start text-[var(--bot-red)]">
                Omega Test
                <sup className="text-xl mt-3 ml-1 opacity-80">&trade;</sup>
              </span>
            </h1>

            <p className="text-xl font-display font-bold text-white mb-6 leading-snug">
              Test, don't guess when it comes to your brain health.
            </p>

            <div className="text-sm text-slate-400 leading-relaxed space-y-4 font-medium mb-10">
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
                <div key={i} className="flex items-center gap-4 text-sm font-bold text-slate-300">
                  <div className="w-6 h-6 rounded-full bg-[var(--bot-cyan)]/10 border border-[var(--bot-cyan)]/20 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-3 h-3 text-[var(--bot-cyan)]" />
                  </div>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>

            {/* Focused Glowing CTA */}
            <div className="mt-auto relative">
              <div className="absolute -inset-6 bg-[var(--bot-red)]/10 rounded-3xl blur-2xl pointer-events-none" />
              <div className="relative bg-[#050810] border border-white/10 rounded-2xl p-6 flex flex-col gap-4 items-center text-center shadow-2xl">
                
                <div className="w-24 h-24 shrink-0 absolute -top-12 drop-shadow-[0_10px_15px_rgba(0,0,0,0.5)]">
                  <img src={kitImg} alt="Test Kit" className="w-full h-full object-contain" />
                </div>
                
                <div className="mt-10 w-full">
                  <div className="text-lg font-bold font-display text-white mb-4">
                    Order Kit <span className="text-[var(--bot-cyan)] ml-1">- $199</span>
                  </div>
                  
                  <button className="w-full bg-[var(--bot-red)] text-white font-display font-bold tracking-widest text-sm h-14 rounded-lg shadow-[0_0_30px_rgba(230,30,38,0.4)] transition-all hover:bg-[#CC1A22] hover:shadow-[0_0_40px_rgba(230,30,38,0.6)] hover:scale-[1.02] flex items-center justify-center gap-2 group">
                    Get Your Score
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                  
                  <div className="w-full flex items-center justify-between mt-5 px-1">
                    <span className="text-[10px] font-bold text-slate-500 tracking-widest">Free Shipping Both Ways</span>
                    <span className="text-[10px] font-bold text-[var(--bot-cyan)]/80 tracking-widest">HSA/FSA Eligible</span>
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
