import React from "react";
import { Brain, Activity, Info, Beaker, TrendingUp, TrendingDown, Minus, CalendarClock } from "lucide-react";

// Google fonts wrapper
const Fonts = () => (
  <style dangerouslySetInnerHTML={{__html: `
    @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400..700;1,400..700&family=Plus+Jakarta+Sans:wght@300..800&display=swap');
    
    .font-serif {
      font-family: 'Lora', serif;
    }
    .font-sans {
      font-family: 'Plus Jakarta Sans', sans-serif;
    }
  `}} />
);

export function History() {
  const timeline = ["Aug '24", "Jan '25", "Aug '25", "Apr '26"];

  return (
    <div className="min-h-screen bg-[#F9F7F4] text-[#1D2B36] font-sans selection:bg-[#2B5A5C] selection:text-white">
      <Fonts />
      
      {/* Top Accent Bar */}
      <div className="h-2 w-full bg-gradient-to-r from-[#2B5A5C] via-[#4A8B8C] to-[#E9B872]"></div>

      <div className="max-w-4xl mx-auto px-6 py-12 md:px-12 md:py-16">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Brain className="w-8 h-8 text-[#2B5A5C]" />
              <span className="font-serif text-xl tracking-tight text-[#2B5A5C] font-semibold">Helix Lipid Labs</span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl text-[#1D2B36] font-medium mb-4">
              Your Progress Over Time
            </h1>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 text-sm text-[#4A5D6B]">
              <div>
                <span className="uppercase tracking-wider text-xs font-semibold block mb-1">Patient</span>
                <span className="text-base text-[#1D2B36]">Sarah Mitchell</span>
              </div>
              <div>
                <span className="uppercase tracking-wider text-xs font-semibold block mb-1">Timeline</span>
                <span className="text-base text-[#1D2B36]">August 2024 — April 2026</span>
              </div>
              <div>
                <span className="uppercase tracking-wider text-xs font-semibold block mb-1">Tests on File</span>
                <span className="text-base text-[#1D2B36]">4 Complete</span>
              </div>
            </div>
          </div>
          
          {/* Overall Trend Summary Pill */}
          <div className="bg-white p-6 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#E8E2D9] max-w-sm w-full md:w-auto">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-full border-4 border-[#4A8B8C] bg-[#F2F7F7] flex items-center justify-center shrink-0">
                <TrendingUp className="w-7 h-7 text-[#2B5A5C]" strokeWidth={2.5} />
              </div>
              <div>
                <h3 className="font-sans font-semibold text-lg text-[#1D2B36] mb-1">Upward Trajectory</h3>
                <p className="text-sm text-[#4A5D6B] leading-relaxed">
                  Consistent improvement across primary markers since your baseline test.
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Hero Summary Panel */}
        <section className="mb-12 bg-[#2B5A5C] text-white rounded-3xl p-8 md:p-10 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
            <svg width="400" height="400" viewBox="0 0 100 100" fill="currentColor">
              <path d="M 10 50 Q 25 25 50 50 T 90 50" stroke="currentColor" strokeWidth="8" fill="none" strokeLinecap="round" />
            </svg>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl mb-4 relative z-10">Your 18-Month Journey</h2>
          <p className="text-[#E0EBEB] text-lg leading-relaxed max-w-3xl relative z-10 font-light">
            Over the past 18 months, your Omega-3 Index has climbed from a high-risk 3.8% solidly into the intermediate zone, and your AA/EPA inflammatory ratio has dropped substantially from 14.2 down to 8.4. You're on a clear upward trajectory — your dietary changes are working. The next milestone is breaking past the 8% Omega-3 Index threshold into the optimal cardioprotective range.
          </p>
        </section>

        {/* Headline Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
          <div className="bg-white rounded-2xl p-5 border border-[#E8E2D9] shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#EBF3F3] text-[#2B5A5C] flex items-center justify-center shrink-0">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-wider font-semibold text-[#7D8C97] mb-1">Omega-3 Index</div>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-serif font-medium text-[#1D2B36]">+1.4%</span>
                <span className="text-sm text-[#4A5D6B]">since baseline</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl p-5 border border-[#E8E2D9] shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#EBF3F3] text-[#2B5A5C] flex items-center justify-center shrink-0">
              <TrendingDown className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-wider font-semibold text-[#7D8C97] mb-1">AA/EPA Ratio</div>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-serif font-medium text-[#1D2B36]">−5.8</span>
                <span className="text-sm text-[#4A5D6B]">less inflammation</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#E8E2D9] shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#F9F7F4] text-[#4A5D6B] flex items-center justify-center shrink-0">
              <CalendarClock className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-wider font-semibold text-[#7D8C97] mb-1">Testing Velocity</div>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-serif font-medium text-[#1D2B36]">~6 mo</span>
                <span className="text-sm text-[#4A5D6B]">avg between tests</span>
              </div>
            </div>
          </div>
        </div>

        {/* The Markers Trends */}
        <div className="mb-16">
          <h2 className="font-serif text-3xl text-[#1D2B36] mb-8 border-b border-[#E8E2D9] pb-4">Marker Trends</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            
            <TrendCard 
              name="Omega-3 Index"
              description="Long-term indicator of omega-3 status."
              values={[3.8, 4.6, 5.0, 5.2]}
              timeline={timeline}
              unit="%"
              minVal={0} maxVal={12}
              zones={[
                { label: "High Risk", min: 0, max: 4, color: "#D97762" },
                { label: "Intermediate", min: 4, max: 8, color: "#E9B872" },
                { label: "Optimal", min: 8, max: 12, color: "#4A8B8C" }
              ]}
              interpretation="A steady climb of 1.4% since baseline. You crossed out of the high-risk zone by your second test and are consistently adding ~0.4% every six months."
              invertGood={false}
            />

            <TrendCard 
              name="DHA"
              description="Primary structural component of the brain."
              values={[2.4, 2.9, 3.0, 3.1]}
              timeline={timeline}
              unit="%"
              minVal={0} maxVal={8}
              zones={[
                { label: "Low", min: 0, max: 2.7, color: "#D97762" },
                { label: "Adequate", min: 2.7, max: 4.5, color: "#E9B872" },
                { label: "Optimal", min: 4.5, max: 8, color: "#4A8B8C" }
              ]}
              interpretation="DHA improved significantly after your baseline and has stabilized in the adequate zone. Pushing this further will require direct marine sources."
              invertGood={false}
            />

            <TrendCard 
              name="EPA"
              description="Reduces cellular inflammation."
              values={[0.6, 0.9, 1.0, 1.1]}
              timeline={timeline}
              unit="%"
              minVal={0} maxVal={3}
              zones={[
                { label: "Low", min: 0, max: 0.5, color: "#D97762" },
                { label: "Adequate", min: 0.5, max: 1.5, color: "#E9B872" },
                { label: "Optimal", min: 1.5, max: 3.0, color: "#4A8B8C" }
              ]}
              interpretation="Excellent steady progress. EPA responds fastest to supplementation, and your consistent upward trend reflects daily adherence."
              invertGood={false}
            />

            <TrendCard 
              name="AA / EPA Ratio"
              description="Balance of pro- vs anti-inflammatory markers."
              values={[14.2, 11.5, 9.6, 8.4]}
              timeline={timeline}
              unit=""
              minVal={0} maxVal={25}
              zones={[
                { label: "Optimal", min: 0, max: 3, color: "#4A8B8C" },
                { label: "Moderate", min: 3, max: 15, color: "#E9B872" },
                { label: "High", min: 15, max: 25, color: "#D97762" }
              ]}
              interpretation="Your most dramatic improvement. By simultaneously raising EPA and slightly lowering AA, you have cut your inflammatory ratio nearly in half."
              invertGood={true}
            />

            <TrendCard 
              name="Omega-3 / Omega-6 Ratio"
              description="Overall balance between O3 and O6."
              values={[0.13, 0.16, 0.16, 0.17]}
              displayValues={["1:7.7", "1:6.2", "1:6.2", "1:5.9"]}
              timeline={timeline}
              unit=""
              minVal={0} maxVal={0.5}
              zones={[
                { label: "Poor", min: 0, max: 0.20, color: "#D97762" },
                { label: "Acceptable", min: 0.20, max: 0.25, color: "#E9B872" },
                { label: "Optimal", min: 0.25, max: 0.5, color: "#4A8B8C" }
              ]}
              interpretation="Progress here is slower, typical of broad dietary shifts. You are approaching the acceptable threshold as you continue to displace seed oils."
              invertGood={false}
            />

            <TrendCard 
              name="Oleic Acid"
              description="Promotes cardiovascular health."
              values={[19.5, 21.2, 23.0, 22.0]}
              timeline={timeline}
              unit="%"
              minVal={0} maxVal={35}
              zones={[
                { label: "Low", min: 0, max: 15, color: "#D97762" },
                { label: "Adequate", min: 15, max: 25, color: "#4A8B8C" },
                { label: "High", min: 25, max: 35, color: "#E9B872" }
              ]}
              interpretation="Healthy fluctuation well within the adequate range. Your olive oil and monounsaturated fat consumption remains consistent and protective."
              invertGood={false}
            />

          </div>
        </div>

        {/* Synthesis / Next milestone */}
        <section className="bg-white rounded-3xl p-8 md:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#E8E2D9] mb-16">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <Activity className="w-6 h-6 text-[#2B5A5C]" />
                <h2 className="font-serif text-2xl text-[#1D2B36]">Your Next Milestone</h2>
              </div>
              <p className="text-[#4A5D6B] text-lg leading-relaxed mb-6">
                Push the Omega-3 Index above 8% to enter the fully cardioprotective range. At your current pace of ~0.5% improvement per test, this is realistic within 2-3 more testing cycles. Stay the course with your current regimen—it is objectively working.
              </p>
            </div>
            
            <div className="bg-[#F9F7F4] p-6 rounded-2xl md:min-w-[280px] shrink-0 border border-[#E8E2D9]">
              <div className="text-xs uppercase tracking-wider font-semibold text-[#7D8C97] mb-2">Recommended Action</div>
              <div className="font-serif text-xl text-[#1D2B36] font-medium mb-1">Next Test: Oct 2026</div>
              <div className="text-sm text-[#4A5D6B] mb-4">Maintain regimen and retest in 6 months to verify continued progress.</div>
              <button className="w-full bg-[#2B5A5C] text-white rounded-xl py-3 text-sm font-medium hover:bg-[#1D2B36] transition-colors">
                Order Retest Kit
              </button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-[#E8E2D9] pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-[#7D8C97]">
          <div className="flex items-center gap-2">
            <Beaker className="w-5 h-5" />
            <span>Analyzed by Helix Lipid Labs via Gas Chromatography-Mass Spectrometry (GC-MS).</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#2B5A5C] transition-colors underline underline-offset-4 decoration-[#E8E2D9]">Questions about your results?</a>
            <a href="#" className="hover:text-[#2B5A5C] transition-colors underline underline-offset-4 decoration-[#E8E2D9]">Download PDF</a>
          </div>
        </footer>

      </div>
    </div>
  );
}

// Custom SVG Chart Trend Card Component
function TrendCard({ 
  name, 
  description, 
  values, 
  displayValues,
  timeline, 
  unit, 
  zones, 
  minVal, 
  maxVal, 
  interpretation, 
  invertGood 
}: any) {
  
  const latestValue = values[values.length - 1];
  const previousValue = values[values.length - 2];
  const delta = latestValue - previousValue;
  const isPositiveDelta = invertGood ? delta < 0 : delta > 0;
  const isNeutralDelta = Math.abs(delta) < 0.01;
  const deltaStr = Math.abs(delta).toFixed(2).replace(/\.00$/, '');
  const latestDisplay = displayValues ? displayValues[displayValues.length - 1] : latestValue;
  
  // Chart dimensions & logic
  const chartWidth = 400;
  const chartHeight = 160;
  const paddingX = 30;
  const paddingY = 20;
  const usableWidth = chartWidth - paddingX * 2;
  const usableHeight = chartHeight - paddingY * 2;

  // Map value to Y coordinate (inverted Y axis in SVG)
  const getY = (val: number) => {
    const pct = (val - minVal) / (maxVal - minVal);
    const clampedPct = Math.max(0, Math.min(1, pct));
    return chartHeight - paddingY - (clampedPct * usableHeight);
  };

  // Map index to X coordinate
  const getX = (index: number) => {
    return paddingX + (index / (values.length - 1)) * usableWidth;
  };

  // Generate SVG Path
  const linePath = values.map((val: number, i: number) => {
    const x = getX(i);
    const y = getY(val);
    return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
  }).join(' ');

  // Build a vertical gradient from the zone colors so the health ranges read as
  // a smooth poor -> optimal color gradient behind the line.
  const gradId = `histgrad-${String(name).replace(/[^a-zA-Z0-9]/g, '')}`;
  const gradStops = [
    ...zones.map((z: any) => ({ v: z.min, color: z.color })),
    { v: zones[zones.length - 1].max, color: zones[zones.length - 1].color },
  ].sort((a, b) => b.v - a.v);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-[0_2px_10px_rgb(0,0,0,0.02)] border border-[#E8E2D9] flex flex-col transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
      
      {/* Header */}
      <div className="mb-4">
        <h3 className="font-serif text-lg font-medium text-[#1D2B36] mb-1">{name}</h3>
        <p className="text-xs text-[#7D8C97]">{description}</p>
      </div>

      {/* Values & Delta */}
      <div className="flex items-end gap-3 mb-6">
        <div className="text-3xl font-serif text-[#1D2B36] font-medium tracking-tight">
          {latestDisplay}<span className="text-base text-[#4A5D6B] font-sans ml-1">{unit}</span>
        </div>
        <div className="pb-1 flex items-center gap-1 text-sm font-medium">
          {isNeutralDelta ? (
            <span className="text-[#4A5D6B] flex items-center"><Minus className="w-3.5 h-3.5 mr-0.5" /> Stable</span>
          ) : isPositiveDelta ? (
            <span className="text-[#4A8B8C] flex items-center">
              {invertGood ? <TrendingDown className="w-3.5 h-3.5 mr-0.5" /> : <TrendingUp className="w-3.5 h-3.5 mr-0.5" />}
              {deltaStr}{unit}
            </span>
          ) : (
            <span className="text-[#D97762] flex items-center">
              {invertGood ? <TrendingUp className="w-3.5 h-3.5 mr-0.5" /> : <TrendingDown className="w-3.5 h-3.5 mr-0.5" />}
              {deltaStr}{unit}
            </span>
          )}
          <span className="text-[#7D8C97] font-normal text-xs ml-1">vs last test</span>
        </div>
      </div>

      {/* Custom SVG Line Chart */}
      <div className="w-full bg-[#FDFCFB] border border-[#F0ECE6] rounded-xl overflow-hidden mb-6 relative">
        <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-auto overflow-visible">
          
          {/* Background Range Gradient */}
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              {gradStops.map((s, i) => (
                <stop
                  key={i}
                  offset={`${(((maxVal - s.v) / (maxVal - minVal)) * 100).toFixed(1)}%`}
                  stopColor={s.color}
                />
              ))}
            </linearGradient>
          </defs>
          <rect x="0" y="0" width={chartWidth} height={chartHeight} fill={`url(#${gradId})`} opacity="0.22" />

          {/* Grid lines & Zone labels (Optional minimal lines) */}
          {zones.map((zone: any, i: number) => {
            const yLabel = getY(zone.max) + 12; // slight offset
            // Don't draw label for the absolute top if it overflows
            if (zone.max >= maxVal) return null;
            return (
              <g key={`grid-${i}`}>
                <line x1="0" y1={getY(zone.max)} x2={chartWidth} y2={getY(zone.max)} stroke="#E8E2D9" strokeWidth="1" strokeDasharray="4 4" />
                <text x="6" y={yLabel} fill="#A3AEB5" fontSize="9" fontFamily="sans-serif" fontWeight="600" letterSpacing="0.5">{zone.label}</text>
              </g>
            );
          })}

          {/* The Data Line */}
          <path d={linePath} fill="none" stroke="#1D2B36" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

          {/* The Data Points */}
          {values.map((val: number, i: number) => {
            const x = getX(i);
            const y = getY(val);
            const isLast = i === values.length - 1;
            const displayVal = displayValues ? displayValues[i] : val;
            
            return (
              <g key={`pt-${i}`}>
                {isLast && (
                  <circle cx={x} cy={y} r="8" fill="#4A8B8C" opacity="0.2" />
                )}
                <circle 
                  cx={x} 
                  cy={y} 
                  r={isLast ? "4.5" : "3.5"} 
                  fill={isLast ? "#2B5A5C" : "#F9F7F4"} 
                  stroke={isLast ? "#2B5A5C" : "#1D2B36"} 
                  strokeWidth="2" 
                />
                <text 
                  x={x} 
                  y={y - 12} 
                  fill={isLast ? "#1D2B36" : "#7D8C97"} 
                  fontSize="11" 
                  fontFamily="sans-serif" 
                  fontWeight={isLast ? "700" : "500"} 
                  textAnchor="middle"
                >
                  {displayVal}
                </text>
              </g>
            );
          })}

          {/* X Axis Labels */}
          {timeline.map((date: string, i: number) => {
            const x = getX(i);
            return (
              <text key={`x-${i}`} x={x} y={chartHeight - 4} fill="#7D8C97" fontSize="10" fontFamily="sans-serif" textAnchor="middle">
                {date}
              </text>
            );
          })}
        </svg>
      </div>

      {/* Interpretation */}
      <div className="mt-auto bg-[#F9F7F4] p-4 rounded-xl">
        <h4 className="text-[10px] uppercase tracking-wider font-semibold text-[#7D8C97] mb-1.5 flex items-center gap-1">
          <Info className="w-3 h-3" /> Your Trend
        </h4>
        <p className="text-sm text-[#4A5D6B] leading-relaxed">
          {interpretation}
        </p>
      </div>

    </div>
  );
}
