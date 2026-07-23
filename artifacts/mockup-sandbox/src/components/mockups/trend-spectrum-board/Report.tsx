import React from "react";
import { ArrowRight, MoveUpRight, MoveDownRight, Activity, Calendar, Award } from "lucide-react";
import "./_group.css";

export function Report() {
  return (
    <div className="trend-spectrum-board min-h-screen pb-24 selection:bg-[#E61E26] selection:text-white">
      {/* Top Brand Bar */}
      <div className="h-2 w-full bg-gradient-to-r from-[var(--bot-red)] via-[var(--bot-gold)] to-[var(--bot-cyan)]"></div>
      
      {/* Header */}
      <header className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex items-center gap-4">
          <img 
            src="/__mockup/images/brand-bot-logo.png" 
            alt="Brain Omega Test" 
            className="h-10 object-contain"
          />
        </div>
        <div className="flex gap-8 text-sm">
          <div>
            <div className="text-[var(--bot-slate)] uppercase tracking-wider font-bold text-xs mb-1">Patient</div>
            <div className="font-bold text-[var(--bot-navy)]">Sarah Mitchell</div>
          </div>
          <div>
            <div className="text-[var(--bot-slate)] uppercase tracking-wider font-bold text-xs mb-1">Timeline</div>
            <div className="font-bold text-[var(--bot-navy)]">Aug 2024 &mdash; Apr 2026</div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 mt-8">
        {/* Hero Section */}
        <section className="bg-[var(--bot-navy)] text-white rounded-3xl p-10 md:p-14 mb-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--bot-cyan)] opacity-20 blur-3xl rounded-full transform translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--bot-cyan)] mb-4">Brain Omega Test · Results Over Time</p>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-sm font-bold uppercase tracking-wider mb-6">
                <Activity className="w-4 h-4 text-[var(--bot-cyan)]" />
                <span>Upward Trajectory</span>
              </div>
              <h1 className="font-display font-bold text-5xl md:text-7xl leading-[0.9] uppercase tracking-tight mb-6">
                18 Months <br/><span className="text-[var(--bot-cyan)]">Of Progress</span>
              </h1>
              <p className="text-lg md:text-xl text-white/80 leading-relaxed font-light">
                Since your baseline test, your Omega-3 Index has climbed from a high-risk 3.8% into the intermediate zone. Your AA/EPA inflammatory ratio has dropped substantially. You are on a clear path toward optimal cardioprotective ranges.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
                <div className="text-white/60 uppercase tracking-wider font-bold text-xs mb-2">Omega-3 Index Gain</div>
                <div className="flex items-end gap-3">
                  <span className="font-display font-bold text-5xl text-[var(--bot-cyan)]">+1.4%</span>
                </div>
                <div className="mt-2 text-sm text-white/70">From high-risk to intermediate</div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
                <div className="text-white/60 uppercase tracking-wider font-bold text-xs mb-2">AA/EPA Reduction</div>
                <div className="flex items-end gap-3">
                  <span className="font-display font-bold text-5xl text-[var(--bot-cyan)]">-5.8</span>
                </div>
                <div className="mt-2 text-sm text-white/70">Lower cellular inflammation</div>
              </div>
            </div>
          </div>
        </section>

        {/* Legend */}
        <div className="flex items-center justify-end gap-6 mb-8 text-sm font-bold uppercase tracking-wider text-[var(--bot-slate)]">
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[var(--bot-red)]"></div>Attention</div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[var(--bot-gold)]"></div>Moderate</div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[var(--bot-cyan)]"></div>Optimal</div>
        </div>

        {/* Markers Comparison Grid */}
        <div className="space-y-6 mb-16">
          <ComparisonRow 
            name="Omega-3 Index"
            unit="%"
            baseValue={3.8}
            latestValue={5.2}
            baseStatus="Needs Attention"
            baseColor="var(--bot-red)"
            latestStatus="Moderate"
            latestColor="var(--bot-gold)"
            delta="+1.4%"
            isPositive={true}
            sparkline={[3.8, 4.6, 5.0, 5.2]}
            description="Crossed out of high-risk zone."
          />
          <ComparisonRow 
            name="DHA"
            unit="%"
            baseValue={2.4}
            latestValue={3.1}
            baseStatus="Needs Attention"
            baseColor="var(--bot-red)"
            latestStatus="Moderate"
            latestColor="var(--bot-gold)"
            delta="+0.7%"
            isPositive={true}
            sparkline={[2.4, 2.9, 3.0, 3.1]}
            description="Stabilized in adequate zone."
          />
          <ComparisonRow 
            name="EPA"
            unit="%"
            baseValue={0.6}
            latestValue={1.1}
            baseStatus="Moderate"
            baseColor="var(--bot-gold)"
            latestStatus="Moderate"
            latestColor="var(--bot-gold)"
            delta="+0.5%"
            isPositive={true}
            sparkline={[0.6, 0.9, 1.0, 1.1]}
            description="Consistent steady progress."
          />
          <ComparisonRow 
            name="AA / EPA Ratio"
            unit=""
            baseValue={14.2}
            latestValue={8.4}
            baseStatus="Moderate"
            baseColor="var(--bot-gold)"
            latestStatus="Moderate"
            latestColor="var(--bot-gold)"
            delta="-5.8"
            isPositive={true} // lower is better, so it's a positive outcome
            sparkline={[14.2, 11.5, 9.6, 8.4]}
            invert={true}
            description="Inflammatory ratio cut nearly in half."
          />
          <ComparisonRow 
            name="Omega-3 / Omega-6"
            unit=""
            baseValue="1:7.7"
            latestValue="1:5.9"
            baseStatus="Needs Attention"
            baseColor="var(--bot-red)"
            latestStatus="Needs Attention"
            latestColor="var(--bot-red)"
            delta="Improved"
            isPositive={true}
            sparkline={[0.13, 0.16, 0.16, 0.17]}
            description="Approaching acceptable threshold."
          />
          <ComparisonRow 
            name="Oleic Acid"
            unit="%"
            baseValue={19.5}
            latestValue={22.0}
            baseStatus="Moderate"
            baseColor="var(--bot-gold)"
            latestStatus="Moderate"
            latestColor="var(--bot-gold)"
            delta="+2.5%"
            isPositive={true}
            sparkline={[19.5, 21.2, 23.0, 22.0]}
            description="Stable in the adequate range."
          />
        </div>

        {/* Milestone Action */}
        <section className="bg-white border border-[var(--bot-slate)]/20 rounded-3xl p-8 md:p-12 shadow-sm flex flex-col md:flex-row gap-8 items-center justify-between">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bot-gold)]/10 text-[var(--bot-gold)] text-xs font-bold uppercase tracking-wider mb-4 border border-[var(--bot-gold)]/20">
              <Award className="w-3.5 h-3.5" /> Next Goal
            </div>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-[var(--bot-navy)] uppercase tracking-tight mb-4">
              Break past 8% Omega-3 Index
            </h2>
            <p className="text-[var(--bot-slate)] text-lg leading-relaxed max-w-2xl">
              At your current pace of ~0.5% improvement per test, the fully cardioprotective range is realistic within 2-3 more testing cycles. Stay the course with your current regimen.
            </p>
          </div>
          <div className="bg-[var(--bot-surface)] p-6 rounded-2xl w-full md:w-auto border border-gray-100 shadow-sm shrink-0">
            <div className="flex items-center gap-3 mb-2">
              <Calendar className="w-5 h-5 text-[var(--bot-slate)]" />
              <div className="font-bold text-[var(--bot-navy)]">Oct 2026</div>
            </div>
            <div className="text-sm text-[var(--bot-slate)] mb-6 max-w-[200px]">
              Next recommended retest date.
            </div>
            <button className="w-full bg-[var(--bot-navy)] text-white hover:bg-[var(--bot-cyan)] transition-colors font-bold uppercase tracking-wider text-sm py-3 px-6 rounded-xl shadow-md">
              Order Retest Kit
            </button>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-6 mt-24 pt-8 border-t border-[var(--bot-slate)]/20 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold uppercase tracking-wider text-[var(--bot-slate)]">
        <div>Analyzed by Helix Lipid Labs via GC-MS</div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-[var(--bot-navy)] transition-colors">Questions?</a>
          <a href="#" className="hover:text-[var(--bot-navy)] transition-colors">Download PDF</a>
        </div>
      </footer>
    </div>
  );
}

