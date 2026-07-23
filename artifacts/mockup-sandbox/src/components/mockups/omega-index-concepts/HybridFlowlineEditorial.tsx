import React from "react";
import "./HybridFlowlineEditorial.css";

const BIOMARKERS = [
  { id: "01", name: "DHA", description: "Primary structural brain fat" },
  { id: "02", name: "EPA", description: "Anti-inflammatory signaling" },
  { id: "03", name: "Omega 3 Index", description: "Total RBC membrane %" },
  { id: "04", name: "AA/EPA Ratio", description: "Cellular balance" },
  { id: "05", name: "Omega 6/3", description: "Systemic potential" },
  { id: "06", name: "Oleic Acid", description: "Myelin production" },
];

export default function HybridFlowlineEditorial() {
  return (
    <section className="hyb-flow-container w-full min-h-[900px] flex items-center justify-center p-8 md:p-12 relative overflow-hidden font-figtree">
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
        <div className="flex-1 w-full flex flex-col md:flex-row items-center justify-between relative h-auto md:h-[600px] z-10 gap-8 md:gap-0">
          
          {/* 1. Chips Column */}
          <div className="w-full md:w-[280px] h-full flex flex-col justify-between gap-3 md:gap-0 z-20">
            <div className="text-xs font-bold text-[#1D2939]/50 uppercase tracking-widest mb-2 md:mb-0">Raw Biomarkers</div>
            {BIOMARKERS.map((marker, idx) => (
              <div key={marker.id} className="chip-item">
                <div className="chip-card bg-white p-3 md:p-4 rounded-xl border border-[#1D2939]/10 shadow-sm flex items-center gap-4 relative z-20 cursor-default h-[70px]">
                  <span className="font-archivo text-2xl font-bold text-[#1D2939]/20">{marker.id}</span>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-archivo text-sm font-bold uppercase tracking-tight text-[#1D2939] truncate">{marker.name}</h4>
                    <p className="text-[11px] text-[#1D2939]/60 truncate leading-tight mt-0.5">{marker.description}</p>
                  </div>
                  <div className="w-1.5 h-1.5 rounded-full bg-[#00AEEF]/40" />
                </div>
              </div>
            ))}
          </div>

          {/* 2. SVG Flow Lines (Hidden on mobile for better stacking) */}
          <div className="hidden md:block flex-1 h-[530px] self-end relative z-10 mx-[-10px]">
            <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
              {/* Lines from each chip converging to the center-right */}
              {/* Assuming 6 chips spread over 100% height. Centers are roughly at 8%, 25%, 41.5%, 58.5%, 75%, 92% */}
              <path d="M 0,8 C 50,8 50,50 100,50" className="flow-path" />
              <path d="M 0,25 C 50,25 50,50 100,50" className="flow-path" />
              <path d="M 0,41.5 C 50,41.5 50,50 100,50" className="flow-path" />
              <path d="M 0,58.5 C 50,58.5 50,50 100,50" className="flow-path" />
              <path d="M 0,75 C 50,75 50,50 100,50" className="flow-path" />
              <path d="M 0,92 C 50,92 50,50 100,50" className="flow-path" />
              
              {/* Active converged flow line going into the spectrum */}
              <path d="M 100,50 L 105,50" className="flow-path-active" />
            </svg>
          </div>

          {/* Mobile connecting line */}
          <div className="block md:hidden h-8 w-px border-l-2 border-dashed border-[#00AEEF]" />

          {/* 3. Spectrum Bar Column */}
          <div className="w-full md:w-[380px] flex flex-col justify-center items-center md:items-start z-20">
            <div className="fade-in-delayed w-full">
              <div className="text-center md:text-left mb-8">
                <div className="text-xs font-bold text-[#1D2939]/50 uppercase tracking-widest mb-2">Composite Score</div>
                <div className="font-archivo text-3xl font-bold uppercase tracking-tight text-[#1D2939]">Proprietary Analysis</div>
              </div>

              {/* Spectrum Graphic */}
              <div className="relative w-full max-w-sm mx-auto md:mx-0">
                {/* Tier Labels */}
                <div className="flex justify-between items-end mb-3 font-archivo uppercase font-bold tracking-wider text-[10px] md:text-xs">
                  <div className="text-[#E61E26] w-[45%] pr-2 leading-tight">Needs<br/>Attention</div>
                  <div className="text-[#FDBA16] w-[35%] px-1 leading-tight text-center">Building</div>
                  <div className="text-[#00AEEF] w-[20%] pl-2 leading-tight text-right">Optimal</div>
                </div>
                
                {/* Horizontal Bar */}
                <div className="relative h-4 w-full flex rounded-full overflow-hidden shadow-inner bg-white">
                  <div className="h-full w-[45%] bg-[#E61E26] opacity-90"></div>
                  <div className="h-full w-[35%] bg-[#FDBA16] opacity-90"></div>
                  <div className="h-full w-[20%] bg-[#00AEEF] opacity-90"></div>
                </div>

                {/* Number Scale */}
                <div className="flex justify-between items-start mt-2 font-figtree font-medium text-[#1D2939]/40 text-[10px]">
                  <span>0</span>
                  <span className="absolute left-[45%] transform -translate-x-1/2">45</span>
                  <span className="absolute left-[80%] transform -translate-x-1/2">80</span>
                  <span>100</span>
                </div>

                {/* Animated Marker at 84% */}
                <div className="absolute top-[28px] bottom-0 w-full pointer-events-none spectrum-marker-container">
                  <div className="absolute top-0 w-[2px] h-8 bg-[#1D2939] -translate-y-2 -translate-x-1/2 rounded-full z-10" />
                  <div className="absolute top-6 left-0 transform -translate-x-1/2 w-14 h-14 bg-white rounded-full border-4 border-[#00AEEF] flex items-center justify-center shadow-xl z-20 pulse-marker">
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