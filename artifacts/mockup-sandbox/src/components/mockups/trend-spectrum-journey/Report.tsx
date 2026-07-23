import React from "react";
import { TrendingUp, TrendingDown, Minus, ArrowRight, Info, AlertTriangle, CheckCircle, Activity, Calendar } from "lucide-react";
import "./_group.css";

export function Report() {
  const timeline = ["Aug '24", "Jan '25", "Aug '25", "Apr '26"];

  return (
    <div className="trend-spectrum-journey min-h-screen bg-[var(--spectrum-surface)] text-[var(--spectrum-text)] selection:bg-[var(--bot-red)] selection:text-white pb-24">
      {/* Header */}
      <header className="bg-white border-b border-[var(--spectrum-border)] sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <img 
              src="/__mockup/images/brand-bot-logo.png" 
              alt="Brain Omega Test" 
              className="h-8 object-contain"
            />
            <div className="h-6 w-px bg-[var(--spectrum-border)] hidden md:block"></div>
            <span className="font-display font-bold uppercase tracking-widest text-[var(--bot-navy)] hidden md:block">
              Brain Omega Test · Progress
            </span>
          </div>
          <div className="flex items-center gap-4 text-sm text-[var(--bot-slate)]">
            <div className="hidden md:flex flex-col items-end">
              <span className="text-[10px] uppercase tracking-widest font-bold text-[var(--spectrum-muted)]">Patient</span>
              <span className="font-bold text-[var(--bot-navy)]">Sarah Mitchell</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-[var(--bot-navy)] text-white flex items-center justify-center font-display font-bold text-lg">
              SM
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 pt-12 md:pt-20">
        
        {/* Hero Section */}
        <section className="mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--bot-navy)] text-white rounded-full text-xs font-bold uppercase tracking-wider mb-8">
                <TrendingUp className="w-4 h-4 text-[var(--bot-cyan)]" />
                18-Month Journey
              </div>
              
              <h1 className="font-display font-bold text-6xl md:text-7xl lg:text-[5.5rem] leading-[0.9] text-[var(--bot-navy)] uppercase tracking-tight mb-8">
                The Upward <br/> Trajectory.
              </h1>
              
              <p className="text-xl md:text-2xl text-[var(--bot-slate)] leading-relaxed max-w-2xl font-light">
                Over the past 18 months, your Omega-3 Index has climbed from a high-risk 3.8% solidly into the intermediate zone. Your dietary changes are working.
              </p>
            </div>
            
            <div className="lg:col-span-5 relative">
              <div className="bg-white rounded-3xl p-8 border border-[var(--spectrum-border)] shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--bot-cyan)] opacity-10 rounded-full blur-3xl -mr-10 -mt-10"></div>
                
                <h3 className="font-display font-bold text-xl text-[var(--bot-navy)] uppercase mb-6 flex items-center justify-between">
                  <span>Omega-3 Index Growth</span>
                  <span className="text-[var(--bot-cyan)] flex items-center gap-1"><TrendingUp className="w-5 h-5"/> +1.4%</span>
                </h3>
                
                <div className="flex items-end gap-2 h-40 mt-8 relative">
                  {/* Chart background grid */}
                  <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                    <div className="border-b border-dashed border-[var(--spectrum-border)] w-full h-0"></div>
                    <div className="border-b border-dashed border-[var(--spectrum-border)] w-full h-0"></div>
                    <div className="border-b border-solid border-[var(--spectrum-border)] w-full h-0"></div>
                  </div>
                  
                  {/* Bars */}
                  <div className="flex-1 flex flex-col items-center justify-end h-full z-10 group">
                    <div className="w-full bg-[var(--bot-red)] rounded-t-lg transition-all" style={{ height: '38%' }}></div>
                    <div className="text-xs font-bold text-[var(--bot-slate)] mt-3">Aug '24</div>
                    <div className="font-display font-bold text-xl text-[var(--bot-navy)] mt-1">3.8<span className="text-xs">%</span></div>
                  </div>
                  
                  <div className="flex-1 flex flex-col items-center justify-end h-full z-10 group">
                    <div className="w-full bg-[var(--bot-gold)] rounded-t-lg transition-all" style={{ height: '46%' }}></div>
                    <div className="text-xs font-bold text-[var(--bot-slate)] mt-3">Jan '25</div>
                    <div className="font-display font-bold text-xl text-[var(--bot-navy)] mt-1">4.6<span className="text-xs">%</span></div>
                  </div>
                  
                  <div className="flex-1 flex flex-col items-center justify-end h-full z-10 group">
                    <div className="w-full bg-[var(--bot-gold)] rounded-t-lg transition-all" style={{ height: '50%' }}></div>
                    <div className="text-xs font-bold text-[var(--bot-slate)] mt-3">Aug '25</div>
                    <div className="font-display font-bold text-xl text-[var(--bot-navy)] mt-1">5.0<span className="text-xs">%</span></div>
                  </div>
                  
                  <div className="flex-1 flex flex-col items-center justify-end h-full z-10 group">
                    <div className="w-full bg-[var(--bot-gold)] rounded-t-lg transition-all relative" style={{ height: '52%' }}>
                      <div className="absolute -top-3 -right-3 w-6 h-6 bg-white rounded-full shadow-md flex items-center justify-center text-[var(--bot-gold)]">
                        <CheckCircle className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="text-xs font-bold text-[var(--bot-slate)] mt-3">Apr '26</div>
                    <div className="font-display font-bold text-xl text-[var(--bot-navy)] mt-1">5.2<span className="text-xs">%</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Milestone Timeline */}
        <section className="mb-32">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="font-display font-bold text-4xl text-[var(--bot-navy)] uppercase tracking-tight">The Timeline</h2>
            <div className="h-px flex-1 bg-[var(--spectrum-border)]"></div>
          </div>

          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute top-1/2 left-0 w-full h-1 bg-[var(--spectrum-border)] -translate-y-1/2 hidden md:block z-0"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4 relative z-10">
              
              {/* Station 1 */}
              <div className="bg-white rounded-2xl p-6 border border-[var(--spectrum-border)] shadow-sm relative pt-10">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[var(--bot-red)] border-4 border-white shadow-sm"></div>
                <div className="text-center mb-4">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--spectrum-muted)] mb-1">Baseline</div>
                  <div className="font-display font-bold text-2xl text-[var(--bot-navy)]">Aug 2024</div>
                </div>
                <p className="text-sm text-[var(--bot-slate)] text-center pb-4 border-b border-[var(--spectrum-border)]">
                  Starting point with high-risk inflammation levels.
                </p>
                <div className="pt-4 flex justify-between items-center text-sm">
                  <span className="text-[var(--spectrum-muted)] font-medium">Index</span>
                  <span className="font-bold text-[var(--bot-red)]">3.8%</span>
                </div>
              </div>

              {/* Station 2 */}
              <div className="bg-white rounded-2xl p-6 border border-[var(--spectrum-border)] shadow-sm relative pt-10">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[var(--bot-gold)] border-4 border-white shadow-sm"></div>
                <div className="text-center mb-4">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--spectrum-muted)] mb-1">Check-in 1</div>
                  <div className="font-display font-bold text-2xl text-[var(--bot-navy)]">Jan 2025</div>
                </div>
                <p className="text-sm text-[var(--bot-slate)] text-center pb-4 border-b border-[var(--spectrum-border)]">
                  Crossed out of high-risk zone into intermediate.
                </p>
                <div className="pt-4 flex justify-between items-center text-sm">
                  <span className="text-[var(--spectrum-muted)] font-medium">Index</span>
                  <span className="font-bold text-[var(--bot-gold)]">4.6%</span>
                </div>
              </div>

              {/* Station 3 */}
              <div className="bg-white rounded-2xl p-6 border border-[var(--spectrum-border)] shadow-sm relative pt-10">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[var(--bot-gold)] border-4 border-white shadow-sm"></div>
                <div className="text-center mb-4">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--spectrum-muted)] mb-1">Check-in 2</div>
                  <div className="font-display font-bold text-2xl text-[var(--bot-navy)]">Aug 2025</div>
                </div>
                <p className="text-sm text-[var(--bot-slate)] text-center pb-4 border-b border-[var(--spectrum-border)]">
                  Consistent climb. AA/EPA ratio dropped to 9.6.
                </p>
                <div className="pt-4 flex justify-between items-center text-sm">
                  <span className="text-[var(--spectrum-muted)] font-medium">Index</span>
                  <span className="font-bold text-[var(--bot-gold)]">5.0%</span>
                </div>
              </div>

              {/* Station 4 */}
              <div className="bg-[var(--bot-navy)] text-white rounded-2xl p-6 border border-[var(--bot-navy)] shadow-lg relative pt-10 ring-4 ring-[var(--bot-gold)]/20">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[var(--bot-gold)] border-4 border-[var(--bot-navy)] shadow-sm"></div>
                <div className="absolute -top-3 -right-3 w-6 h-6 bg-[var(--bot-gold)] rounded-full flex items-center justify-center animate-pulse">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
                <div className="text-center mb-4">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--bot-gold)] mb-1">Current Status</div>
                  <div className="font-display font-bold text-2xl">Apr 2026</div>
                </div>
                <p className="text-sm text-gray-300 text-center pb-4 border-b border-gray-700">
                  Substantial drop in inflammation. Upward trend continues.
                </p>
                <div className="pt-4 flex justify-between items-center text-sm">
                  <span className="text-gray-400 font-medium">Index</span>
                  <span className="font-bold text-[var(--bot-gold)]">5.2%</span>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Detailed Marker Trends */}
        <section className="mb-32">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="font-display font-bold text-4xl text-[var(--bot-navy)] uppercase tracking-tight">Biomarker Trajectories</h2>
            <div className="h-px flex-1 bg-[var(--spectrum-border)]"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* AA / EPA Ratio Highlight */}
            <div className="lg:col-span-2 bg-gradient-to-br from-white to-[var(--spectrum-surface)] border border-[var(--spectrum-border)] rounded-3xl p-8 md:p-10 flex flex-col md:flex-row gap-10 items-center overflow-hidden relative">
              <div className="absolute top-0 left-0 w-2 h-full bg-[var(--bot-cyan)]"></div>
              
              <div className="flex-1">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--bot-cyan)]/10 text-[var(--bot-cyan)] rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                  <TrendingDown className="w-4 h-4" />
                  Most Improved
                </div>
                <h3 className="font-display font-bold text-4xl text-[var(--bot-navy)] uppercase mb-4">AA / EPA Ratio</h3>
                <p className="text-lg text-[var(--bot-slate)] mb-6 leading-relaxed">
                  Your most dramatic improvement. By simultaneously raising EPA and slightly lowering AA, you have cut your inflammatory ratio nearly in half, dropping from a high of 14.2 down to 8.4.
                </p>
                <div className="flex gap-8 items-end">
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--spectrum-muted)] mb-1">Baseline</div>
                    <div className="font-display font-bold text-4xl text-[var(--bot-red)] line-through opacity-70">14.2</div>
                  </div>
                  <ArrowRight className="w-6 h-6 text-[var(--spectrum-muted)] mb-3" />
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--bot-cyan)] mb-1">Current</div>
                    <div className="font-display font-bold text-5xl text-[var(--bot-navy)]">8.4</div>
                  </div>
                  <div className="mb-2 ml-4">
                    <span className="text-sm font-bold text-[var(--bot-cyan)] px-2 py-1 bg-[var(--bot-cyan)]/10 rounded-md">
                      -5.8
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="w-full md:w-[400px] shrink-0 bg-white rounded-2xl p-6 border border-[var(--spectrum-border)] shadow-sm">
                <TrendChart 
                  values={[14.2, 11.5, 9.6, 8.4]} 
                  timeline={timeline}
                  min={0} max={25}
                  invertGood={true}
                  color="var(--bot-navy)"
                />
              </div>
            </div>

            {/* Other Markers */}
            <TrendCard 
              name="Omega-3 Index"
              description="Long-term indicator of omega-3 status."
              values={[3.8, 4.6, 5.0, 5.2]}
              timeline={timeline}
              unit="%"
              minVal={0} maxVal={12}
              interpretation="A steady climb of 1.4% since baseline. You are consistently adding ~0.4% every six months."
              invertGood={false}
            />

            <TrendCard 
              name="DHA"
              description="Primary structural component of the brain."
              values={[2.4, 2.9, 3.0, 3.1]}
              timeline={timeline}
              unit="%"
              minVal={0} maxVal={8}
              interpretation="DHA improved significantly after your baseline and has stabilized in the adequate zone."
              invertGood={false}
            />

            <TrendCard 
              name="EPA"
              description="Reduces cellular inflammation."
              values={[0.6, 0.9, 1.0, 1.1]}
              timeline={timeline}
              unit="%"
              minVal={0} maxVal={3}
              interpretation="Excellent steady progress. Your consistent upward trend reflects daily adherence."
              invertGood={false}
            />

            <TrendCard 
              name="Omega-3 / Omega-6 Ratio"
              description="Overall balance between O3 and O6."
              values={[0.13, 0.16, 0.16, 0.17]}
              displayValues={["1:7.7", "1:6.2", "1:6.2", "1:5.9"]}
              timeline={timeline}
              unit=""
              minVal={0} maxVal={0.5}
              interpretation="Progress here is slower. You are approaching the acceptable threshold."
              invertGood={false}
            />

            <TrendCard 
              name="Oleic Acid"
              description="Promotes cardiovascular health."
              values={[19.5, 21.2, 23.0, 22.0]}
              timeline={timeline}
              unit="%"
              minVal={0} maxVal={35}
              interpretation="Healthy fluctuation well within the adequate range."
              invertGood={false}
              className="lg:col-span-2"
            />

          </div>
        </section>

        {/* The Next Milestone CTA */}
        <section className="bg-[var(--bot-navy)] text-white rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-x-1/4 translate-y-1/4">
            <svg width="400" height="400" viewBox="0 0 100 100" fill="currentColor">
              <path d="M 10 90 L 50 10 L 90 90 Z" fill="currentColor" />
            </svg>
          </div>
          
          <div className="flex flex-col md:flex-row gap-12 items-center relative z-10">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-[var(--bot-cyan)]/20 flex items-center justify-center text-[var(--bot-cyan)]">
                  <Calendar className="w-6 h-6" />
                </div>
                <h2 className="font-display font-bold text-3xl uppercase tracking-wide">The Next Target</h2>
              </div>
              <p className="text-gray-300 text-lg leading-relaxed mb-8 font-light">
                Push the Omega-3 Index above <strong className="text-white font-bold">8%</strong> to enter the fully cardioprotective range. At your current pace of ~0.5% improvement per test, this is realistic within 2-3 more testing cycles. Stay the course with your current regimen—it is objectively working.
              </p>
            </div>
            
            <div className="bg-white text-[var(--bot-navy)] p-8 rounded-2xl w-full md:w-[320px] shrink-0 text-center shadow-xl">
              <div className="text-[10px] uppercase tracking-widest font-bold text-[var(--spectrum-muted)] mb-2">Recommended Action</div>
              <div className="font-display font-bold text-4xl mb-2">Oct 2026</div>
              <div className="text-sm text-[var(--bot-slate)] mb-6">Maintain regimen and retest in 6 months to verify continued progress.</div>
              <button className="w-full bg-[var(--bot-red)] text-white rounded-xl py-4 font-bold uppercase tracking-wider text-sm hover:bg-red-700 transition-colors shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 active:shadow-md">
                Order Retest Kit
              </button>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="mt-24 border-t border-[var(--spectrum-border)] bg-white">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <Activity className="w-5 h-5 text-[var(--spectrum-muted)]" />
            <p className="text-sm font-bold uppercase tracking-widest text-[var(--spectrum-muted)]">
              Analyzed by Helix Lipid Labs via GC-MS
            </p>
          </div>
          <p className="text-sm font-bold uppercase tracking-widest text-[var(--bot-cyan)] hover:text-[var(--bot-navy)] cursor-pointer transition-colors">
            Questions about your journey?
          </p>
        </div>
      </footer>
    </div>
  );
}

