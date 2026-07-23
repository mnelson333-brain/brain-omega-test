import React from "react";
import { TrendingUp, TrendingDown, Minus, CalendarClock, Beaker, ArrowRight, Activity, ArrowUpRight } from "lucide-react";
import "./_group.css";

export function Report() {
  const timeline = ["Aug '24", "Jan '25", "Aug '25", "Apr '26"];

  return (
    <div className="trend-spectrum-lines min-h-screen selection:bg-[#E61E26] selection:text-white">
      {/* Header */}
      <header className="bg-white border-b border-[var(--spectrum-border)] px-6 md:px-12 py-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 sticky top-0 z-50">
        <div className="flex items-center gap-6">
          <img 
            src="/__mockup/images/brand-bot-logo.png" 
            alt="Brain Omega Test" 
            className="h-8 md:h-10 object-contain"
          />
          <div className="h-8 w-px bg-[var(--spectrum-border)] hidden md:block"></div>
          <div className="hidden md:block">
            <h1 className="font-display font-bold uppercase text-[var(--bot-navy)] tracking-wider text-xl leading-none">
              Progress Report
            </h1>
            <div className="text-xs text-[var(--bot-slate)] uppercase tracking-widest font-bold mt-1">
              Sarah Mitchell
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-[var(--bot-slate)]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--bot-cyan)]"></span>
            Optimal
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--bot-gold)]"></span>
            Moderate
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--bot-red)]"></span>
            Attention
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20">
        
        {/* Intro */}
        <div className="mb-16">
          <p className="text-sm font-bold uppercase tracking-widest text-[var(--bot-red)] mb-4">Brain Omega Test · Results Over Time</p>
          <h2 className="font-display font-bold text-5xl md:text-7xl text-[var(--bot-navy)] uppercase tracking-tight mb-6">
            18 Months of <br/>Upward Trajectory
          </h2>
          <p className="text-xl md:text-2xl text-[var(--bot-slate)] max-w-3xl leading-relaxed">
            Over the past 18 months, your Omega-3 Index has climbed from a high-risk 3.8% solidly into the intermediate zone, and your AA/EPA inflammatory ratio has dropped substantially from 14.2 down to 8.4. You're on a clear upward trajectory — your dietary changes are working.
          </p>
        </div>

        {/* Hero Chart - Omega-3 Index */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-[var(--spectrum-border)] mb-8">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-start">
            <div className="lg:w-1/3">
              <div className="text-xs font-bold uppercase tracking-widest text-[var(--bot-slate)] mb-2">Primary Metric</div>
              <h3 className="font-display font-bold text-4xl text-[var(--bot-navy)] uppercase mb-6">Omega-3 Index</h3>
              
              <div className="text-[5rem] font-display font-bold leading-none text-[var(--bot-navy)] mb-4 tracking-tighter">
                5.2<span className="text-4xl text-[var(--bot-slate)] ml-1">%</span>
              </div>
              
              <div className="flex items-center gap-3 mb-8">
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#F0FBFF] text-[var(--bot-cyan)] font-bold text-sm rounded-lg uppercase tracking-wider">
                  <TrendingUp className="w-4 h-4" /> +1.4%
                </div>
                <span className="text-sm font-bold text-[var(--bot-slate)] uppercase tracking-wider">Since Baseline</span>
              </div>
              
              <p className="text-[var(--bot-slate)] leading-relaxed font-medium">
                A steady climb of 1.4% since baseline. You crossed out of the high-risk zone by your second test and are consistently adding ~0.4% every six months. The next milestone is breaking past the 8% threshold.
              </p>
            </div>
            
            <div className="lg:w-2/3 w-full h-[400px]">
              <HeroLineChart 
                values={[3.8, 4.6, 5.0, 5.2]} 
                timeline={timeline}
                min={0} max={12}
                zones={[
                  { label: "Optimal (>8%)", min: 8, max: 12, color: "var(--bot-cyan)" },
                  { label: "Intermediate (4-8%)", min: 4, max: 8, color: "var(--bot-gold)" },
                  { label: "High Risk (<4%)", min: 0, max: 4, color: "var(--bot-red)" }
                ]}
              />
            </div>
          </div>
        </div>

        {/* Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <div className="bg-[var(--bot-navy)] text-white rounded-3xl p-8 md:p-10 shadow-lg relative overflow-hidden">
            <div className="absolute -right-12 -top-12 opacity-10">
              <TrendingDown className="w-64 h-64" strokeWidth={1} />
            </div>
            <div className="relative z-10">
              <div className="text-xs font-bold uppercase tracking-widest text-[var(--bot-cyan)] mb-4">Inflammation Drop</div>
              <div className="font-display font-bold text-6xl mb-2 text-white">
                −5.8
              </div>
              <div className="font-bold text-lg mb-6">AA/EPA Ratio</div>
              <p className="text-[#94A3B8] leading-relaxed font-medium">
                Your most dramatic improvement. By simultaneously raising EPA and slightly lowering AA, you have cut your inflammatory ratio nearly in half.
              </p>
            </div>
          </div>
          
          <div className="bg-[var(--bot-gold)] text-[var(--bot-navy)] rounded-3xl p-8 md:p-10 shadow-lg relative overflow-hidden">
            <div className="absolute -right-12 -top-12 opacity-10">
              <CalendarClock className="w-64 h-64" strokeWidth={1} />
            </div>
            <div className="relative z-10">
              <div className="text-xs font-bold uppercase tracking-widest text-[#B4840B] mb-4">Testing Velocity</div>
              <div className="font-display font-bold text-6xl mb-2">
                ~6 <span className="text-3xl">mo</span>
              </div>
              <div className="font-bold text-lg mb-6">Avg between tests</div>
              <p className="text-[#845D0B] leading-relaxed font-medium">
                You are maintaining an excellent testing cadence. 6 months allows enough time for red blood cell turnover to accurately reflect dietary changes.
              </p>
            </div>
          </div>
        </div>

        {/* The Grid */}
        <div className="mb-24">
          <h2 className="font-display font-bold text-4xl md:text-5xl text-[var(--bot-navy)] uppercase tracking-tight mb-10 pb-6 border-b-2 border-[var(--bot-navy)]">
            Complete Biomarker Trends
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <MiniTrendCard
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
            
            <MiniTrendCard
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
              interpretation="Excellent steady progress. Your upward trend reflects daily adherence."
            />

            <MiniTrendCard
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
              interpretation="Cut nearly in half. Phenomenal reduction in silent inflammation."
            />

            <MiniTrendCard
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
              interpretation="Slow but steady progress as you displace seed oils."
            />

            <MiniTrendCard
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
              interpretation="Healthy fluctuation well within the adequate/protective range."
            />
          </div>
        </div>

        {/* Next Steps CTA */}
        <div className="bg-white rounded-3xl p-8 md:p-12 border border-[var(--bot-cyan)] shadow-[0_0_40px_rgba(0,174,239,0.15)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--bot-cyan)] opacity-5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="flex flex-col md:flex-row gap-12 items-center relative z-10">
            <div className="flex-1">
              <div className="text-sm font-bold uppercase tracking-widest text-[var(--bot-cyan)] mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5" /> Next Milestone
              </div>
              <h2 className="font-display font-bold text-4xl md:text-5xl text-[var(--bot-navy)] uppercase tracking-tight mb-6">
                Break the 8% Barrier
              </h2>
              <p className="text-xl text-[var(--bot-slate)] leading-relaxed font-medium">
                Push the Omega-3 Index above 8% to enter the fully cardioprotective range. At your current pace, this is realistic within 2-3 more testing cycles. Stay the course—it is objectively working.
              </p>
            </div>
            
            <div className="w-full md:w-auto shrink-0 bg-[var(--spectrum-bg)] p-8 rounded-2xl border border-[var(--spectrum-border)] text-center">
              <div className="text-xs font-bold uppercase tracking-widest text-[var(--bot-slate)] mb-2">Recommended Action</div>
              <div className="font-display font-bold text-3xl text-[var(--bot-navy)] uppercase mb-6">
                Next Test: Oct 2026
              </div>
              <button className="w-full flex items-center justify-center gap-3 bg-[var(--bot-red)] text-white rounded-xl py-4 px-8 font-bold uppercase tracking-wider hover:bg-[#C51A22] transition-colors shadow-lg shadow-[rgba(230,30,38,0.3)]">
                Order Retest Kit <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="bg-[var(--bot-navy)] text-white py-12 px-6 md:px-12 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-[#94A3B8]">
            <Beaker className="w-5 h-5 text-[var(--bot-cyan)]" />
            <span>Analyzed by Helix Lipid Labs via GC-MS</span>
          </div>
          <div className="flex gap-8 text-sm font-bold uppercase tracking-widest">
            <a href="#" className="text-white hover:text-[var(--bot-cyan)] transition-colors">Questions?</a>
            <a href="#" className="text-white hover:text-[var(--bot-cyan)] transition-colors">Download PDF</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function HeroLineChart({ values, timeline, min, max, zones }: any) {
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
  
  const path = values.map((v: number, i: number) => `${i === 0 ? 'M' : 'L'} ${getX(i)} ${getY(v)}`).join(' ');
  const lastVal = values[values.length - 1];
  const lastZone = zones.find((z: any) => lastVal >= z.min && lastVal <= z.max) || zones[zones.length - 1];

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
      {/* Zones */}
      {zones.map((z: any, i: number) => {
        const yTop = getY(z.max);
        const yBot = getY(z.min);
        return (
          <g key={i}>
            <rect 
              x="0" 
              y={yTop} 
              width={width} 
              height={Math.max(0, yBot - yTop)} 
              fill={z.color} 
              opacity="0.05"
            />
            <line x1="0" y1={yTop} x2={width} y2={yTop} stroke={z.color} strokeWidth="1" strokeDasharray="4 4" opacity="0.3" />
            <text x="10" y={yTop + 16} fill={z.color} fontSize="12" fontFamily="Archivo Narrow" fontWeight="700" letterSpacing="0.05em" className="uppercase">{z.label}</text>
          </g>
        );
      })}
      
      {/* Base Grid Line */}
      <line x1="0" y1={getY(min)} x2={width} y2={getY(min)} stroke="var(--spectrum-border)" strokeWidth="2" />
      
      {/* Line */}
      <path d={path} fill="none" stroke="var(--bot-navy)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      
      {/* Points */}
      {values.map((v: number, i: number) => (
        <g key={i}>
          <circle cx={getX(i)} cy={getY(v)} r={i === values.length - 1 ? "8" : "6"} fill={i === values.length - 1 ? lastZone.color : "white"} stroke={i === values.length - 1 ? lastZone.color : "var(--bot-navy)"} strokeWidth="3" />
          <text 
            x={getX(i)} 
            y={getY(v) - (i === values.length - 1 ? 20 : 16)} 
            textAnchor="middle" 
            fill={i === values.length - 1 ? lastZone.color : "var(--bot-navy)"}
            fontSize={i === values.length - 1 ? "24" : "16"}
            fontFamily="Archivo Narrow"
            fontWeight="700"
          >
            {v}%
          </text>
          
          <text 
            x={getX(i)} 
            y={height - 10} 
            textAnchor="middle" 
            fill="var(--bot-slate)"
            fontSize="14"
            fontFamily="Figtree"
            fontWeight="700"
            className="uppercase tracking-widest"
          >
            {timeline[i]}
          </text>
        </g>
      ))}
    </svg>
  );
}

