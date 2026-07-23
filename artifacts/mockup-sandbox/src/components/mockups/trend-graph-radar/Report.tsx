import React from "react";
import { TrendingUp, TrendingDown, CalendarClock, Beaker, ArrowRight, Activity } from "lucide-react";
import "./_group.css";

export function Report() {
  const timeline = ["Aug '24", "Jan '25", "Aug '25", "Apr '26"];

  const markers = [
    {
      name: "Omega-3 Index",
      values: [3.8, 4.6, 5.0, 5.2],
      min: 0, max: 12, unit: "%",
      zones: [
        { min: 8, max: 12, color: "var(--bot-cyan)", label: "Optimal" },
        { min: 4, max: 8, color: "var(--bot-gold)", label: "Intermediate" },
        { min: 0, max: 4, color: "var(--bot-red)", label: "High Risk" }
      ],
      desc: "Primary cardiovascular and cognitive health marker.",
      interpretation: "Climbed out of high-risk into intermediate; next milestone is breaking 8%.",
      invertGood: false,
    },
    {
      name: "DHA",
      values: [2.4, 2.9, 3.0, 3.1],
      min: 0, max: 8, unit: "%",
      zones: [
        { min: 4.5, max: 8, color: "var(--bot-cyan)", label: "Optimal" },
        { min: 2.7, max: 4.5, color: "var(--bot-gold)", label: "Adequate" },
        { min: 0, max: 2.7, color: "var(--bot-red)", label: "Low" }
      ],
      desc: "Primary structural component of the brain.",
      interpretation: "DHA improved significantly after baseline and stabilized in the adequate zone.",
      invertGood: false,
    },
    {
      name: "EPA",
      values: [0.6, 0.9, 1.0, 1.1],
      min: 0, max: 3, unit: "%",
      zones: [
        { min: 1.5, max: 3, color: "var(--bot-cyan)", label: "Optimal" },
        { min: 0.5, max: 1.5, color: "var(--bot-gold)", label: "Adequate" },
        { min: 0, max: 0.5, color: "var(--bot-red)", label: "Low" }
      ],
      desc: "Reduces cellular inflammation.",
      interpretation: "Excellent steady progress; reflects daily adherence.",
      invertGood: false,
    },
    {
      name: "AA/EPA Ratio",
      values: [14.2, 11.5, 9.6, 8.4],
      min: 0, max: 25, unit: "",
      zones: [
        { min: 15, max: 25, color: "var(--bot-red)", label: "High" },
        { min: 3, max: 15, color: "var(--bot-gold)", label: "Moderate" },
        { min: 0, max: 3, color: "var(--bot-cyan)", label: "Optimal" }
      ],
      desc: "Balance of pro- vs anti-inflammatory markers.",
      interpretation: "Cut nearly in half (−5.8). Phenomenal reduction in silent inflammation.",
      invertGood: true,
    },
    {
      name: "O3/O6 Ratio",
      values: [0.13, 0.16, 0.16, 0.17],
      displayValues: ["1:7.7", "1:6.2", "1:6.2", "1:5.9"],
      min: 0, max: 0.5, unit: "",
      zones: [
        { min: 0.25, max: 0.5, color: "var(--bot-cyan)", label: "Optimal" },
        { min: 0.20, max: 0.25, color: "var(--bot-gold)", label: "Acceptable" },
        { min: 0, max: 0.20, color: "var(--bot-red)", label: "Poor" }
      ],
      desc: "Overall balance between O3 and O6.",
      interpretation: "Slow but steady as seed oils are displaced.",
      invertGood: false,
    },
    {
      name: "Oleic Acid",
      values: [19.5, 21.2, 23.0, 22.0],
      min: 0, max: 35, unit: "%",
      zones: [
        { min: 25, max: 35, color: "var(--bot-cyan)", label: "High" },
        { min: 15, max: 25, color: "var(--bot-gold)", label: "Adequate" },
        { min: 0, max: 15, color: "var(--bot-red)", label: "Low" }
      ],
      desc: "Promotes cardiovascular health.",
      interpretation: "Healthy fluctuation within the protective range.",
      invertGood: false,
    }
  ];

  return (
    <div className="trend-graph-radar min-h-screen selection:bg-[#E61E26] selection:text-white pb-24">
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
              Brain Omega Test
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
            Moderate / Adequate
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--bot-red)]"></span>
            High Risk / Low
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20">
        
        {/* Intro */}
        <div className="mb-16">
          <p className="text-sm font-bold uppercase tracking-widest text-[var(--bot-red)] mb-4">Brain Omega Test · Spectrum Radar</p>
          <h2 className="font-display font-bold text-5xl md:text-7xl text-[var(--bot-navy)] uppercase tracking-tight mb-6">
            18 Months of <br/>Systemic Progress
          </h2>
          <p className="text-xl md:text-2xl text-[var(--bot-slate)] max-w-3xl leading-relaxed">
            Your latest results show compounding improvements across the board. The radar chart below visualizes your journey from your baseline (Aug '24) to current (Apr '26). The expanding shape represents a broader margin of safety and optimized health.
          </p>
        </div>

        {/* Hero Chart - Radar */}
        <div className="bg-white rounded-3xl p-8 md:p-16 shadow-sm border border-[var(--spectrum-border)] mb-8">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">
            
            <div className="lg:w-1/2 w-full max-w-[600px] aspect-square">
              <RadarChart markers={markers} />
            </div>

            <div className="lg:w-1/2">
              <div className="text-xs font-bold uppercase tracking-widest text-[var(--bot-slate)] mb-2">Overall Shift</div>
              <h3 className="font-display font-bold text-4xl text-[var(--bot-navy)] uppercase mb-8">Baseline vs. Current</h3>
              
              <div className="flex flex-col gap-6">
                {markers.map((m, i) => {
                  const baseline = m.values[0];
                  const current = m.values[m.values.length - 1];
                  const delta = current - baseline;
                  const isPositive = m.invertGood ? delta < 0 : delta > 0;
                  const currentZone = m.zones.find(z => current >= z.min && current <= z.max) || m.zones[1];
                  
                  return (
                    <div key={i} className="flex items-center justify-between border-b border-[var(--spectrum-border)] pb-4 last:border-0">
                      <div>
                        <div className="font-display font-bold text-xl uppercase text-[var(--bot-navy)]">{m.name}</div>
                        <div className="text-sm font-medium text-[var(--bot-slate)] uppercase tracking-wider">{currentZone.label}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-display font-bold text-2xl" style={{ color: currentZone.color }}>
                          {m.displayValues ? m.displayValues[m.values.length - 1] : `${current}${m.unit}`}
                        </div>
                        <div className={`text-sm font-bold flex items-center justify-end gap-1 ${isPositive ? 'text-[var(--bot-cyan)]' : 'text-[var(--bot-slate)]'}`}>
                          {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                          {m.invertGood ? (delta > 0 ? '+' : '') : (delta > 0 ? '+' : '')}
                          {m.displayValues ? '' : delta.toFixed(1)}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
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
            Individual Trends
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {markers.map((m, i) => (
              <MiniTrendCard key={i} {...m} timeline={timeline} />
            ))}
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
                Maintain The Cadence
              </h2>
              <p className="text-xl text-[var(--bot-slate)] leading-relaxed font-medium">
                Your next target is pushing the Omega-3 Index past the 8% optimal threshold. Continue your regimen and test again to verify the trajectory.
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

function RadarChart({ markers }: { markers: any[] }) {
  const size = 500;
  const center = size / 2;
  const radius = (size / 2) - 80;
  
  const angleStep = (Math.PI * 2) / markers.length;
  
  // Grid circles
  const gridLevels = [0.2, 0.4, 0.6, 0.8, 1];

  const getNormVal = (marker: any, val: number) => {
    let norm = (val - marker.min) / (marker.max - marker.min);
    if (marker.invertGood) {
      norm = 1 - norm; // inverted: lower val = closer to 1 (outer edge)
    }
    return Math.max(0, Math.min(1, norm));
  };

  const getPoint = (angle: number, distance: number) => {
    return {
      x: center + Math.cos(angle - Math.PI / 2) * distance * radius,
      y: center + Math.sin(angle - Math.PI / 2) * distance * radius
    };
  };

  const baselinePoints = markers.map((m, i) => getPoint(i * angleStep, getNormVal(m, m.values[0])));
  const currentPoints = markers.map((m, i) => getPoint(i * angleStep, getNormVal(m, m.values[m.values.length - 1])));

  const baselinePath = baselinePoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';
  const currentPath = currentPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full overflow-visible">
      {/* Grid rings */}
      {gridLevels.map((level, i) => (
        <circle 
          key={i} 
          cx={center} cy={center} r={radius * level} 
          fill="none" 
          stroke="var(--spectrum-border)" 
          strokeWidth="1" 
          strokeDasharray={i === gridLevels.length - 1 ? "none" : "4 4"} 
        />
      ))}
      
      {/* Axis lines */}
      {markers.map((m, i) => {
        const p = getPoint(i * angleStep, 1);
        return (
          <line key={i} x1={center} y1={center} x2={p.x} y2={p.y} stroke="var(--spectrum-border)" strokeWidth="1" />
        );
      })}

      {/* Baseline Area */}
      <path d={baselinePath} fill="var(--bot-slate)" fillOpacity="0.1" stroke="var(--bot-slate)" strokeWidth="1" strokeDasharray="4 4" />
      
      {/* Current Area */}
      <path d={currentPath} fill="var(--bot-cyan)" fillOpacity="0.15" stroke="var(--bot-cyan)" strokeWidth="3" strokeLinejoin="round" />
      
      {/* Current Points */}
      {currentPoints.map((p, i) => {
        const m = markers[i];
        const val = m.values[m.values.length - 1];
        const zone = m.zones.find((z:any) => val >= z.min && val <= z.max) || m.zones[1];
        return (
          <circle key={i} cx={p.x} cy={p.y} r="6" fill={zone.color} stroke="white" strokeWidth="2" />
        );
      })}

      {/* Labels */}
      {markers.map((m, i) => {
        const p = getPoint(i * angleStep, 1.15); // pushed out for label
        
        let anchor: "start" | "middle" | "end" = "middle";
        if (p.x < center - 20) anchor = "end";
        if (p.x > center + 20) anchor = "start";

        return (
          <g key={i} transform={`translate(${p.x}, ${p.y})`}>
            <text textAnchor={anchor} fill="var(--bot-navy)" fontSize="14" fontFamily="Archivo Narrow" fontWeight="700" className="uppercase tracking-widest">
              {m.name}
            </text>
            <text y="20" textAnchor={anchor} fill="var(--bot-slate)" fontSize="12" fontFamily="Figtree" fontWeight="500">
              Baseline: {m.displayValues ? m.displayValues[0] : m.values[0]}{m.unit}
            </text>
          </g>
        );
      })}
      
      {/* Legend inside SVG */}
      <g transform={`translate(20, 20)`}>
        <rect x="0" y="0" width="12" height="12" fill="var(--bot-slate)" fillOpacity="0.1" stroke="var(--bot-slate)" strokeWidth="1" strokeDasharray="2 2" />
        <text x="20" y="10" fontSize="12" fontFamily="Archivo Narrow" fill="var(--bot-slate)" className="uppercase tracking-widest" fontWeight="700">Baseline (Aug '24)</text>
        
        <rect x="0" y="24" width="12" height="12" fill="var(--bot-cyan)" fillOpacity="0.15" stroke="var(--bot-cyan)" strokeWidth="2" />
        <text x="20" y="34" fontSize="12" fontFamily="Archivo Narrow" fill="var(--bot-navy)" className="uppercase tracking-widest" fontWeight="700">Current (Apr '26)</text>
      </g>

    </svg>
  );
}

function MiniTrendCard({ name, values, displayValues, timeline, min, max, unit, zones, desc, interpretation, invertGood }: any) {
  const latest = values[values.length - 1];
  
  const displayVal = displayValues ? displayValues[values.length - 1] : latest;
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
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--bot-slate)] line-clamp-1">{desc}</p>
        </div>
        <div className="text-right shrink-0">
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