// Mini Trend Chart
function TrendChart({ values, timeline, min, max, invertGood, color }: any) {
  const chartHeight = 120;
  const chartWidth = 300;
  const paddingX = 20;
  const paddingY = 20;
  
  const usableWidth = chartWidth - paddingX * 2;
  const usableHeight = chartHeight - paddingY * 2;

  const getY = (val: number) => {
    const pct = (val - min) / (max - min);
    return chartHeight - paddingY - (pct * usableHeight);
  };

  const getX = (index: number) => {
    return paddingX + (index / (values.length - 1)) * usableWidth;
  };

  const linePath = values.map((val: number, i: number) => {
    return `${i === 0 ? 'M' : 'L'} ${getX(i)} ${getY(val)}`;
  }).join(' ');

  return (
    <div className="w-full h-full relative">
      <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-auto overflow-visible">
        {/* Grid */}
        <line x1={paddingX} y1={getY(max)} x2={chartWidth-paddingX} y2={getY(max)} stroke="var(--spectrum-border)" strokeWidth="1" strokeDasharray="4 4" />
        <line x1={paddingX} y1={getY(min)} x2={chartWidth-paddingX} y2={getY(min)} stroke="var(--spectrum-border)" strokeWidth="1" strokeDasharray="4 4" />
        
        {/* Line */}
        <path d={linePath} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        
        {/* Points */}
        {values.map((val: number, i: number) => (
          <g key={i}>
            <circle 
              cx={getX(i)} 
              cy={getY(val)} 
              r={i === values.length - 1 ? 6 : 4} 
              fill={i === values.length - 1 ? color : "white"} 
              stroke={color} 
              strokeWidth="2" 
            />
          </g>
        ))}
      </svg>
      <div className="flex justify-between mt-2 px-[10px]">
        {timeline.map((t: string, i: number) => (
          <span key={i} className={`text-[10px] font-bold ${i === timeline.length - 1 ? 'text-[var(--bot-navy)]' : 'text-[var(--spectrum-muted)]'}`}>
            {t.split(' ')[0]}
          </span>
        ))}
      </div>
    </div>
  );
}

