import React from "react";
import { ArrowRight, Beaker, CheckCircle2, ChevronRight, Activity, Calendar } from "lucide-react";
import "./_group.css";

export function Report() {
  const timeline = ["Aug '24", "Jan '25", "Aug '25", "Apr '26"];

  return (
    <div className="trend-graph-rangebar min-h-screen selection:bg-[var(--bot-red)] selection:text-white pb-12">
      {/* Header */}
      <header className="bg-white border-b border-[var(--bot-border)] px-6 md:px-12 py-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 sticky top-0 z-50">
        <div className="flex items-center gap-5">
          <img 
            src="/__mockup/images/brand-bot-logo.png" 
            alt="Brain Omega Test" 
            className="h-8 md:h-10 object-contain"
          />
          <div className="h-6 w-px bg-[var(--bot-border)] hidden md:block"></div>
          <div className="hidden md:block">
            <h1 className="font-display font-bold uppercase text-[var(--bot-navy)] tracking-wider text-lg leading-none">
              Brain Omega Test
            </h1>
            <div className="text-xs text-[var(--bot-slate)] uppercase tracking-widest font-bold mt-1">
              Sarah Mitchell
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-[var(--bot-slate)]">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[var(--bot-cyan)]"></span>
            Optimal
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[var(--bot-gold)]"></span>
            Moderate / Adequate
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[var(--bot-red)]"></span>
            Attention / Low
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 md:px-12 py-10 md:py-16">
        
        {/* Intro */}
        <div className="mb-12 max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--bot-red)] mb-3">Progress Report</p>
          <h2 className="font-display font-bold text-4xl md:text-6xl text-[var(--bot-navy)] uppercase tracking-tight mb-4">
            Clinical Trajectory
          </h2>
          <p className="text-lg md:text-xl text-[var(--bot-slate)] leading-relaxed">
            Over the past 18 months, your Omega-3 Index has climbed out of the high-risk zone into intermediate. Your cellular health shows sustained, objective improvement across 4 testing cycles.
          </p>
        </div>

        {/* Hero Chart - Omega-3 Index */}
        <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm border border-[var(--bot-border)] mb-8">
          <div className="flex flex-col lg:flex-row gap-10 items-start">
            <div className="lg:w-1/3">
              <div className="text-xs font-bold uppercase tracking-widest text-[var(--bot-slate)] mb-1">Primary Metric</div>
              <h3 className="font-display font-bold text-3xl text-[var(--bot-navy)] uppercase mb-4">Omega-3 Index</h3>
              
              <div className="flex items-baseline gap-2 mb-2">
                <div className="text-6xl font-display font-bold leading-none text-[var(--bot-gold)] tracking-tighter">
                  5.2
                </div>
                <div className="text-3xl font-display font-bold text-[var(--bot-slate)]">%</div>
              </div>
              
              <div className="flex items-center gap-2 mb-6">
                <div className="px-2.5 py-1 bg-[var(--bot-bg)] border border-[var(--bot-border)] text-[var(--bot-slate)] font-bold text-xs rounded uppercase tracking-wider">
                  Intermediate
                </div>
                <div className="text-[var(--bot-cyan)] font-bold text-sm tracking-wider">
                  +1.4% <span className="text-[var(--bot-slate)] text-xs">Since Baseline</span>
                </div>
              </div>
              
              <p className="text-[var(--bot-slate)] text-sm leading-relaxed font-medium">
                Climbed out of high-risk into intermediate. You are consistently adding ~0.4% every six months. Next milestone is breaking 8%.
              </p>
            </div>
            
            <div className="lg:w-2/3 w-full h-[240px] flex flex-col justify-center pt-8">
              <HeroRangeBar 
                values={[3.8, 4.6, 5.0, 5.2]} 
                timeline={timeline}
                min={0} max={12}
                zones={[
                  { min: 0, max: 4, color: "var(--bot-red)", label: "High Risk" },
                  { min: 4, max: 8, color: "var(--bot-gold)", label: "Intermediate" },
                  { min: 8, max: 12, color: "var(--bot-cyan)", label: "Optimal" }
                ]}
              />
            </div>
          </div>
        </div>

        {/* Biomarkers */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-[var(--bot-border)]">
            <h2 className="font-display font-bold text-2xl md:text-3xl text-[var(--bot-navy)] uppercase tracking-tight">
              Biomarker Range Analysis
            </h2>
          </div>
          
          <div className="space-y-6">
            <RangeBarCard
              name="DHA"
              values={[2.4, 2.9, 3.0, 3.1]}
              timeline={timeline}
              min={0} max={8} unit="%"
              zones={[
                { min: 0, max: 2.7, color: "var(--bot-red)", label: "Low" },
                { min: 2.7, max: 4.5, color: "var(--bot-gold)", label: "Adequate" },
                { min: 4.5, max: 8, color: "var(--bot-cyan)", label: "Optimal" }
              ]}
              desc="Primary structural component of the brain."
              note="DHA improved significantly after baseline and stabilized in the adequate zone."
            />
            
            <RangeBarCard
              name="EPA"
              values={[0.6, 0.9, 1.0, 1.1]}
              timeline={timeline}
              min={0} max={3} unit="%"
              zones={[
                { min: 0, max: 0.5, color: "var(--bot-red)", label: "Low" },
                { min: 0.5, max: 1.5, color: "var(--bot-gold)", label: "Adequate" },
                { min: 1.5, max: 3, color: "var(--bot-cyan)", label: "Optimal" }
              ]}
              desc="Reduces cellular inflammation."
              note="Excellent steady progress; reflects daily adherence."
            />

            <RangeBarCard
              name="AA / EPA Ratio"
              values={[14.2, 11.5, 9.6, 8.4]}
              timeline={timeline}
              min={0} max={25} unit=""
              invertGood={true}
              zones={[
                { min: 0, max: 3, color: "var(--bot-cyan)", label: "Optimal" },
                { min: 3, max: 15, color: "var(--bot-gold)", label: "Moderate" },
                { min: 15, max: 25, color: "var(--bot-red)", label: "High" }
              ]}
              desc="Balance of pro- vs anti-inflammatory markers."
              note="Cut nearly in half (−5.8). Phenomenal reduction in silent inflammation."
            />

            <RangeBarCard
              name="Omega-3 / Omega-6 Ratio"
              values={[0.13, 0.16, 0.16, 0.17]}
              displayValues={["1:7.7", "1:6.2", "1:6.2", "1:5.9"]}
              timeline={timeline}
              min={0} max={0.5} unit=""
              zones={[
                { min: 0, max: 0.20, color: "var(--bot-red)", label: "Poor" },
                { min: 0.20, max: 0.25, color: "var(--bot-gold)", label: "Acceptable" },
                { min: 0.25, max: 0.5, color: "var(--bot-cyan)", label: "Optimal" }
              ]}
              desc="Overall balance between O3 and O6."
              note="Slow but steady as seed oils are displaced."
            />

            <RangeBarCard
              name="Oleic Acid"
              values={[19.5, 21.2, 23.0, 22.0]}
              timeline={timeline}
              min={0} max={35} unit="%"
              zones={[
                { min: 0, max: 15, color: "var(--bot-red)", label: "Low" },
                { min: 15, max: 25, color: "var(--bot-gold)", label: "Adequate" },
                { min: 25, max: 35, color: "var(--bot-cyan)", label: "High" }
              ]}
              desc="Promotes cardiovascular health."
              note="Healthy fluctuation within the protective range."
            />
          </div>
        </div>

        {/* Stats & CTA */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-[var(--bot-border)] shadow-sm">
            <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--bot-slate)] mb-1">Testing Cadence</div>
            <div className="font-display font-bold text-3xl text-[var(--bot-navy)] mb-2">~6 <span className="text-xl">Months</span></div>
            <p className="text-xs text-[var(--bot-slate)]">Average time between tests. Excellent adherence.</p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-[var(--bot-border)] shadow-sm">
            <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--bot-slate)] mb-1">Biggest Win</div>
            <div className="font-display font-bold text-3xl text-[var(--bot-cyan)] mb-2">AA/EPA −5.8</div>
            <p className="text-xs text-[var(--bot-slate)]">Massive drop in inflammatory ratio.</p>
          </div>
          <div className="bg-[var(--bot-navy)] text-white rounded-2xl p-6 shadow-md flex flex-col justify-between">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--bot-slate)] mb-1">Next Action</div>
              <div className="font-display font-bold text-3xl mb-4">Oct 2026</div>
            </div>
            <button className="w-full bg-[var(--bot-red)] hover:bg-[#c81921] transition-colors text-white py-3 px-4 rounded-lg font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2">
              Order Retest Kit <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--bot-border)] py-8 px-6 md:px-12 mt-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-[var(--bot-slate)]">
          <div className="flex items-center gap-2">
            <Beaker className="w-4 h-4" />
            Analyzed by Helix Lipid Labs via GC-MS
          </div>
          <div>© 2026 Helix Lipid Labs</div>
        </div>
      </footer>
    </div>
  );
}