function ComparisonRow({ 
  name, 
  unit, 
  baseValue, 
  latestValue, 
  baseStatus, 
  baseColor, 
  latestStatus, 
  latestColor, 
  delta, 
  isPositive,
  sparkline,
  invert,
  description
}: any) {
  
  // Quick SVG sparkline
  const min = Math.min(...sparkline);
  const max = Math.max(...sparkline);
  const range = max - min === 0 ? 1 : max - min;
  
  const w = 100;
  const h = 30;
  const pts = sparkline.map((val: number, i: number) => {
    const x = (i / (sparkline.length - 1)) * w;
    // invert Y
    const y = h - ((val - min) / range) * h;
    return `${x},${y}`;
  }).join(' ');

  const pathD = `M ${pts.replace(/,/g, ' ')}`;
  // Actually doing M x y L x y is better for SVG path
  const pathParts = sparkline.map((val: number, i: number) => {
    const x = (i / (sparkline.length - 1)) * w;
    let y = h - ((val - min) / range) * h;
    // add a tiny bit of padding
    y = Math.min(Math.max(y, 2), h - 2);
    return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
  }).join(' ');

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-[var(--bot-slate)]/10 hover:border-[var(--bot-cyan)]/30 transition-colors">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        
        {/* Name & Desc */}
        <div className="md:col-span-3">
          <h3 className="font-display font-bold text-2xl uppercase tracking-tight text-[var(--bot-navy)]">{name}</h3>
          <p className="text-sm text-[var(--bot-slate)] mt-1">{description}</p>
        </div>

        {/* Baseline */}
        <div className="md:col-span-2 bg-[#F8FAFC] rounded-xl p-4 border border-gray-100 relative">
          <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--bot-slate)] mb-2">Baseline (Aug '24)</div>
          <div className="flex items-baseline gap-1">
            <span className="font-display font-bold text-3xl text-[var(--bot-navy)]">{baseValue}</span>
            <span className="text-sm font-bold text-[var(--bot-slate)]">{unit}</span>
          </div>
          <div className="mt-2 flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: baseColor }}></div>
            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: baseColor }}>{baseStatus}</span>
          </div>
        </div>

        {/* Sparkline & Arrow */}
        <div className="md:col-span-3 flex flex-col items-center justify-center relative px-2">
          <div className="flex items-center gap-3 w-full justify-center text-[var(--bot-cyan)] mb-2">
            <div className="h-px bg-[var(--bot-slate)]/20 w-8"></div>
            <div className="font-bold text-sm tracking-widest uppercase bg-[var(--bot-cyan)]/10 px-3 py-1 rounded-full text-[var(--bot-cyan)] flex items-center gap-1">
              {isPositive ? (invert ? <MoveDownRight className="w-3.5 h-3.5"/> : <MoveUpRight className="w-3.5 h-3.5"/>) : null}
              {delta}
            </div>
            <ArrowRight className="w-4 h-4 text-[var(--bot-slate)]/40" />
          </div>
          <div className="w-[100px] h-[30px] opacity-40">
            <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-full overflow-visible">
              <path d={pathParts} fill="none" stroke="var(--bot-navy)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        {/* Latest */}
        <div className="md:col-span-4 bg-[#F8FAFC] rounded-xl p-4 border-2 relative overflow-hidden" style={{ borderColor: latestColor }}>
          <div className="absolute top-0 right-0 w-16 h-16 opacity-5 rounded-bl-full" style={{ backgroundColor: latestColor }}></div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--bot-slate)] mb-2">Latest (Apr '26)</div>
          <div className="flex items-baseline gap-1">
            <span className="font-display font-bold text-4xl" style={{ color: latestColor }}>{latestValue}</span>
            <span className="text-sm font-bold text-[var(--bot-slate)]">{unit}</span>
          </div>
          <div className="mt-2 flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: latestColor }}></div>
            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: latestColor }}>{latestStatus}</span>
          </div>
        </div>

      </div>
    </div>
  );
}
