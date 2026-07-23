import './_group.css';
import { FlaskConical, Droplet, ShieldCheck, Microchip, ArrowRight } from 'lucide-react';
import botFavicon from './assets/brand-bot-favicon.svg';
import kitImg from './assets/kit-box-closed.png';

export function ScoreWhiteClinical() {
  return (
    <div className="thb-root">
      <section className="min-h-[100dvh] bg-white text-[#1D2939] overflow-hidden relative flex flex-col lg:flex-row font-sans">
        
        {/* Left Column: Data Centerpiece */}
        <div className="flex-1 relative flex items-center justify-center p-8 lg:p-20 overflow-hidden min-h-[50vh] bg-white">
          {/* Subtle Clinical Grid Pattern */}
          <div 
            className="absolute inset-0 opacity-[0.03] pointer-events-none" 
            style={{ 
              backgroundImage: 'linear-gradient(#1D2939 1px, transparent 1px), linear-gradient(90deg, #1D2939 1px, transparent 1px)', 
              backgroundSize: '40px 40px' 
            }} 
          />

          {/* Brand gradient edge bar */}
          <div 
            className="absolute left-0 top-0 bottom-0 w-2 pointer-events-none" 
            style={{ background: 'linear-gradient(180deg, #00AEEF 0%, #FDBA16 50%, #E61E26 100%)' }} 
          />

          {/* Inner frame with corner accents */}
          <div className="absolute inset-6 border border-slate-200 rounded-2xl pointer-events-none" />
          <div className="absolute top-6 left-6 w-8 h-8 border-t-[3px] border-l-[3px] border-[var(--bot-cyan)] rounded-tl-2xl pointer-events-none" />
          <div className="absolute top-6 right-6 w-8 h-8 border-t-[3px] border-r-[3px] border-[var(--bot-gold)] rounded-tr-2xl pointer-events-none" />
          <div className="absolute bottom-6 left-6 w-8 h-8 border-b-[3px] border-l-[3px] border-[var(--bot-red)] rounded-bl-2xl pointer-events-none" />
          <div className="absolute bottom-6 right-6 w-8 h-8 border-b-[3px] border-r-[3px] border-[#1D2939] rounded-br-2xl pointer-events-none" />

          {/* Central Gauge UI */}
          <div className="relative z-10 w-full max-w-[650px] aspect-square flex items-center justify-center">
            {/* The SVG Gauge */}
            <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full drop-shadow-sm">
              <defs>
                <linearGradient id="score-gradient-white" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#E61E26" />
                  <stop offset="45%" stopColor="#FDBA16" />
                  <stop offset="100%" stopColor="#00AEEF" />
                </linearGradient>
              </defs>
              
              {/* Background Track */}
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
                stroke="url(#score-gradient-white)" 
                strokeWidth="24" 
                strokeDasharray="617 1005" 
                strokeDashoffset="-126" 
                transform="rotate(90 200 200)" 
                strokeLinecap="round"
                style={{ filter: 'saturate(1.25)' }}
              />

              {/* Tick marks */}
              <g opacity="1">
                {[...Array(40)].map((_, i) => {
                  const angle = (i * 6.75) - 225; // 270 degrees total span
                  if (angle > 45) return null;
                  return (
                    <line 
                      key={i}
                      x1="200" y1="20" x2="200" y2="30" 
                      stroke="#CBD5E1" strokeWidth="2"
                      transform={`rotate(${angle} 200 200)`} 
                    />
                  );
                })}
              </g>
            </svg>

            {/* Gauge Content */}
            <div className="relative z-10 flex flex-col items-center justify-center text-center bg-white w-64 h-64 rounded-full shadow-[0_8px_40px_rgba(0,174,239,0.2)] border-[3px] border-[var(--bot-cyan)] ring-8 ring-[#00AEEF]/10 mt-8">
              <div className="font-display text-lg text-[var(--bot-red)] font-bold tracking-wide mb-1">
                Brain Omega Index
              </div>
              <div className="font-display text-[6rem] leading-none font-bold text-[var(--bot-cyan)] tracking-tight">
                82
              </div>
              <div className="text-[11px] text-slate-500 mt-2 font-medium max-w-[150px] leading-snug">
                Optimal cellular fluidity and low inflammation tone.
              </div>
            </div>

            {/* Orbiting Biomarker Chips */}
            {/* Top Left */}
            <div className="absolute top-[12%] left-[4%] bg-white border-2 border-[var(--bot-cyan)] rounded-xl pl-2 pr-4 py-2 flex items-center gap-3 shadow-[0_2px_10px_rgba(0,174,239,0.2)] transform -translate-x-2 hover:translate-x-0 transition-transform cursor-default">
              <div className="w-8 h-8 rounded-full bg-[var(--bot-cyan)]/15 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[var(--bot-cyan)]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] text-slate-500 font-bold leading-tight">Omega 3 Index</span>
                <span className="text-sm font-display font-bold text-[#1D2939] leading-tight">8.4%</span>
              </div>
            </div>

            {/* Top Right */}
            <div className="absolute top-[15%] right-[2%] bg-white border-2 border-[#1D2939] rounded-xl pl-2 pr-4 py-2 flex items-center gap-3 shadow-[0_2px_10px_rgba(29,41,57,0.18)] transform translate-x-2 hover:translate-x-0 transition-transform cursor-default">
              <div className="w-8 h-8 rounded-full bg-[#1D2939]/10 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[#1D2939]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] text-slate-500 font-bold leading-tight">DHA</span>
                <span className="text-sm font-display font-bold text-[#1D2939] leading-tight">5.2%</span>
              </div>
            </div>

            {/* Middle Left */}
            <div className="absolute top-[45%] -left-[6%] bg-white border-2 border-[var(--bot-gold)] rounded-xl pl-2 pr-4 py-2 flex items-center gap-3 shadow-[0_2px_10px_rgba(253,186,22,0.25)] transform -translate-x-2 hover:translate-x-0 transition-transform cursor-default">
              <div className="w-8 h-8 rounded-full bg-[var(--bot-gold)]/15 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[var(--bot-gold)]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] text-slate-500 font-bold leading-tight">AA/EPA Ratio</span>
                <span className="text-sm font-display font-bold text-[#1D2939] leading-tight">12.1</span>
              </div>
            </div>

            {/* Middle Right */}
            <div className="absolute top-[48%] -right-[4%] bg-white border-2 border-[var(--bot-cyan)] rounded-xl pl-2 pr-4 py-2 flex items-center gap-3 shadow-[0_2px_10px_rgba(0,174,239,0.2)] transform translate-x-2 hover:translate-x-0 transition-transform cursor-default">
              <div className="w-8 h-8 rounded-full bg-[var(--bot-cyan)]/15 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[var(--bot-cyan)]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] text-slate-500 font-bold leading-tight">EPA</span>
                <span className="text-sm font-display font-bold text-[#1D2939] leading-tight">3.2%</span>
              </div>
            </div>

            {/* Bottom Left */}
            <div className="absolute bottom-[18%] left-[2%] bg-white border-2 border-[var(--bot-red)] rounded-xl pl-2 pr-4 py-2 flex items-center gap-3 shadow-[0_2px_10px_rgba(230,30,38,0.2)] transform -translate-x-2 hover:translate-x-0 transition-transform cursor-default">
              <div className="w-8 h-8 rounded-full bg-[var(--bot-red)]/15 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[var(--bot-red)]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] text-slate-500 font-bold leading-tight">Omega 6/3 Ratio</span>
                <span className="text-sm font-display font-bold text-[#1D2939] leading-tight">8.5</span>
              </div>
            </div>

            {/* Bottom Right */}
            <div className="absolute bottom-[22%] right-[4%] bg-white border-2 border-[#1D2939] rounded-xl pl-2 pr-4 py-2 flex items-center gap-3 shadow-[0_2px_10px_rgba(29,41,57,0.18)] transform translate-x-2 hover:translate-x-0 transition-transform cursor-default">
              <div className="w-8 h-8 rounded-full bg-[#1D2939]/10 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[#1D2939]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] text-slate-500 font-bold leading-tight">Oleic Acid</span>
                <span className="text-sm font-display font-bold text-[#1D2939] leading-tight">Optimal</span>
              </div>
            </div>

          </div>
        </div>

        {/* Right Column: Narrative & Action Rail */}
        <div className="w-full lg:w-[480px] xl:w-[540px] bg-white border-l border-slate-200 flex flex-col z-20 shrink-0 overflow-y-auto custom-scrollbar">
          <div className="p-8 lg:p-12 flex flex-col min-h-full justify-center">
            
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center p-2">
                  <img src={botFavicon} alt="" className="w-full h-full object-contain" />
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-200 text-slate-500 font-bold text-[10px] tracking-widest shadow-sm">
                  <FlaskConical className="w-3.5 h-3.5" />
                  Clinical RBC Panel
                </div>
              </div>

              {/* Title Lockup */}
              <h1 className="flex flex-col leading-[0.95] text-[var(--bot-red)] mb-6">
                <span className="font-brand text-[3.5rem] tracking-tight">Brain</span>
                <span className="font-brand-light text-[3.5rem] tracking-tight flex items-start text-[var(--bot-red)]">
                  Omega Test
                  <sup className="text-2xl mt-3 ml-1">&trade;</sup>
                </span>
              </h1>

              <p className="text-2xl font-display font-bold text-[#1D2939] mb-6 leading-tight">
                Test, don't guess when it comes to your brain health.
              </p>

              <div className="text-[15px] text-slate-600 leading-relaxed space-y-4 font-medium">
                <p>
                  The Brain Omega Test is a simple, accurate at-home blood test. Collect your sample at home, send it into our lab, and results are posted to your personal dashboard within 7 days.
                </p>
                <p>
                  Results provide clear, actionable assessment of key biomarkers linked to brain health, metabolic health, inflammation tone, and cellular fluidity. Our patent-pending Brain Omega Index score gives you comprehensive insight into your results.
                </p>
              </div>
            </div>

            {/* Features Checklist */}
            <div className="space-y-4 mb-10 border-t border-slate-200 pt-8">
              {[
                { icon: Droplet, text: "Pain-free at-home finger prick collection" },
                { icon: ShieldCheck, text: "CLIA-certified independent lab analysis" },
                { icon: Microchip, text: "Personalized cognitive report & protocol" }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 text-sm font-bold text-[#1D2939]">
                  <div className="w-8 h-8 rounded-full bg-[var(--bot-cyan)]/10 border border-[var(--bot-cyan)]/20 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-4 h-4 text-[var(--bot-cyan)]" />
                  </div>
                  <span className="pt-1.5">{item.text}</span>
                </div>
              ))}
            </div>

            {/* The Product Card & CTA */}
            <div className="mt-auto bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row gap-5 items-center relative overflow-hidden group">
              <div className="w-24 h-24 sm:w-28 sm:h-28 bg-white rounded-xl p-3 flex items-center justify-center shrink-0 border border-slate-100 shadow-sm relative z-10">
                <img src={kitImg} alt="Test Kit" className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 ease-out" />
              </div>
              
              <div className="flex-1 flex flex-col items-center sm:items-start text-center sm:text-left relative z-10 w-full">
                <div className="text-xl font-bold font-display text-[#1D2939] mb-3 flex items-center gap-2">
                  Order Kit <span className="text-[var(--bot-cyan)]">- $199</span>
                </div>
                
                <button className="w-full bg-[var(--bot-red)] text-white font-display font-bold tracking-widest text-sm h-12 rounded shadow-[0_4px_14px_rgba(230,30,38,0.25)] transition-all hover:bg-[#CC1A22] hover:shadow-[0_6px_20px_rgba(230,30,38,0.35)] flex items-center justify-center gap-2 group/btn">
                  Get Your Score
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
                
                <div className="w-full flex items-center justify-between mt-3 px-1">
                  <span className="text-[10px] font-bold text-slate-500 tracking-widest">Free Shipping Both Ways</span>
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
          background: #F8FAFC;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #CBD5E1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #94A3B8;
        }
      `}</style>
    </div>
  );
}
