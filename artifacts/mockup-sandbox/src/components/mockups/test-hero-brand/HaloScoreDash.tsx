import './_group.css';
import { FlaskConical, Check, Activity, ShieldCheck, Droplet, ArrowRight, Microchip } from 'lucide-react';
import botFavicon from './assets/brand-bot-favicon.svg';
import kitImg from './assets/kit-box-closed.png';

export function HaloScoreDash() {
  return (
    <div className="thb-root">
      <section className="min-h-[100dvh] bg-[#0A111F] text-white overflow-hidden relative flex flex-col lg:flex-row">
        
        {/* Left Column: Data Centerpiece */}
        <div className="flex-1 relative flex items-center justify-center p-8 lg:p-20 overflow-hidden min-h-[50vh]">
          {/* Ambient Glows */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--bot-cyan)]/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />
          <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-[var(--bot-red)]/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[var(--bot-gold)]/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none" />
          
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.2) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

          {/* Central Gauge UI */}
          <div className="relative z-10 w-full max-w-[600px] aspect-square flex items-center justify-center">
            {/* The SVG Gauge */}
            <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full drop-shadow-[0_0_30px_rgba(0,174,239,0.2)]">
              <defs>
                <linearGradient id="score-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="var(--bot-red)" />
                  <stop offset="35%" stopColor="var(--bot-gold)" />
                  <stop offset="100%" stopColor="var(--bot-cyan)" />
                </linearGradient>
                <filter id="glow">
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
                stroke="url(#score-gradient)" 
                strokeWidth="16" 
                strokeDasharray="617 1005" 
                strokeDashoffset="-126" 
                transform="rotate(90 200 200)" 
                strokeLinecap="round"
                filter="url(#glow)"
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
            <div className="relative z-10 flex flex-col items-center text-center mt-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 font-bold text-xs tracking-wider mb-4">
                <Activity className="w-3 h-3 text-[var(--bot-cyan)]" />
                Example Report Score
              </div>
              <div className="font-display text-[7rem] leading-none font-bold text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.4)]">
                82
              </div>
              <div className="font-display text-xl text-[var(--bot-cyan)] font-bold tracking-widest mt-2">
                Brain Omega Index
              </div>
              <div className="text-sm text-slate-400 mt-2 font-medium max-w-[200px]">
                Optimal cellular fluidity and low inflammation tone.
              </div>
            </div>

            {/* Orbiting Biomarker Chips */}
            {/* Top Left */}
            <div className="absolute top-[15%] left-[5%] bg-black/40 backdrop-blur-md border border-white/10 rounded-full pl-2 pr-4 py-2 flex items-center gap-3 shadow-lg transform -translate-x-4 hover:translate-x-0 transition-transform cursor-default">
              <div className="w-8 h-8 rounded-full bg-[var(--bot-cyan)]/20 border border-[var(--bot-cyan)]/40 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[var(--bot-cyan)] shadow-[0_0_10px_var(--bot-cyan)]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-slate-400 font-bold leading-tight">Omega 3 Index</span>
                <span className="text-sm font-display font-bold text-white leading-tight">8.4%</span>
              </div>
            </div>

            {/* Top Right */}
            <div className="absolute top-[12%] right-[5%] bg-black/40 backdrop-blur-md border border-white/10 rounded-full pl-2 pr-4 py-2 flex items-center gap-3 shadow-lg transform translate-x-4 hover:translate-x-0 transition-transform cursor-default">
              <div className="w-8 h-8 rounded-full bg-[var(--bot-cyan)]/20 border border-[var(--bot-cyan)]/40 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[var(--bot-cyan)] shadow-[0_0_10px_var(--bot-cyan)]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-slate-400 font-bold leading-tight">DHA</span>
                <span className="text-sm font-display font-bold text-white leading-tight">5.2%</span>
              </div>
            </div>

            {/* Middle Left */}
            <div className="absolute top-[45%] -left-[10%] bg-black/40 backdrop-blur-md border border-white/10 rounded-full pl-2 pr-4 py-2 flex items-center gap-3 shadow-lg transform -translate-x-4 hover:translate-x-0 transition-transform cursor-default">
              <div className="w-8 h-8 rounded-full bg-[var(--bot-gold)]/20 border border-[var(--bot-gold)]/40 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[var(--bot-gold)] shadow-[0_0_10px_var(--bot-gold)]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-slate-400 font-bold leading-tight">AA/EPA Ratio</span>
                <span className="text-sm font-display font-bold text-white leading-tight">12.1</span>
              </div>
            </div>

            {/* Middle Right */}
            <div className="absolute top-[48%] -right-[8%] bg-black/40 backdrop-blur-md border border-white/10 rounded-full pl-2 pr-4 py-2 flex items-center gap-3 shadow-lg transform translate-x-4 hover:translate-x-0 transition-transform cursor-default">
              <div className="w-8 h-8 rounded-full bg-[var(--bot-cyan)]/20 border border-[var(--bot-cyan)]/40 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[var(--bot-cyan)] shadow-[0_0_10px_var(--bot-cyan)]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-slate-400 font-bold leading-tight">EPA</span>
                <span className="text-sm font-display font-bold text-white leading-tight">3.2%</span>
              </div>
            </div>

            {/* Bottom Left */}
            <div className="absolute bottom-[20%] left-[0%] bg-black/40 backdrop-blur-md border border-white/10 rounded-full pl-2 pr-4 py-2 flex items-center gap-3 shadow-lg transform -translate-x-4 hover:translate-x-0 transition-transform cursor-default">
              <div className="w-8 h-8 rounded-full bg-[var(--bot-red)]/20 border border-[var(--bot-red)]/40 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[var(--bot-red)] shadow-[0_0_10px_var(--bot-red)]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-slate-400 font-bold leading-tight">Omega 6/3 Ratio</span>
                <span className="text-sm font-display font-bold text-white leading-tight">8.5</span>
              </div>
            </div>

            {/* Bottom Right */}
            <div className="absolute bottom-[18%] right-[2%] bg-black/40 backdrop-blur-md border border-white/10 rounded-full pl-2 pr-4 py-2 flex items-center gap-3 shadow-lg transform translate-x-4 hover:translate-x-0 transition-transform cursor-default">
              <div className="w-8 h-8 rounded-full bg-[var(--bot-cyan)]/20 border border-[var(--bot-cyan)]/40 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[var(--bot-cyan)] shadow-[0_0_10px_var(--bot-cyan)]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-slate-400 font-bold leading-tight">Oleic Acid</span>
                <span className="text-sm font-display font-bold text-white leading-tight">Optimal</span>
              </div>
            </div>

          </div>
        </div>

        {/* Right Column: Narrative & Action Rail */}
        <div className="w-full lg:w-[480px] xl:w-[540px] bg-[#0F172A]/80 backdrop-blur-3xl border-l border-white/5 flex flex-col z-20 shadow-[-20px_0_40px_rgba(0,0,0,0.3)] shrink-0 overflow-y-auto custom-scrollbar">
          <div className="p-8 lg:p-12 flex flex-col min-h-full justify-center">
            
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center p-2">
                  <img src={botFavicon} alt="" className="w-full h-full object-contain opacity-80" />
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bot-red)]/10 border border-[var(--bot-red)]/20 text-[var(--bot-red)] font-bold text-xs tracking-widest shadow-sm">
                  <FlaskConical className="w-3.5 h-3.5" />
                  Clinical RBC Panel
                </div>
              </div>

              {/* Title Lockup */}
              <h1 className="flex flex-col leading-[0.95] text-[var(--bot-red)] drop-shadow-[0_0_30px_rgba(230,30,38,0.2)] mb-6">
                <span className="font-brand text-[3.5rem] tracking-tight">Brain</span>
                <span className="font-brand-light text-[3.5rem] tracking-tight flex items-start text-[var(--bot-red)]">
                  Omega Test
                  <sup className="text-2xl mt-3 ml-1 opacity-80">&trade;</sup>
                </span>
              </h1>

              <p className="text-2xl font-display font-bold text-white mb-6 leading-tight drop-shadow-md">
                Test, don't guess when it comes to your brain health.
              </p>

              <div className="text-[15px] text-slate-300 leading-relaxed space-y-4 font-medium">
                <p>
                  The Brain Omega Test is a simple, accurate at-home blood test. Collect your sample at home, send it into our lab, and results are posted to your personal dashboard within 7 days.
                </p>
                <p>
                  Results provide clear, actionable assessment of key biomarkers linked to brain health, metabolic health, inflammation tone, and cellular fluidity. Our patent-pending Brain Omega Index score gives you comprehensive insight into your results.
                </p>
              </div>
            </div>

            {/* Features Checklist */}
            <div className="space-y-4 mb-10 border-t border-white/10 pt-8">
              {[
                { icon: Droplet, text: "Pain-free at-home finger prick collection" },
                { icon: ShieldCheck, text: "CLIA-certified independent lab analysis" },
                { icon: Microchip, text: "Personalized cognitive report & protocol" }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 text-sm font-bold text-slate-200">
                  <div className="w-8 h-8 rounded-full bg-[var(--bot-cyan)]/10 border border-[var(--bot-cyan)]/20 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-4 h-4 text-[var(--bot-cyan)]" />
                  </div>
                  <span className="pt-1.5">{item.text}</span>
                </div>
              ))}
            </div>

            {/* The Product Card & CTA */}
            <div className="mt-auto bg-black/40 border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row gap-5 items-center relative overflow-hidden group">
              {/* Card subtle glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-[var(--bot-red)]/5 to-[var(--bot-cyan)]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              <div className="w-24 h-24 sm:w-28 sm:h-28 bg-white/5 rounded-xl p-3 flex items-center justify-center shrink-0 border border-white/5 relative z-10">
                <img src={kitImg} alt="Test Kit" className="w-full h-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)] group-hover:scale-110 transition-transform duration-500 ease-out" />
              </div>
              
              <div className="flex-1 flex flex-col items-center sm:items-start text-center sm:text-left relative z-10">
                <div className="text-xl font-bold font-display text-white mb-3 flex items-center gap-2">
                  Order Kit <span className="text-[var(--bot-cyan)]">- $199</span>
                </div>
                
                <button className="w-full bg-[var(--bot-red)] text-white font-display font-bold tracking-widest text-sm h-12 rounded shadow-[0_0_20px_rgba(230,30,38,0.3)] transition-all hover:bg-[#CC1A22] hover:shadow-[0_8px_30px_rgba(230,30,38,0.5)] flex items-center justify-center gap-2 group/btn">
                  Get Your Score
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
                
                <div className="w-full flex items-center justify-between mt-3 px-1">
                  <span className="text-[10px] font-bold text-slate-400 tracking-widest">Free Shipping Both Ways</span>
                  <span className="text-[10px] font-bold text-[var(--bot-cyan)] tracking-widest">HSA/FSA Eligible</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.02);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </div>
  );
}
