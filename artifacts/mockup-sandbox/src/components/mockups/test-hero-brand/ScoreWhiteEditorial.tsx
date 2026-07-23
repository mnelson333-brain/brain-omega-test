import './_group.css';
import { FlaskConical, Check, Activity, ShieldCheck, Droplet, ArrowRight, Microchip } from 'lucide-react';
import botFavicon from './assets/brand-bot-favicon.svg';
import kitImg from './assets/kit-box-closed.png';

export function ScoreWhiteEditorial() {
  return (
    <div className="thb-root">
      <section className="min-h-[100dvh] bg-[#F8FAFC] text-[var(--bot-navy)] overflow-hidden relative flex flex-col lg:flex-row">
        
        {/* Left Column: Data Centerpiece */}
        <div className="flex-1 relative flex items-center justify-center p-8 lg:p-20 overflow-hidden min-h-[50vh]">
          {/* Ambient Glows */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--bot-cyan)]/5 rounded-full blur-[120px] mix-blend-multiply pointer-events-none" />
          <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-[var(--bot-red)]/5 rounded-full blur-[100px] mix-blend-multiply pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[var(--bot-gold)]/5 rounded-full blur-[100px] mix-blend-multiply pointer-events-none" />

          {/* Central Gauge UI in a softly elevated card */}
          <div className="relative z-10 w-full max-w-[650px] aspect-square bg-white rounded-[3rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-slate-100 flex items-center justify-center p-12">
            
            {/* The SVG Gauge */}
            <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full p-8 drop-shadow-[0_10px_20px_rgba(0,174,239,0.1)]">
              <defs>
                <linearGradient id="score-gradient-we" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="var(--bot-red)" />
                  <stop offset="35%" stopColor="var(--bot-gold)" />
                  <stop offset="100%" stopColor="var(--bot-cyan)" />
                </linearGradient>
                <filter id="glow-we">
                  <feGaussianBlur stdDeviation="6" result="coloredBlur"/>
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
                stroke="#F1F5F9" 
                strokeWidth="20" 
                strokeDasharray="753 1005" 
                strokeDashoffset="-126" 
                transform="rotate(90 200 200)" 
                strokeLinecap="round"
              />
              
              {/* Fill Track (representing score 82) */}
              <circle 
                cx="200" cy="200" r="160" 
                fill="none" 
                stroke="url(#score-gradient-we)" 
                strokeWidth="20" 
                strokeDasharray="617 1005" 
                strokeDashoffset="-126" 
                transform="rotate(90 200 200)" 
                strokeLinecap="round"
                filter="url(#glow-we)"
              />

              {/* Tick marks */}
              <g opacity="0.2">
                {[...Array(40)].map((_, i) => {
                  const angle = (i * 6.75) - 225; // 270 degrees total span
                  if (angle > 45) return null;
                  return (
                    <line 
                      key={i}
                      x1="200" y1="30" x2="200" y2="36" 
                      stroke="var(--bot-navy)" strokeWidth="2.5" strokeLinecap="round"
                      transform={`rotate(${angle} 200 200)`} 
                    />
                  );
                })}
              </g>
            </svg>

            {/* Gauge Content */}
            <div className="relative z-10 flex flex-col items-center text-center mt-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-50 border border-slate-100 text-[var(--bot-navy)] font-bold text-sm mb-6 shadow-sm">
                <Activity className="w-4 h-4 text-[var(--bot-cyan)]" />
                Example Report Score
              </div>
              <div className="font-display text-[7.5rem] leading-none font-bold text-[var(--bot-navy)] tracking-tight">
                82
              </div>
              <div className="font-display text-[22px] text-[var(--bot-cyan)] font-bold mt-2">
                Brain Omega Index
              </div>
              <div className="text-[15px] text-slate-500 mt-3 font-medium max-w-[220px] leading-relaxed">
                Optimal cellular fluidity and low inflammation tone.
              </div>
            </div>

            {/* Orbiting Biomarker Chips */}
            {/* Top Left */}
            <div className="absolute top-[12%] -left-[4%] bg-white border border-slate-100 rounded-full pl-2.5 pr-5 py-2 flex items-center gap-3 shadow-[0_8px_16px_-4px_rgba(0,0,0,0.05)] cursor-default">
              <div className="w-9 h-9 rounded-full bg-[var(--bot-cyan)]/10 border border-[var(--bot-cyan)]/20 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-[var(--bot-cyan)]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-slate-500 font-medium leading-tight">Omega 3 Index</span>
                <span className="text-[15px] font-display font-bold text-[var(--bot-navy)] leading-tight">8.4%</span>
              </div>
            </div>

            {/* Top Right */}
            <div className="absolute top-[10%] -right-[2%] bg-white border border-slate-100 rounded-full pl-2.5 pr-5 py-2 flex items-center gap-3 shadow-[0_8px_16px_-4px_rgba(0,0,0,0.05)] cursor-default">
              <div className="w-9 h-9 rounded-full bg-[var(--bot-cyan)]/10 border border-[var(--bot-cyan)]/20 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-[var(--bot-cyan)]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-slate-500 font-medium leading-tight">DHA</span>
                <span className="text-[15px] font-display font-bold text-[var(--bot-navy)] leading-tight">5.2%</span>
              </div>
            </div>

            {/* Middle Left */}
            <div className="absolute top-[48%] -left-[12%] bg-white border border-slate-100 rounded-full pl-2.5 pr-5 py-2 flex items-center gap-3 shadow-[0_8px_16px_-4px_rgba(0,0,0,0.05)] cursor-default">
              <div className="w-9 h-9 rounded-full bg-[var(--bot-gold)]/10 border border-[var(--bot-gold)]/20 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-[var(--bot-gold)]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-slate-500 font-medium leading-tight">AA/EPA Ratio</span>
                <span className="text-[15px] font-display font-bold text-[var(--bot-navy)] leading-tight">12.1</span>
              </div>
            </div>

            {/* Middle Right */}
            <div className="absolute top-[52%] -right-[10%] bg-white border border-slate-100 rounded-full pl-2.5 pr-5 py-2 flex items-center gap-3 shadow-[0_8px_16px_-4px_rgba(0,0,0,0.05)] cursor-default">
              <div className="w-9 h-9 rounded-full bg-[var(--bot-cyan)]/10 border border-[var(--bot-cyan)]/20 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-[var(--bot-cyan)]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-slate-500 font-medium leading-tight">EPA</span>
                <span className="text-[15px] font-display font-bold text-[var(--bot-navy)] leading-tight">3.2%</span>
              </div>
            </div>

            {/* Bottom Left */}
            <div className="absolute bottom-[20%] -left-[2%] bg-white border border-slate-100 rounded-full pl-2.5 pr-5 py-2 flex items-center gap-3 shadow-[0_8px_16px_-4px_rgba(0,0,0,0.05)] cursor-default">
              <div className="w-9 h-9 rounded-full bg-[var(--bot-red)]/10 border border-[var(--bot-red)]/20 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-[var(--bot-red)]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-slate-500 font-medium leading-tight">Omega 6/3 Ratio</span>
                <span className="text-[15px] font-display font-bold text-[var(--bot-navy)] leading-tight">8.5</span>
              </div>
            </div>

            {/* Bottom Right */}
            <div className="absolute bottom-[16%] -right-[1%] bg-white border border-slate-100 rounded-full pl-2.5 pr-5 py-2 flex items-center gap-3 shadow-[0_8px_16px_-4px_rgba(0,0,0,0.05)] cursor-default">
              <div className="w-9 h-9 rounded-full bg-[var(--bot-cyan)]/10 border border-[var(--bot-cyan)]/20 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-[var(--bot-cyan)]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-slate-500 font-medium leading-tight">Oleic Acid</span>
                <span className="text-[15px] font-display font-bold text-[var(--bot-navy)] leading-tight">Optimal</span>
              </div>
            </div>

          </div>
        </div>

        {/* Right Column: Narrative & Action Rail */}
        <div className="w-full lg:w-[500px] xl:w-[600px] bg-white border-l border-slate-100 flex flex-col z-20 shadow-[-20px_0_40px_rgba(0,0,0,0.02)] shrink-0 overflow-y-auto">
          <div className="p-10 lg:p-16 flex flex-col min-h-full justify-center">
            
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center p-2.5 shadow-sm">
                  <img src={botFavicon} alt="" className="w-full h-full object-contain" />
                </div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--bot-red)]/10 text-[var(--bot-red)] font-bold text-[13px]">
                  <FlaskConical className="w-4 h-4" />
                  Clinical RBC Panel
                </div>
              </div>

              {/* Title Lockup */}
              <h1 className="flex flex-col leading-[0.95] text-[var(--bot-red)] mb-6">
                <span className="font-brand text-[3.8rem] tracking-tight">Brain</span>
                <span className="font-brand-light text-[3.8rem] tracking-tight flex items-start text-[var(--bot-red)]">
                  Omega Test
                  <sup className="text-[1.75rem] mt-3 ml-1">&trade;</sup>
                </span>
              </h1>

              <p className="text-[1.75rem] font-display font-bold text-[var(--bot-navy)] mb-6 leading-[1.1] tracking-tight">
                Test, don't guess when it comes to your brain health.
              </p>

              <div className="text-[17px] text-slate-600 leading-[1.6] space-y-5 font-medium">
                <p>
                  The Brain Omega Test is a simple, accurate at-home blood test. Collect your sample at home, send it into our lab, and results are posted to your personal dashboard within 7 days.
                </p>
                <p>
                  Results provide clear, actionable assessment of key biomarkers linked to brain health, metabolic health, inflammation tone, and cellular fluidity. Our patent-pending Brain Omega Index score gives you comprehensive insight into your results.
                </p>
              </div>
            </div>

            {/* Features Checklist */}
            <div className="space-y-5 mb-12">
              {[
                { icon: Droplet, text: "Pain-free at-home finger prick collection" },
                { icon: ShieldCheck, text: "CLIA-certified independent lab analysis" },
                { icon: Microchip, text: "Personalized cognitive report & protocol" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 text-[15px] font-bold text-[var(--bot-navy)]">
                  <div className="w-10 h-10 rounded-full bg-[var(--bot-cyan)]/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-[var(--bot-cyan)]" />
                  </div>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>

            {/* The Product Card & CTA */}
            <div className="mt-auto bg-slate-50 border border-slate-100 rounded-3xl p-6 flex flex-col sm:flex-row gap-6 items-center">
              
              <div className="w-28 h-28 sm:w-32 sm:h-32 bg-white rounded-2xl p-4 flex items-center justify-center shrink-0 border border-slate-100 shadow-sm relative">
                <img src={kitImg} alt="Test Kit" className="w-full h-full object-contain" />
              </div>
              
              <div className="flex-1 flex flex-col items-center sm:items-start text-center sm:text-left w-full">
                <div className="text-[22px] font-bold font-display text-[var(--bot-navy)] mb-4">
                  Order Kit <span className="text-[var(--bot-cyan)]">- $199</span>
                </div>
                
                <button className="w-full bg-[var(--bot-red)] text-white font-display font-bold text-[15px] h-[52px] rounded-xl shadow-sm transition-all hover:bg-[#CC1A22] flex items-center justify-center gap-2 group/btn mb-4">
                  Get Your Score
                  <ArrowRight className="w-4.5 h-4.5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
                
                <div className="w-full flex items-center justify-between px-1">
                  <span className="text-xs font-bold text-slate-500">Free Shipping Both Ways</span>
                  <span className="text-xs font-bold text-[var(--bot-cyan)]">HSA/FSA Eligible</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