function HeroRangeBar({ values, timeline, min, max, zones }: any) {
  const latest = values[values.length - 1];
  const w = 1000;
  const h = 80;
  const barH = 32;
  const barY = h / 2 - barH / 2;
  
  const getX = (val: number) => {
    return Math.max(0, Math.min(w, (val - min) / (max - min) * w));
  };
  
  const currentZone = zones.find((z: any) => latest >= z.min && latest <= z.max) || zones[1];
  
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full overflow-visible">
      {/* Track Base */}
      <rect x="0" y={barY} width={w} height={barH} rx={barH/2} fill="var(--bot-border)" />
      
      {/* Zone Segments */}
      <g opacity="0.8">
        {zones.map((z: any, i: number) => {
          const x1 = getX(z.min);
          const x2 = getX(z.max);
          // Don't render if it's out of bounds or zero width
          if (x2 <= x1) return null;
          
          // Clip path for rounded corners
          return (
            <g key={i}>
              <clipPath id={`clip-hero-${i}`}>
                <rect x="0" y={barY} width={w} height={barH} rx={barH/2} />
              </clipPath>
              <rect 
                x={x1} y={barY} 
                width={x2 - x1} height={barH} 
                fill={z.color} 
                clipPath={`url(#clip-hero-${i})`}
              />
              {/* Zone labels */}
              <text x={x1 + (x2-x1)/2} y={barY + barH/2 + 4} textAnchor="middle" fill="white" fontSize="12" fontFamily="Archivo Narrow" fontWeight="700" letterSpacing="0.05em" className="uppercase opacity-90">{z.label}</text>
            </g>
          );
        })}
      </g>
      
      {/* Historical Ticks */}
      {values.slice(0, -1).map((v: number, i: number) => (
        <g key={`hist-${i}`}>
          <line x1={getX(v)} y1={barY - 8} x2={getX(v)} y2={barY + barH + 8} stroke="var(--bot-slate)" strokeWidth="2" opacity="0.4" />
          <circle cx={getX(v)} cy={barY + barH/2} r="6" fill="white" stroke="var(--bot-slate)" strokeWidth="2" opacity="0.6" />
          <text x={getX(v)} y={barY - 14} textAnchor="middle" fill="var(--bot-slate)" fontSize="10" fontWeight="bold" opacity="0.6">{v}</text>
        </g>
      ))}
      
      {/* Current Value Marker */}
      <g transform={`translate(${getX(latest)}, ${barY + barH/2})`}>
        <line x1="0" y1={-barH/2 - 12} x2="0" y2={barH/2 + 12} stroke={currentZone.color} strokeWidth="3" />
        <circle cx="0" cy="0" r="12" fill="white" stroke={currentZone.color} strokeWidth="4" />
        <circle cx="0" cy="0" r="4" fill={currentZone.color} />
        
        {/* Label above */}
        <rect x="-24" y="-48" width="48" height="24" rx="4" fill={currentZone.color} />
        <polygon points="-6,-24 6,-24 0,-18" fill={currentZone.color} />
        <text x="0" y="-31" textAnchor="middle" fill="white" fontSize="16" fontFamily="Archivo Narrow" fontWeight="bold">{latest}</text>
      </g>
    </svg>
  );
}