// Trend Card Component
function TrendCard({ 
  name, 
  description, 
  values, 
  displayValues,
  timeline, 
  unit, 
  minVal, 
  maxVal, 
  interpretation, 
  invertGood,
  className = ""
}: any) {
  
  const latestValue = values[values.length - 1];
  const previousValue = values[values.length - 2];
  const delta = latestValue - previousValue;
  const isPositiveDelta = invertGood ? delta < 0 : delta > 0;
  const isNeutralDelta = Math.abs(delta) < 0.01;
  const deltaStr = Math.abs(delta).toFixed(2).replace(/\.00$/, '');
  const latestDisplay = displayValues ? displayValues[displayValues.length - 1] : latestValue;
  
  return (
    <div className={`bg-white border border-[var(--spectrum-border)] rounded-3xl p-8 hover:shadow-md transition-shadow flex flex-col ${className}`}>
      
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="font-display font-bold text-2xl uppercase text-[var(--bot-navy)] mb-1">{name}</h3>
          <p className="text-sm font-medium text-[var(--spectrum-muted)]">{description}</p>
        </div>
        
        <div className="text-right">
          <div className="font-display font-bold text-4xl text-[var(--bot-navy)] flex items-end justify-end gap-1">
            {latestDisplay}<span className="text-lg text-[var(--bot-slate)] pb-1">{unit}</span>
          </div>
          
          <div className="flex items-center justify-end gap-1 mt-1 font-bold text-xs">
            {isNeutralDelta ? (
              <span className="text-[var(--spectrum-muted)] flex items-center"><Minus className="w-3 h-3 mr-1" /> Stable</span>
            ) : isPositiveDelta ? (
              <span className="text-[var(--bot-cyan)] flex items-center">
                {invertGood ? <TrendingDown className="w-3 h-3 mr-1" /> : <TrendingUp className="w-3 h-3 mr-1" />}
                {deltaStr}{unit}
              </span>
            ) : (
              <span className="text-[var(--bot-red)] flex items-center">
                {invertGood ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                {deltaStr}{unit}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex-1 min-h-[140px] bg-[var(--spectrum-surface)] rounded-xl border border-[var(--spectrum-border)] p-4 mb-6">
        <TrendChart 
          values={values} 
          timeline={timeline}
          min={minVal} 
          max={maxVal}
          invertGood={invertGood}
          color="var(--bot-navy)"
        />
      </div>

      <div className="mt-auto">
        <div className="flex items-start gap-3 bg-[var(--bot-cyan)]/5 p-4 rounded-xl border border-[var(--bot-cyan)]/20">
          <Info className="w-5 h-5 text-[var(--bot-cyan)] shrink-0 mt-0.5" />
          <p className="text-sm text-[var(--bot-slate)] leading-relaxed">
            {interpretation}
          </p>
        </div>
      </div>

    </div>
  );
}
