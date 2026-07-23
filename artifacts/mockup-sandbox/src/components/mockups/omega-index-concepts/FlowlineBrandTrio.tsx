import React, { useEffect, useState } from "react";
import "./FlowlineBrandTrio.css";

const BIOMARKERS = [
  { id: "01", name: "DHA", description: "Primary structural brain fat", color: "#1D2939" }, // Navy
  { id: "02", name: "EPA", description: "Anti-inflammatory signaling", color: "#E61E26" },  // Red
  { id: "03", name: "Omega 3 Index", description: "Total RBC membrane %", color: "#FDBA16" }, // Gold
  { id: "04", name: "AA/EPA Ratio", description: "Cellular balance", color: "#00AEEF" }, // Cyan
  { id: "05", name: "Omega 6/3 Ratio", description: "Systemic potential", color: "#00678F" }, // Dark Cyan
  { id: "06", name: "Oleic Acid", description: "Myelin production", color: "#C58F00" }, // Deep Gold
];

export default function FlowlineBrandTrio() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="fbt-container w-full min-h-[900px] flex items-center justify-center p-8 md:p-12 relative overflow-hidden font-figtree">
      <div className="max-w-[1400px] w-full mx-auto flex flex-col xl:flex-row gap-12 xl:gap-8 items-center xl:items-stretch">
        
        {/* Left Column: Typography */}
        <div className="w-full xl:w-[320px] flex flex-col justify-center flex-shrink-0 z-20">
          <div className="mb-4">
            <span className="font-archivo uppercase tracking-widest text-[10px] font-bold bg-[#1D2939] text-[#F0F4F8] px-3 py-1 rounded-full inline-block">
              Patent Pending
            </span>
          </div>

          <h1 className="font-archivo text-5xl md:text-6xl lg:text-7xl font-bold uppercase leading-[0.9] tracking-tighter mb-6 text-[#1D2939]">
            The Brain <br />
            <span className="text-[#00AEEF]">Omega Index</span>
          </h1>
          
          <p className="text-lg md:text-xl leading-relaxed text-[#1D2939]/80 mb-8 xl:mb-0">
            A single, powerful metric that cuts through the noise. We map the flow of six critical biomarkers to compute a definitive picture of your cellular health.
          </p>
        </div>

        {/* Right Column: Flowline + Spectrum Visualization */}
        <div className="flex-1 w-full relative z-10 hidden md:block h-[530px] my-auto">
          
          {/* 1. Chips Column */}
          <div className="absolute left-0 top-0 bottom-0 w-[280px] z-20">
            {BIOMARKERS.map((marker, idx) => {
              const yPos = idx * 92; // 70px height + 22px gap
              return (
                <div 
                  key={marker.id} 
                  className="fbt-chip absolute w-full h-[70px]"
                  style={{ 
                    top: `${yPos}px`,
                    animationDelay: `${idx * 0.1}s` 
                  }}
                >
                  <div 
                    className="bg-white p-4 rounded-xl flex items-center gap-4 h-full relative overflow-hidden border-2 shadow-sm transition-transform duration-300 hover:translate-x-1"
                    style={{ borderColor: marker.color }}
                  >
                    <span 
                      className="font-archivo text-2xl font-bold opacity-20"
                      style={{ color: marker.color }}
                    >
                      {marker.id}
                    </span>
                    <div className="flex-1 min-w-0 z-10">
                      <h4 className="font-archivo text-sm font-bold uppercase tracking-tight text-[#1D2939] truncate">{marker.name}</h4>
                      <p className="text-[11px] text-[#1D2939]/60 truncate leading-tight mt-0.5">{marker.description}</p>
                    </div>
                    {/* Inner glowing dot */}
                    <div className="w-2 h-2 rounded-full z-10" style={{ backgroundColor: marker.color, boxShadow: `0 0 8px ${marker.color}` }} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* 2. SVG Flow Lines */}
          <div className="absolute left-[280px] right-[60.8px] top-0 bottom-0 z-10 pointer-events-none">
            {mounted && (
              <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 530">
                <defs>
                  {BIOMARKERS.map(marker => (
                    <linearGradient key={`grad-${marker.id}`} id={`grad-${marker.id}`} x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor={marker.color} stopOpacity="0" />
                      <stop offset="10%" stopColor={marker.color} stopOpacity="1" />
                      <stop offset="90%" stopColor={marker.color} stopOpacity="1" />
                      <stop offset="100%" stopColor={marker.color} stopOpacity="0" />
                    </linearGradient>
                  ))}
                </defs>
                
                {BIOMARKERS.map((marker, idx) => {
                  const y = idx * 92 + 35; // Center of each chip
                  const targetY = 265; // Exact center of the 530px container
                  // We add a slight straight segment at the start (0 to 10) and end (90 to 100)
                  // and a smooth bezier in between to make it look elegant.
                  const pathD = `M 0,${y} L 10,${y} C 50,${y} 50,${targetY} 90,${targetY} L 100,${targetY}`;
                  
                  return (
                    <g key={`flow-${marker.id}`}>
                      {/* Base line */}
                      <path 
                        d={pathD} 
                        fill="none" 
                        stroke={marker.color} 
                        strokeWidth="2" 
                        opacity="0.25"
                        vectorEffect="non-scaling-stroke"
                      />
                      {/* Traveling highlight */}
                      <path 
                        d={pathD} 
                        fill="none" 
                        stroke={marker.color} 
                        strokeWidth="3" 
                        pathLength="100"
                        strokeDasharray="20 100"
                        className="fbt-traveling-dash"
                        style={{ animationDelay: `${idx * 0.4}s` }}
                        vectorEffect="non-scaling-stroke"
                        strokeLinecap="round"
                      />
                    </g>
                  );
                })}
                
              </svg>
            )}
          </div>

          {/* 3. Spectrum Bar Column */}
          <div className="absolute right-0 top-0 bottom-0 w-[380px] z-20 pointer-events-none">
            
            {/* Text header positioned nicely above the bar */}
            <div className="absolute bottom-[calc(50%+40px)] left-0 w-full fbt-fade-in pointer-events-auto">
              <div className="text-xs font-bold text-[#1D2939]/50 uppercase tracking-widest mb-2">Composite Score</div>
              <div className="font-archivo text-3xl font-bold uppercase tracking-tight text-[#1D2939]">Brain Omega Index</div>
            </div>

            {/* Center aligned spectrum graphic */}
            <div className="absolute top-[265px] -translate-y-1/2 left-0 w-full pointer-events-auto">
              
              {/* Tier Labels */}
              <div className="flex justify-between items-end mb-3 font-archivo uppercase font-bold tracking-wider text-[10px]">
                <div className="text-[#E61E26] w-[45%] pr-2 leading-tight">Needs<br/>Attention</div>
                <div className="text-[#FDBA16] w-[35%] px-1 leading-tight text-center">Building</div>
                <div className="text-[#00AEEF] w-[20%] pl-2 leading-tight text-right">Optimal</div>
              </div>
              
              {/* Horizontal Bar */}
              <div className="relative h-[12px] w-full flex rounded-full overflow-hidden shadow-inner bg-white border border-[#1D2939]/5">
                <div className="h-full w-[45%] bg-[#E61E26]"></div>
                <div className="h-full w-[35%] bg-[#FDBA16]"></div>
                <div className="h-full w-[20%] bg-[#00AEEF]"></div>
              </div>

              {/* Number Scale */}
              <div className="flex justify-between items-start mt-3 font-figtree font-bold text-[#1D2939]/40 text-[10px]">
                <span>0</span>
                <span className="absolute left-[45%] transform -translate-x-1/2">45</span>
                <span className="absolute left-[80%] transform -translate-x-1/2">80</span>
                <span>100</span>
              </div>

              {/* Animated Marker at 84% */}
              {/* Note: Spectrum width is 380px. 84% of 380px = 319.2px. 
                  380 - 319.2 = 60.8px from right. 
                  This matches exactly the SVG's right coordinate. */}
              <div className="absolute top-[28px] bottom-0 w-full pointer-events-none fbt-marker-container">
                <div className="absolute top-0 w-[2px] h-10 bg-[#1D2939] -translate-y-3 -translate-x-1/2 rounded-full z-10" />
                <div className="absolute top-7 left-0 transform -translate-x-1/2 w-[60px] h-[60px] bg-white rounded-full border-[4px] border-[#00AEEF] flex items-center justify-center shadow-lg z-20 fbt-pulse-marker">
                  <span className="font-archivo font-black text-[#1D2939] text-[22px] leading-none">84</span>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* Mobile Layout (Stacked) */}
        <div className="flex md:hidden flex-col gap-10 w-full mt-4">
          <div className="w-full flex flex-col gap-3">
            <div className="text-xs font-bold text-[#1D2939]/50 uppercase tracking-widest mb-1">Raw Biomarkers</div>
            {BIOMARKERS.map((marker, idx) => (
              <div 
                key={`mob-${marker.id}`} 
                className="bg-white p-4 rounded-xl flex items-center gap-4 relative overflow-hidden border-2 shadow-sm"
                style={{ borderColor: marker.color }}
              >
                <span className="font-archivo text-2xl font-bold opacity-20" style={{ color: marker.color }}>{marker.id}</span>
                <div className="flex-1 min-w-0">
                  <h4 className="font-archivo text-sm font-bold uppercase tracking-tight text-[#1D2939] truncate">{marker.name}</h4>
                  <p className="text-[11px] text-[#1D2939]/60 truncate leading-tight mt-0.5">{marker.description}</p>
                </div>
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: marker.color }} />
              </div>
            ))}
          </div>

          <div className="w-full flex justify-center">
            <div className="h-10 w-px border-l-2 border-dashed border-[#1D2939]/20" />
          </div>

          <div className="w-full flex flex-col items-center">
            <div className="text-center mb-8">
              <div className="text-xs font-bold text-[#1D2939]/50 uppercase tracking-widest mb-2">Composite Score</div>
              <div className="font-archivo text-3xl font-bold uppercase tracking-tight text-[#1D2939]">Brain Omega Index</div>
            </div>

            <div className="relative w-full max-w-sm">
              <div className="flex justify-between items-end mb-3 font-archivo uppercase font-bold tracking-wider text-[10px]">
                <div className="text-[#E61E26] w-[45%] pr-2 leading-tight">Needs<br/>Attention</div>
                <div className="text-[#FDBA16] w-[35%] px-1 leading-tight text-center">Building</div>
                <div className="text-[#00AEEF] w-[20%] pl-2 leading-tight text-right">Optimal</div>
              </div>
              
              <div className="relative h-[12px] w-full flex rounded-full overflow-hidden shadow-inner bg-white border border-[#1D2939]/5">
                <div className="h-full w-[45%] bg-[#E61E26]"></div>
                <div className="h-full w-[35%] bg-[#FDBA16]"></div>
                <div className="h-full w-[20%] bg-[#00AEEF]"></div>
              </div>

              <div className="flex justify-between items-start mt-3 font-figtree font-bold text-[#1D2939]/40 text-[10px]">
                <span>0</span>
                <span className="absolute left-[45%] transform -translate-x-1/2">45</span>
                <span className="absolute left-[80%] transform -translate-x-1/2">80</span>
                <span>100</span>
              </div>

              <div className="absolute top-[28px] bottom-0 w-full pointer-events-none fbt-marker-container">
                <div className="absolute top-0 w-[2px] h-10 bg-[#1D2939] -translate-y-3 -translate-x-1/2 rounded-full z-10" />
                <div className="absolute top-7 left-0 transform -translate-x-1/2 w-[60px] h-[60px] bg-white rounded-full border-[4px] border-[#00AEEF] flex items-center justify-center shadow-lg z-20 fbt-pulse-marker">
                  <span className="font-archivo font-black text-[#1D2939] text-[22px] leading-none">84</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