function MiniTrendCard({ name, values, displayValues, timeline, min, max, unit, zones, desc, interpretation, invertGood }: any) {
  const latest = values[values.length - 1];
  const prev = values[values.length - 2];
  const delta = latest - prev;
  const isNeutral = Math.abs(delta) < 0.01;
  const isPositive = invertGood ? delta < 0 : delta > 0;
  
  const displayVal = displayValues ? displayValues[values.length - 1] : latest;
  
  // Find current zone color
  const currentZone = zones.find((z: any) => latest >= z.min && latest <= z.max) || zones[1];
  
  const width = 300;
  const height = 120;
  const paddingX = 15;
  const paddingY = 15;
  
  const getY = (val: number) => {
    const pct = (val - min) / (max - min);
    const cPct = Math.max(0, Math.min(1, pct));
    return height - paddingY - (cPct * (height - paddingY * 2));
  };
  
  const getX = (idx: number) => {
    return paddingX + (idx / (values.length - 1)) * (width - paddingX * 2);
  };
  
  const path = values.map((v: number, i: number) => `${i === 0 ? 'M' : 'L'} ${getX(i)} ${getY(v)}`).join(' ');

  return (
    <div className="bg-white rounded-2xl p-6 border border-[var(--spectrum-border)] shadow-sm hover:shadow-md transition-shadow group flex flex-col">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-display font-bold text-2xl text-[var(--bot-navy)] uppercase leading-none mb-1">{name}</h3>
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--bot-slate)]">{desc}</p>
        </div>
        <div className="text-right">
          <div className="font-display font-bold text-3xl leading-none" style={{ color: currentZone.color }}>
            {displayVal}{unit}
          </div>
          <div className="text-xs font-bold uppercase tracking-widest mt-1" style={{ color: currentZone.color }}>
            {currentZone.label}
          </div>
        </div>
      </div>
      
      <div className="h-[120px] w-full mb-6 relative bg-[var(--spectrum-bg)] rounded-xl overflow-hidden">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full">
          {zones.map((z: any, i: number) => {
            const yTop = getY(z.max);
            const yBot = getY(z.min);
            return (
              <rect 
                key={i}
                x="0" 
                y={yTop} 
                width={width} 
                height={Math.max(0, yBot - yTop)} 
                fill={z.color} 
                opacity="0.08"
              />
            );
          })}
          
          <path d={path} fill="none" stroke="var(--bot-navy)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          
          {values.map((v: number, i: number) => (
            <circle 
              key={i}
              cx={getX(i)} 
              cy={getY(v)} 
              r={i === values.length - 1 ? "5" : "3.5"} 
              fill={i === values.length - 1 ? currentZone.color : "white"} 
              stroke={i === values.length - 1 ? currentZone.color : "var(--bot-navy)"} 
              strokeWidth="2" 
            />
          ))}
        </svg>
      </div>
      
      <div className="mt-auto bg-[var(--spectrum-bg)] p-4 rounded-xl">
        <p className="text-sm text-[var(--bot-slate)] font-medium leading-relaxed">
          {interpretation}
        </p>
      </div>
    </div>
  );
}
