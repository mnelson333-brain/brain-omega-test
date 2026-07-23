import React from "react";
import "./FlowlinePulseDots.css";

const BIOMARKERS = [
  { id: "01", name: "DHA", description: "Primary structural brain fat", color: "#00AEEF", delay: 0, y: 5.83 },
  { id: "02", name: "EPA", description: "Anti-inflammatory signaling", color: "#4A90E2", delay: 0.5, y: 23.5 },
  { id: "03", name: "Omega 3 Index", description: "Total RBC membrane %", color: "#7B61FF", delay: 1.0, y: 41.17 },
  { id: "04", name: "AA/EPA Ratio", description: "Cellular balance", color: "#E61E26", delay: 1.5, y: 58.83 },
  { id: "05", name: "Omega 6/3", description: "Systemic potential", color: "#FDBA16", delay: 2.0, y: 76.5 },
  { id: "06", name: "Oleic Acid", description: "Myelin production", color: "#00C48C", delay: 2.5, y: 94.17 },
];

export default function FlowlinePulseDots() {
  return (
    <section className="hyb-pulse-container w-full min-h-[900px] flex items-center justify-center p-8 md:p-12 relative overflow-hidden font-figtree">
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
        <div className="flex-1 w-full flex flex-col lg:flex-row items-center justify-between relative h-auto lg:h-[600px] z-10 gap-8 lg:gap-0 mt-8 xl:mt-0">
          
          {/* 1. Chips Column */}
          <div className="w-full lg:w-[280px] lg:h-full flex flex-col justify-between gap-3 lg:gap-0 z-20 relative">
            <div className="text-xs font-bold text-[#1D2939]/50 uppercase tracking-widest mb-2 lg:mb-0 lg:absolute lg:top-[-30px] lg:left-0">Raw Biomarkers</div>
            {BIOMARKERS.map((marker) => (
              <div key={marker.id} className="chip-item relative">
                <div 
                  className="chip-card bg-white p-3 lg:p-4 rounded-xl shadow-sm flex items-center gap-4 relative z-20 h-[70px] border-2"
                  style={{ borderColor: marker.color }}
                >
                  <span className="font-archivo text-2xl font-bold text-[#1D2939]/20">{marker.id}</span>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-archivo text-sm font-bold uppercase tracking-tight text-[#1D2939] truncate">{marker.name}</h4>
                    <p className="text-[11px] text-[#1D2939]/60 truncate leading-tight mt-0.5">{marker.description}</p>
                  </div>
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: marker.color }} />
                </div>
              </div>
            ))}
          </div>

          {/* 2. SVG Flow Lines */}
          <div className="hidden lg:block absolute left-[280px] top-0 bottom-0 z-10" style={{ right: '60.8px' }}>
            <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
              <defs>
                {BIOMARKERS.map(m => (
                  <path key={`def-${m.id}`} id={`path-${m.id}`} d={`M 0,${m.y} C 40,${m.y} 60,50 100,50`} />
                ))}
              </defs>
              {BIOMARKERS.map((m) => (
                <g key={m.id}>
                  {/* Subtle static guide path */}
                  <path d={`M 0,${m.y} C 40,${m.y} 60,50 100,50`} stroke="rgba(29, 41, 57, 0.08)" strokeWidth="1.5" fill="none" />
                  
                  {/* Pulse Dot 1 */}
                  <circle r="1.2" fill={m.color}>
                    <animateMotion dur="6s" repeatCount="indefinite" begin={`${m.delay}s`}>
                      <mpath href={`#path-${m.id}`} />
                    </animateMotion>
                    <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.05;0.95;1" dur="6s" repeatCount="indefinite" begin={`${m.delay}s`} />
                  </circle>

                  {/* Pulse Dot 2 */}
                  <circle r="1.2" fill={m.color}>
                    <animateMotion dur="6s" repeatCount="indefinite" begin={`${m.delay + 3}s`}>
                      <mpath href={`#path-${m.id}`} />
                    </animateMotion>
                    <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.05;0.95;1" dur="6s" repeatCount="indefinite" begin={`${m.delay + 3}s`} />
                  </circle>
                </g>
              ))}
            </svg>
          </div>

          {/* Mobile connecting line */}
          <div className="block lg:hidden h-8 w-px border-l-2 border-dashed border-[#00AEEF]" />

          {/* 3. Spectrum Bar Column */}
          <div className="w-full lg:w-[380px] lg:h-full relative z-20">
            
            {/* Desktop Precise Layout */}
            <div className="hidden lg:block absolute inset-0 pointer-events-none fade-in-delayed">
              
              {/* Text Above */}
              <div className="absolute bottom-[calc(100%-300px+32px)] left-0 right-0 pointer-events-auto">
                <div className="text-left mb-6">
                  <div className="text-xs font-bold text-[#1D2939]/50 uppercase tracking-widest mb-2">Composite Score</div>
                  <div className="font-archivo text-3xl font-bold uppercase tracking-tight text-[#1D2939]">Brain Omega Index</div>
                </div>
                <div className="flex justify-between items-end mb-3 font-archivo uppercase font-bold tracking-wider text-[10px] lg:text-xs">
                  <div className="text-[#E61E26] w-[45%] pr-2 leading-tight">Needs<br/>Attention</div>
                  <div className="text-[#FDBA16] w-[35%] px-1 leading-tight text-center">Building</div>
                  <div className="text-[#00AEEF] w-[20%] pl-2 leading-tight text-right">Optimal</div>
                </div>
              </div>

              {/* Spectrum Bar (Centered exactly at Y=300px) */}
              <div className="absolute top-[300px] -translate-y-1/2 left-0 right-0 h-4 rounded-full overflow-hidden bg-white shadow-inner pointer-events-auto">
                <div className="h-full w-[45%] bg-[#E61E26] opacity-90 float-left" />
                <div className="h-full w-[35%] bg-[#FDBA16] opacity-90 float-left" />
                <div className="h-full w-[20%] bg-[#00AEEF] opacity-90 float-left" />
              </div>

              {/* Top indicator pin */}
              <div className="absolute top-[300px] left-[84%] w-[2px] h-8 bg-[#1D2939] -translate-x-1/2 -translate-y-[32px] rounded-full z-10 pointer-events-auto" />

              {/* Marker (Centered exactly at Y=300px, X=84%) */}
              <div className="absolute top-[300px] left-[84%] -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-white rounded-full border-4 border-[#00AEEF] flex items-center justify-center shadow-xl z-20 marker-pulse-sync pointer-events-auto">
                <span className="font-archivo font-bold text-[#1D2939] text-xl leading-none">84</span>
              </div>

              {/* Text Below */}
              <div className="absolute top-[calc(300px+16px)] left-0 right-0 pointer-events-auto">
                <div className="flex justify-between items-start mt-2 font-figtree font-medium text-[#1D2939]/40 text-[10px]">
                  <span>0</span>
                  <span className="absolute left-[45%] transform -translate-x-1/2">45</span>
                  <span className="absolute left-[80%] transform -translate-x-1/2">80</span>
                  <span>100</span>
                </div>
              </div>
            </div>

            {/* Mobile Standard Layout */}
            <div className="block lg:hidden w-full max-w-sm mx-auto fade-in-delayed text-center md:text-left">
              <div className="mb-8">
                <div className="text-xs font-bold text-[#1D2939]/50 uppercase tracking-widest mb-2">Composite Score</div>
                <div className="font-archivo text-3xl font-bold uppercase tracking-tight text-[#1D2939]">Brain Omega Index</div>
              </div>
              <div className="relative w-full">
                <div className="flex justify-between items-end mb-3 font-archivo uppercase font-bold tracking-wider text-[10px]">
                  <div className="text-[#E61E26] w-[45%] pr-2 leading-tight text-left">Needs<br/>Attention</div>
                  <div className="text-[#FDBA16] w-[35%] px-1 leading-tight text-center">Building</div>
                  <div className="text-[#00AEEF] w-[20%] pl-2 leading-tight text-right">Optimal</div>
                </div>
                <div className="relative h-4 w-full flex rounded-full overflow-hidden shadow-inner bg-white">
                  <div className="h-full w-[45%] bg-[#E61E26] opacity-90" />
                  <div className="h-full w-[35%] bg-[#FDBA16] opacity-90" />
                  <div className="h-full w-[20%] bg-[#00AEEF] opacity-90" />
                </div>
                <div className="flex justify-between items-start mt-2 font-figtree font-medium text-[#1D2939]/40 text-[10px]">
                  <span>0</span>
                  <span className="absolute left-[45%] transform -translate-x-1/2">45</span>
                  <span className="absolute left-[80%] transform -translate-x-1/2">80</span>
                  <span>100</span>
                </div>
                <div className="absolute top-[28px] bottom-0 w-full pointer-events-none relative h-16">
                  <div className="absolute top-0 w-[2px] h-8 bg-[#1D2939] -translate-y-2 -translate-x-1/2 rounded-full z-10" style={{ left: '84%' }} />
                  <div className="absolute top-6 transform -translate-x-1/2 w-14 h-14 bg-white rounded-full border-4 border-[#00AEEF] flex items-center justify-center shadow-xl z-20 marker-pulse-sync" style={{ left: '84%' }}>
                    <span className="font-archivo font-bold text-[#1D2939] text-xl leading-none">84</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
