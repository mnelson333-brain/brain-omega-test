import React from "react";
import "./FlowlineSpectrumHues.css";

const BIOMARKERS = [
  { id: "01", name: "DHA", description: "Primary structural brain fat", colorClass: "navy", colorHex: "#1D2939" },
  { id: "02", name: "EPA", description: "Anti-inflammatory signaling", colorClass: "cyan", colorHex: "#00AEEF" },
  { id: "03", name: "Omega 3 Index", description: "Total RBC membrane %", colorClass: "teal", colorHex: "#0D9488" },
  { id: "04", name: "AA/EPA Ratio", description: "Cellular balance", colorClass: "gold", colorHex: "#FDBA16" },
  { id: "05", name: "Omega 6/3", description: "Systemic potential", colorClass: "coral", colorHex: "#F87171" },
  { id: "06", name: "Oleic Acid", description: "Myelin production", colorClass: "red", colorHex: "#E61E26" },
];

export default function FlowlineSpectrumHues() {
  return (
    <section className="hues-flow-container w-full min-h-[900px] flex items-center justify-center p-8 md:p-12 relative overflow-hidden font-figtree">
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

        {/* Right Column: Visualization (Desktop) */}
        <div className="hidden md:flex flex-1 w-full relative h-[600px] z-10 items-center">
          
          {/* 1. Chips Column */}
          <div className="absolute left-0 w-[280px] h-[530px] flex flex-col justify-between z-20">
            <div className="text-xs font-bold text-[#1D2939]/50 uppercase tracking-widest h-[20px] flex items-center">Raw Biomarkers</div>
            {BIOMARKERS.map((marker, idx) => (
              <div key={marker.id} className="chip-item">
                <div className={`chip-card bg-white p-3 md:p-4 rounded-xl border-2 shadow-sm flex items-center gap-4 relative z-20 cursor-default h-[70px] border-${marker.colorClass}`}>
                  <span className="font-archivo text-2xl font-bold opacity-20" style={{ color: marker.colorHex }}>{marker.id}</span>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-archivo text-sm font-bold uppercase tracking-tight text-[#1D2939] truncate">{marker.name}</h4>
                    <p className="text-[11px] text-[#1D2939]/60 truncate leading-tight mt-0.5">{marker.description}</p>
                  </div>
                  <div className="w-2 h-2 rounded-full shadow-sm" style={{ backgroundColor: marker.colorHex }} />
                </div>
              </div>
            ))}
          </div>

          {/* 2. SVG Flow Lines */}
          <div className="absolute left-[280px] right-[60.8px] h-[530px] z-10 pointer-events-none">
            <svg viewBox="0 0 100 530" preserveAspectRatio="none" className="w-full h-full overflow-visible">
              <path d="M 0,55 C 40,55 60,265 100,265" className="flow-path flow-navy" />
              <path d="M 0,143 C 40,143 60,265 100,265" className="flow-path flow-cyan" />
              <path d="M 0,231 C 40,231 60,265 100,265" className="flow-path flow-teal" />
              <path d="M 0,319 C 40,319 60,265 100,265" className="flow-path flow-gold" />
              <path d="M 0,407 C 40,407 60,265 100,265" className="flow-path flow-coral" />
              <path d="M 0,495 C 40,495 60,265 100,265" className="flow-path flow-red" />
            </svg>
          </div>

          {/* 3. Spectrum Bar Column */}
          <div className="absolute right-0 w-[380px] h-[530px] flex flex-col justify-center z-20 pointer-events-none">
            <div className="w-full pointer-events-auto fade-in-delayed">
              <div className="text-left mb-8">
                <div className="text-xs font-bold text-[#1D2939]/50 uppercase tracking-widest mb-2">Composite Score</div>
                <div className="font-archivo text-3xl font-bold uppercase tracking-tight text-[#1D2939]">Brain Omega Index</div>
              </div>

              {/* Spectrum Graphic */}
              <div className="relative w-[380px] mx-0">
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

        {/* Mobile Layout (Stacks normally) */}
        <div className="flex md:hidden flex-col w-full z-10 gap-12 mt-8">
          {/* Chips */}
          <div className="w-full flex flex-col gap-3">
            <div className="text-xs font-bold text-[#1D2939]/50 uppercase tracking-widest">Raw Biomarkers</div>
            {BIOMARKERS.map((marker) => (
              <div key={marker.id} className={`chip-card bg-white p-3 rounded-xl border-2 shadow-sm flex items-center gap-4 border-${marker.colorClass}`}>
                <span className="font-archivo text-2xl font-bold opacity-20" style={{ color: marker.colorHex }}>{marker.id}</span>
                <div className="flex-1 min-w-0">
                  <h4 className="font-archivo text-sm font-bold uppercase tracking-tight text-[#1D2939] truncate">{marker.name}</h4>
                  <p className="text-[11px] text-[#1D2939]/60 truncate leading-tight mt-0.5">{marker.description}</p>
                </div>
                <div className="w-2 h-2 rounded-full shadow-sm" style={{ backgroundColor: marker.colorHex }} />
              </div>
            ))}
          </div>

          <div className="h-8 w-px mx-auto border-l-2 border-dashed border-[#1D2939]/20" />

          {/* Spectrum */}
          <div className="w-full flex flex-col items-center">
            <div className="fade-in-delayed w-full max-w-sm">
              <div className="text-center mb-8">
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
                  <div className="h-full w-[45%] bg-[#E61E26] opacity-90"></div>
                  <div className="h-full w-[35%] bg-[#FDBA16] opacity-90"></div>
                  <div className="h-full w-[20%] bg-[#00AEEF] opacity-90"></div>
                </div>

                <div className="flex justify-between items-start mt-2 font-figtree font-medium text-[#1D2939]/40 text-[10px]">
                  <span>0</span>
                  <span className="absolute left-[45%] transform -translate-x-1/2">45</span>
                  <span className="absolute left-[80%] transform -translate-x-1/2">80</span>
                  <span>100</span>
                </div>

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
