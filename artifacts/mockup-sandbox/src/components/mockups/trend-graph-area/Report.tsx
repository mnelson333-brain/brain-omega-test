import React, { useId } from "react";
import { TrendingUp, TrendingDown, Clock, Activity, ArrowRight, Beaker, CheckCircle2 } from "lucide-react";
import "./_group.css";

export function Report() {
  const timeline = ["Aug '24", "Jan '25", "Aug '25", "Apr '26"];

  return (
    <div className="trend-graph-area min-h-screen selection:bg-[var(--bot-red)] selection:text-white">
      {/* Header */}
      <header className="bg-white border-b border-[var(--bot-border)] px-6 md:px-12 py-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-6">
          <img 
            src="/__mockup/images/brand-bot-logo.png" 
            alt="Brain Omega Test" 
            className="h-8 md:h-10 object-contain"
          />
          <div className="h-8 w-px bg-[var(--bot-border)] hidden md:block"></div>
          <div className="hidden md:block">
            <h1 className="font-display font-bold uppercase text-[var(--bot-navy)] tracking-wider text-xl leading-none">
              Brain Omega Test
            </h1>
            <div className="text-xs text-[var(--bot-slate)] uppercase tracking-widest font-bold mt-1">
              Sarah Mitchell
            </div>
          </div>
        </div>
        <div className="flex items-center gap-5 text-[11px] font-bold uppercase tracking-widest text-[var(--bot-slate)]">
          <div className="flex items-center gap-2 bg-[var(--bot-page)] px-3 py-1.5 rounded-full border border-[var(--bot-border)]">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--bot-cyan)] shadow-[0_0_8px_rgba(0,174,239,0.5)]"></span>
            Optimal
          </div>
          <div className="flex items-center gap-2 bg-[var(--bot-page)] px-3 py-1.5 rounded-full border border-[var(--bot-border)]">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--bot-gold)] shadow-[0_0_8px_rgba(253,186,22,0.5)]"></span>
            Moderate
          </div>
          <div className="flex items-center gap-2 bg-[var(--bot-page)] px-3 py-1.5 rounded-full border border-[var(--bot-border)]">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--bot-red)] shadow-[0_0_8px_rgba(230,30,38,0.5)]"></span>
            Attention
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20">
        
        {/* Intro */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[rgba(253,186,22,0.1)] text-[#B4840B] rounded-full text-xs font-bold uppercase tracking-widest mb-6">
            <Activity className="w-4 h-4" /> Progress Report
          </div>
          <h2 className="font-display font-bold text-5xl md:text-7xl text-[var(--bot-navy)] uppercase tracking-tight mb-6 leading-[0.9]">
            Climbing Out <br/>of High Risk
          </h2>
          <p className="text-xl md:text-2xl text-[var(--bot-slate)] max-w-3xl leading-relaxed">
            Over the past 18 months, your Omega-3 Index has steadily improved from 3.8% into the intermediate zone. Your next milestone is breaking the 8% threshold for optimal cardioprotection.
          </p>
        </div>

        {/* Hero Chart - Omega-3 Index */}
        <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-sm border border-[var(--bot-border)] mb-8 overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[var(--bot-red)] via-[var(--bot-gold)] to-[var(--bot-cyan)] opacity-20"></div>
          
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
            <div className="lg:w-1/3">
              <div className="text-xs font-bold uppercase tracking-widest text-[var(--bot-slate)] mb-2">Primary Metric</div>
              <h3 className="font-display font-bold text-5xl text-[var(--bot-navy)] uppercase mb-8">Omega-3 Index</h3>
              
              <div className="p-6 bg-[var(--bot-page)] rounded-2xl border border-[var(--bot-border)] mb-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--bot-gold)] opacity-10 rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2"></div>
                <div className="text-[5.5rem] font-display font-bold leading-none text-[var(--bot-gold)] mb-2 tracking-tighter drop-shadow-sm">
                  5.2<span className="text-4xl text-[var(--bot-slate)] ml-1">%</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FFF9E6] text-[#B4840B] font-bold text-sm rounded-lg uppercase tracking-wider">
                    <TrendingUp className="w-4 h-4" /> +1.4%
                  </div>
                  <span className="text-sm font-bold text-[var(--bot-slate)] uppercase tracking-wider">Since Baseline</span>
                </div>
              </div>
              
              <p className="text-[var(--bot-slate)] leading-relaxed font-medium text-lg">
                You've successfully moved from High Risk to the Intermediate zone. A consistent upward trend adding ~0.4% per test.
              </p>
            </div>
            
            <div className="lg:w-2/3 w-full h-[450px]">
              <SmoothAreaChart 
                values={[3.8, 4.6, 5.0, 5.2]} 
                timeline={timeline}
                min={0} max={12}
                zones={[
                  { label: "Optimal (>8%)", min: 8, max: 12, color: "var(--bot-cyan)" },
                  { label: "Intermediate (4-8%)", min: 4, max: 8, color: "var(--bot-gold)" },
                  { label: "High Risk (<4%)", min: 0, max: 4, color: "var(--bot-red)" }
                ]}
                hero={true}
              />
            </div>
          </div>
        </div>

        {/* Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <div className="bg-gradient-to-br from-[var(--bot-navy)] to-[#0f172a] text-white rounded-[2rem] p-8 md:p-10 shadow-xl relative overflow-hidden group">
            <div className="absolute -right-8 -top-8 w-64 h-64 bg-[var(--bot-cyan)] opacity-20 rounded-full blur-3xl group-hover:opacity-30 transition-opacity"></div>
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-12">
                <div className="text-xs font-bold uppercase tracking-widest text-[var(--bot-cyan)]">Biggest Win</div>
                <div className="w-12 h-12 rounded-full bg-[rgba(255,255,255,0.1)] flex items-center justify-center backdrop-blur-md">
                  <TrendingDown className="w-6 h-6 text-[var(--bot-cyan)]" />
                </div>
              </div>
              <div className="font-display font-bold text-7xl mb-2 text-white tracking-tighter">
                −5.8
              </div>
              <div className="font-bold text-xl mb-4 uppercase tracking-widest">AA/EPA Ratio Drop</div>
              <p className="text-[#94A3B8] leading-relaxed font-medium">
                Phenomenal reduction in silent inflammation. You cut your ratio nearly in half.
              </p>
            </div>
          </div>
          
          <div className="bg-white text-[var(--bot-navy)] rounded-[2rem] p-8 md:p-10 border border-[var(--bot-border)] shadow-sm relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-12">
                <div className="text-xs font-bold uppercase tracking-widest text-[var(--bot-slate)]">Testing Velocity</div>
                <div className="w-12 h-12 rounded-full bg-[var(--bot-page)] border border-[var(--bot-border)] flex items-center justify-center">
                  <Clock className="w-5 h-5 text-[var(--bot-slate)]" />
                </div>
              </div>
              <div className="font-display font-bold text-7xl mb-2 tracking-tighter text-[var(--bot-navy)]">
                ~6 <span className="text-3xl text-[var(--bot-slate)] tracking-normal">mo</span>
              </div>
              <div className="font-bold text-xl mb-4 uppercase tracking-widest text-[var(--bot-slate)]">Avg Cadence</div>
              <p className="text-[var(--bot-slate)] leading-relaxed font-medium">
                Excellent testing rhythm. 6 months allows red blood cell turnover to accurately reflect dietary habits.
              </p>
            </div>
          </div>
        </div>

        {/* The Grid */}
        <div className="mb-24">
          <div className="flex flex-col md:flex-row justify-between items-end mb-10 pb-6 border-b border-[var(--bot-border)] gap-6">
            <h2 className="font-display font-bold text-4xl md:text-5xl text-[var(--bot-navy)] uppercase tracking-tight">
              Biomarker Trends
            </h2>
            <div className="text-sm font-bold text-[var(--bot-slate)] uppercase tracking-widest">
              Last 4 Tests
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <SmoothAreaCard
              name="DHA"
              values={[2.4, 2.9, 3.0, 3.1]}
              timeline={timeline}
              min={0} max={8} unit="%"
              zones={[
                { min: 4.5, max: 8, color: "var(--bot-cyan)", label: "Optimal" },
                { min: 2.7, max: 4.5, color: "var(--bot-gold)", label: "Adequate" },
                { min: 0, max: 2.7, color: "var(--bot-red)", label: "Low" }
              ]}
              desc="Primary structural component of the brain."
              interpretation="DHA improved significantly after baseline and stabilized in the adequate zone."
            />
            
            <SmoothAreaCard
              name="EPA"
              values={[0.6, 0.9, 1.0, 1.1]}
              timeline={timeline}
              min={0} max={3} unit="%"
              zones={[
                { min: 1.5, max: 3, color: "var(--bot-cyan)", label: "Optimal" },
                { min: 0.5, max: 1.5, color: "var(--bot-gold)", label: "Adequate" },
                { min: 0, max: 0.5, color: "var(--bot-red)", label: "Low" }
              ]}
              desc="Reduces cellular inflammation."
              interpretation="Excellent steady progress; reflects daily adherence."
            />

            <SmoothAreaCard
              name="AA / EPA Ratio"
              values={[14.2, 11.5, 9.6, 8.4]}
              timeline={timeline}
              min={0} max={25} unit=""
              invertGood={true}
              zones={[
                { min: 15, max: 25, color: "var(--bot-red)", label: "High" },
                { min: 3, max: 15, color: "var(--bot-gold)", label: "Moderate" },
                { min: 0, max: 3, color: "var(--bot-cyan)", label: "Optimal" }
              ]}
              desc="Balance of pro- vs anti-inflammatory markers."
              interpretation="Cut nearly in half (−5.8). Phenomenal reduction in silent inflammation."
            />

            <SmoothAreaCard
              name="Omega-3 / Omega-6 Ratio"
              values={[0.13, 0.16, 0.16, 0.17]}
              displayValues={["1:7.7", "1:6.2", "1:6.2", "1:5.9"]}
              timeline={timeline}
              min={0} max={0.5} unit=""
              zones={[
                { min: 0.25, max: 0.5, color: "var(--bot-cyan)", label: "Optimal" },
                { min: 0.20, max: 0.25, color: "var(--bot-gold)", label: "Acceptable" },
                { min: 0, max: 0.20, color: "var(--bot-red)", label: "Poor" }
              ]}
              desc="Overall balance between O3 and O6."
              interpretation="Slow but steady as seed oils are displaced."
            />

            <SmoothAreaCard
              name="Oleic Acid"
              values={[19.5, 21.2, 23.0, 22.0]}
              timeline={timeline}
              min={0} max={35} unit="%"
              zones={[
                { min: 25, max: 35, color: "var(--bot-cyan)", label: "High" },
                { min: 15, max: 25, color: "var(--bot-gold)", label: "Adequate" },
                { min: 0, max: 15, color: "var(--bot-red)", label: "Low" }
              ]}
              desc="Promotes cardiovascular health."
              interpretation="Healthy fluctuation within the protective range."
            />
          </div>
        </div>

        {/* Next Steps CTA */}
        <div className="bg-white rounded-[2rem] p-8 md:p-12 border border-[var(--bot-border)] shadow-xl shadow-[rgba(29,41,57,0.05)] relative overflow-hidden">
          <div className="absolute -left-32 -bottom-32 w-96 h-96 bg-[var(--bot-red)] opacity-5 rounded-full blur-3xl"></div>
          
          <div className="flex flex-col md:flex-row gap-12 items-center justify-between relative z-10">
            <div className="max-w-xl">
              <h2 className="font-display font-bold text-4xl md:text-5xl text-[var(--bot-navy)] uppercase tracking-tight mb-6">
                Next Test: Oct 2026
              </h2>
              <p className="text-xl text-[var(--bot-slate)] leading-relaxed font-medium mb-8">
                Keep the momentum going. Order your next kit to track your journey into the optimal zone.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3 text-[var(--bot-slate)] font-bold text-sm uppercase tracking-widest">
                  <CheckCircle2 className="w-5 h-5 text-[var(--bot-cyan)]" /> Track Omega-3 Index progress
                </li>
                <li className="flex items-center gap-3 text-[var(--bot-slate)] font-bold text-sm uppercase tracking-widest">
                  <CheckCircle2 className="w-5 h-5 text-[var(--bot-cyan)]" /> Monitor inflammation ratios
                </li>
              </ul>
            </div>
            
            <div className="w-full md:w-auto shrink-0">
              <button className="w-full md:w-auto flex items-center justify-center gap-3 bg-[var(--bot-red)] text-white rounded-2xl py-6 px-10 font-bold text-lg uppercase tracking-widest hover:bg-[#C51A22] transition-transform hover:-translate-y-1 shadow-lg shadow-[rgba(230,30,38,0.3)]">
                Order Retest Kit <ArrowRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-[var(--bot-border)] py-12 px-6 md:px-12 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-[var(--bot-slate)]">
            <Beaker className="w-5 h-5 text-[var(--bot-cyan)]" />
            <span>Analyzed by Helix Lipid Labs via GC-MS</span>
          </div>
          <div className="flex gap-8 text-sm font-bold uppercase tracking-widest">
            <a href="#" className="text-[var(--bot-slate)] hover:text-[var(--bot-navy)] transition-colors">Questions?</a>
            <a href="#" className="text-[var(--bot-slate)] hover:text-[var(--bot-navy)] transition-colors">Download PDF</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

// -- Helpers for Smooth Paths --

function generateSmoothPath(points: {x: number, y: number}[]) {
  if (points.length === 0) return "";
  let path = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    const p0 = points[i - 1];
    const p1 = points[i];
    const cpX = (p0.x + p1.x) / 2;
    path += ` C ${cpX} ${p0.y}, ${cpX} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  return path;
}

function SmoothAreaChart({ values, timeline, min, max, zones, hero = false }: any) {
  const gradientId = useId();
  const width = 800;
  const height = 400;
  const paddingX = 40;
  const paddingY = 40;
  
  const getY = (val: number) => {
    const pct = (val - min) / (max - min);
    return height - paddingY - (pct * (height - paddingY * 2));
  };
  
  const getX = (idx: number) => {
    return paddingX + (idx / (values.length - 1)) * (width - paddingX * 2);
  };
  
  const points = values.map((v: number, i: number) => ({ x: getX(i), y: getY(v) }));
  const smoothPath = generateSmoothPath(points);
  const areaPath = `${smoothPath} L ${getX(values.length - 1)} ${height - paddingY} L ${getX(0)} ${height - paddingY} Z`;
  
  const lastVal = values[values.length - 1];
  const lastZone = zones.find((z: any) => lastVal >= z.min && lastVal <= z.max) || zones[zones.length - 1];

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={lastZone.color} stopOpacity="0.4" />
          <stop offset="100%" stopColor={lastZone.color} stopOpacity="0.0" />
        </linearGradient>
      </defs>

      {/* Zones background */}
      {zones.map((z: any, i: number) => {
        const yTop = getY(z.max);
        const yBot = getY(z.min);
        return (
          <g key={i}>
            <rect 
              x={paddingX} 
              y={yTop} 
              width={width - paddingX * 2} 
              height={Math.max(0, yBot - yTop)} 
              fill={z.color} 
              opacity="0.03"
              rx="4"
            />
            {hero && (
              <>
                <line x1={paddingX} y1={yTop} x2={width - paddingX} y2={yTop} stroke={z.color} strokeWidth="1" strokeDasharray="4 4" opacity="0.2" />
                <text x={paddingX + 10} y={yTop + 18} fill={z.color} fontSize="12" fontFamily="Archivo Narrow" fontWeight="700" letterSpacing="0.05em" className="uppercase opacity-70">{z.label}</text>
              </>
            )}
          </g>
        );
      })}
      
      {/* Base Grid Line */}
      <line x1={paddingX} y1={getY(min)} x2={width - paddingX} y2={getY(min)} stroke="var(--bot-border)" strokeWidth="2" strokeLinecap="round" />
      
      {/* Gradient Area Fill */}
      <path d={areaPath} fill={`url(#${gradientId})`} className="animate-area" />
      
      {/* Smooth Line */}
      <path d={smoothPath} fill="none" stroke={lastZone.color} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" className="animate-line" />
      
      {/* Points */}
      {values.map((v: number, i: number) => (
        <g key={i} className="animate-point" style={{ animationDelay: `${i * 0.1 + 0.5}s` }}>
          {/* Vertical guide for points */}
          <line x1={getX(i)} y1={getY(v)} x2={getX(i)} y2={height - paddingY} stroke={i === values.length - 1 ? lastZone.color : "var(--bot-border)"} strokeWidth="1" strokeDasharray="4 4" opacity={i === values.length - 1 ? 0.3 : 0.5} />
          
          <circle 
            cx={getX(i)} 
            cy={getY(v)} 
            r={i === values.length - 1 ? "10" : "6"} 
            fill="white" 
            stroke={i === values.length - 1 ? lastZone.color : "var(--bot-slate)"} 
            strokeWidth={i === values.length - 1 ? "4" : "2"} 
          />
          
          {/* Values */}
          <text 
            x={getX(i)} 
            y={getY(v) - (i === values.length - 1 ? 24 : 18)} 
            textAnchor="middle" 
            fill={i === values.length - 1 ? lastZone.color : "var(--bot-navy)"}
            fontSize={i === values.length - 1 ? "28" : "16"}
            fontFamily="Archivo Narrow"
            fontWeight="700"
            className="drop-shadow-sm"
          >
            {v}%
          </text>
          
          {/* Timeline */}
          <text 
            x={getX(i)} 
            y={height - 10} 
            textAnchor="middle" 
            fill={i === values.length - 1 ? "var(--bot-navy)" : "var(--bot-slate)"}
            fontSize="14"
            fontFamily="Figtree"
            fontWeight={i === values.length - 1 ? "800" : "700"}
            className="uppercase tracking-widest"
          >
            {timeline[i]}
          </text>
        </g>
      ))}
    </svg>
  );
}

function SmoothAreaCard({ name, values, displayValues, timeline, min, max, unit, zones, desc, interpretation, invertGood }: any) {
  const gradientId = useId();
  const latest = values[values.length - 1];
  
  const displayVal = displayValues ? displayValues[values.length - 1] : latest;
  const currentZone = zones.find((z: any) => latest >= z.min && latest <= z.max) || zones[1];
  
  const width = 300;
  const height = 140;
  const paddingX = 10;
  const paddingY = 20;
  
  const getY = (val: number) => {
    const pct = (val - min) / (max - min);
    const cPct = Math.max(0, Math.min(1, pct));
    return height - paddingY - (cPct * (height - paddingY * 2));
  };
  
  const getX = (idx: number) => {
    return paddingX + (idx / (values.length - 1)) * (width - paddingX * 2);
  };
  
  const points = values.map((v: number, i: number) => ({ x: getX(i), y: getY(v) }));
  const smoothPath = generateSmoothPath(points);
  const areaPath = `${smoothPath} L ${getX(values.length - 1)} ${height - paddingY} L ${getX(0)} ${height - paddingY} Z`;

  return (
    <div className="bg-white rounded-[1.5rem] p-6 border border-[var(--bot-border)] shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group flex flex-col relative overflow-hidden">
      {/* Top soft gradient from current zone */}
      <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: currentZone.color }}></div>
      
      <div className="flex justify-between items-start mb-6">
        <div className="pr-4">
          <h3 className="font-display font-bold text-2xl text-[var(--bot-navy)] uppercase leading-none mb-1.5">{name}</h3>
          <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--bot-slate)] line-clamp-2">{desc}</p>
        </div>
        <div className="text-right shrink-0">
          <div className="font-display font-bold text-3xl leading-none tracking-tighter" style={{ color: currentZone.color }}>
            {displayVal}{unit}
          </div>
          <div className="inline-block px-2 py-0.5 mt-1 rounded-full text-[10px] font-bold uppercase tracking-widest" style={{ backgroundColor: `${currentZone.color}15`, color: currentZone.color }}>
            {currentZone.label}
          </div>
        </div>
      </div>
      
      <div className="h-[100px] w-full mb-6 relative">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={currentZone.color} stopOpacity="0.3" />
              <stop offset="100%" stopColor={currentZone.color} stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Zones */}
          {zones.map((z: any, i: number) => {
            const yTop = getY(z.max);
            const yBot = getY(z.min);
            return (
              <rect 
                key={i}
                x={paddingX} 
                y={yTop} 
                width={width - paddingX * 2} 
                height={Math.max(0, yBot - yTop)} 
                fill={z.color} 
                opacity="0.04"
                rx="2"
              />
            );
          })}
          
          <path d={areaPath} fill={`url(#${gradientId})`} className="animate-area" />
          <path d={smoothPath} fill="none" stroke={currentZone.color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="animate-line" />
          
          {values.map((v: number, i: number) => (
            <g key={i} className="animate-point" style={{ animationDelay: `${i * 0.1}s` }}>
              <circle 
                cx={getX(i)} 
                cy={getY(v)} 
                r={i === values.length - 1 ? "5" : "3"} 
                fill="white" 
                stroke={i === values.length - 1 ? currentZone.color : "var(--bot-slate)"} 
                strokeWidth={i === values.length - 1 ? "2.5" : "1.5"} 
              />
            </g>
          ))}
        </svg>
      </div>
      
      <div className="mt-auto bg-[var(--bot-page)] p-4 rounded-xl border border-[var(--bot-border)]">
        <p className="text-sm text-[var(--bot-slate)] font-medium leading-relaxed">
          {interpretation}
        </p>
      </div>
    </div>
  );
}