function RangeBarCard({ name, values, displayValues, timeline, min, max, unit, zones, desc, note, invertGood }: any) {
  const latest = values[values.length - 1];
  const displayVal = displayValues ? displayValues[values.length - 1] : latest;
  const currentZone = zones.find((z: any) => latest >= z.min && latest <= z.max) || zones[1];
  
  const w = 600;
  const h = 60;
  const barH = 12;
  const barY = h / 2 - barH / 2;
  
  const getX = (val: number) => {
    return Math.max(0, Math.min(w, (val - min) / (max - min) * w));
  };
  
  // Sort zones left to right
  const sortedZones = [...zones].sort((a, b) => a.min - b.min);
  
  return (
    <div className="bg-white rounded-xl p-5 border border-[var(--bot-border)] shadow-sm hover:shadow-md transition-shadow">
      <div className="flex flex-col md:flex-row md:items-center gap-6">
        
        <div className="md:w-1/4 shrink-0">
          <h4 className="font-display font-bold text-xl text-[var(--bot-navy)] uppercase leading-tight mb-1">{name}</h4>
          <p className="text-[10px] uppercase tracking-widest text-[var(--bot-slate)] mb-3">{desc}</p>
          <div className="flex items-baseline gap-1">
            <span className="font-display font-bold text-2xl leading-none" style={{ color: currentZone.color }}>
              {displayVal}{unit}
            </span>
            <span className="text-[10px] uppercase tracking-widest font-bold" style={{ color: currentZone.color }}>
              {currentZone.label}
            </span>
          </div>
        </div>
        
        <div className="flex-1 flex flex-col justify-center">
          <div className="h-[60px] w-full relative">
            <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-full overflow-visible" preserveAspectRatio="none">
              
              {/* Scale Background */}
              <rect x="0" y={barY} width={w} height={barH} rx={barH/2} fill="var(--bot-bg)" />
              
              {/* Zones */}
              <clipPath id={`clip-${name.replace(/[^a-z0-9]/gi, '')}`}>
                <rect x="0" y={barY} width={w} height={barH} rx={barH/2} />
              </clipPath>
              
              <g clipPath={`url(#clip-${name.replace(/[^a-z0-9]/gi, '')})`}>
                {sortedZones.map((z: any, i: number) => {
                  const x1 = getX(z.min);
                  const x2 = getX(z.max);
                  return (
                    <rect 
                      key={i}
                      x={x1} y={barY} 
                      width={Math.max(0, x2 - x1)} height={barH} 
                      fill={z.color} 
                      opacity="0.3"
                    />
                  );
                })}
              </g>
              
              {/* Zone Dividers */}
              {sortedZones.slice(1).map((z: any, i: number) => (
                <line key={`div-${i}`} x1={getX(z.min)} y1={barY} x2={getX(z.min)} y2={barY + barH} stroke="white" strokeWidth="2" />
              ))}
              
              {/* History Path */}
              {values.length > 1 && (
                <path 
                  d={`M ${getX(values[0])} ${barY + barH/2} ${values.slice(1).map((v:number) => `L ${getX(v)} ${barY + barH/2}`).join(' ')}`} 
                  fill="none" 
                  stroke="var(--bot-slate)" 
                  strokeWidth="2" 
                  strokeDasharray="4 4"
                  opacity="0.3" 
                />
              )}
              
              {/* Historical Points */}
              {values.slice(0, -1).map((v: number, i: number) => (
                <g key={`p-${i}`}>
                  <circle cx={getX(v)} cy={barY + barH/2} r="4" fill="white" stroke="var(--bot-slate)" strokeWidth="1.5" opacity="0.5" />
                  <text x={getX(v)} y={barY - 8} textAnchor="middle" fill="var(--bot-slate)" fontSize="10" opacity="0.6">{displayValues ? displayValues[i] : v}</text>
                </g>
              ))}
              
              {/* Latest Point */}
              <g transform={`translate(${getX(latest)}, ${barY + barH/2})`}>
                <circle cx="0" cy="0" r="7" fill="white" stroke={currentZone.color} strokeWidth="3" />
                <circle cx="0" cy="0" r="2.5" fill={currentZone.color} />
                <text x="0" y="-12" textAnchor="middle" fill={currentZone.color} fontSize="12" fontFamily="Archivo Narrow" fontWeight="bold">
                  {displayVal}
                </text>
              </g>
            </svg>
          </div>
          
          <div className="mt-2 text-xs text-[var(--bot-slate)] font-medium">
            <span className="font-bold text-[var(--bot-navy)] uppercase tracking-wider text-[10px] mr-2">Note:</span>
            {note}
          </div>
        </div>
        
      </div>
    </div>
  );
}
