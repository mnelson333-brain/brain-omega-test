import React, { useEffect, useRef, useState } from "react";
import "./FlowlineGradientTrails.css";

const BIOMARKERS = [
  { id: "01", name: "DHA", description: "Primary structural brain fat", color: "#1D2939", tint: "rgba(29, 41, 57, 0.05)", border: "rgba(29, 41, 57, 0.3)" },
  { id: "02", name: "EPA", description: "Anti-inflammatory signaling", color: "#E61E26", tint: "rgba(230, 30, 38, 0.05)", border: "rgba(230, 30, 38, 0.3)" },
  { id: "03", name: "Omega 3 Index", description: "Total RBC membrane %", color: "#00AEEF", tint: "rgba(0, 174, 239, 0.05)", border: "rgba(0, 174, 239, 0.3)" },
  { id: "04", name: "AA/EPA Ratio", description: "Cellular balance", color: "#FDBA16", tint: "rgba(253, 186, 22, 0.05)", border: "rgba(253, 186, 22, 0.3)" },
  { id: "05", name: "Omega 6/3", description: "Systemic potential", color: "#8B5CF6", tint: "rgba(139, 92, 246, 0.05)", border: "rgba(139, 92, 246, 0.3)" },
  { id: "06", name: "Oleic Acid", description: "Myelin production", color: "#14B8A6", tint: "rgba(20, 184, 166, 0.05)", border: "rgba(20, 184, 166, 0.3)" },
];

export default function FlowlineGradientTrails() {
  const containerRef = useRef<HTMLDivElement>(null);
  const markerRef = useRef<HTMLDivElement>(null);
  const chipRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [paths, setPaths] = useState<Array<{ id: string; d: string; color: string }>>([]);

  useEffect(() => {
    const updatePaths = () => {
      if (!containerRef.current || !markerRef.current) return;
      
      const containerRect = containerRef.current.getBoundingClientRect();
      const markerRect = markerRef.current.getBoundingClientRect();
      
      // Target point is exact center of the 84 marker
      const targetX = markerRect.left + markerRect.width / 2 - containerRect.left;
      const targetY = markerRect.top + markerRect.height / 2 - containerRect.top;

      const newPaths = BIOMARKERS.map((marker, idx) => {
        const chip = chipRefs.current[idx];
        if (!chip) return null;

        const chipRect = chip.getBoundingClientRect();
        
        // Start point is right edge of the chip, vertically centered
        const startX = chipRect.right - containerRect.left;
        const startY = chipRect.top + chipRect.height / 2 - containerRect.top;

        // Draw smooth bezier curve from chip to marker
        // Using horizontal bezier handles
        const distanceX = Math.abs(targetX - startX);
        const controlPointOffset = distanceX * 0.5;

        const d = `M ${startX},${startY} C ${startX + controlPointOffset},${startY} ${targetX - controlPointOffset},${targetY} ${targetX},${targetY}`;
        
        return {
          id: marker.id,
          d,
          color: marker.color
        };
      }).filter(Boolean) as Array<{ id: string; d: string; color: string }>;

      setPaths(newPaths);
    };

    updatePaths();

    // Use ResizeObserver to update paths on any layout shifts
    const observer = new ResizeObserver(() => {
      updatePaths();
    });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    
    // Also listen to window resize as fallback
    window.addEventListener('resize', updatePaths);
    
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updatePaths);
    };
  }, []);

  return (
    <section 
      ref={containerRef}
      className="gradient-trails-container w-full min-h-[900px] flex items-center justify-center p-8 md:p-12 relative overflow-hidden font-figtree bg-[#F0F4F8]"
    >
      {/* SVG Canvas overlaying the entire section for exact path mapping */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" aria-hidden="true">
        <defs>
          {BIOMARKERS.map((marker) => (
            <linearGradient key={`grad-${marker.id}`} id={`grad-${marker.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={marker.color} stopOpacity="0.8" />
              <stop offset="100%" stopColor="#00AEEF" stopOpacity="0.9" />
            </linearGradient>
          ))}
        </defs>

        {paths.map((p) => (
          <g key={`path-group-${p.id}`}>
            {/* Base gradient line */}
            <path 
              d={p.d} 
              className="trail-path" 
              stroke={`url(#grad-${p.id})`}
            />
            {/* Animated glowing dash flowing along the path */}
            <path 
              d={p.d} 
              className="trail-path-glow" 
              stroke={p.color}
            />
          </g>
        ))}
      </svg>

      <div className="max-w-[1400px] w-full mx-auto flex flex-col xl:flex-row gap-12 xl:gap-8 items-center xl:items-stretch relative z-20">
        
        {/* Left Column: Typography */}
        <div className="w-full xl:w-[320px] flex flex-col justify-center flex-shrink-0 z-30">
          <div className="mb-4">
            <span className="font-archivo uppercase tracking-widest text-[10px] font-bold bg-[#1D2939] text-[#F0F4F8] px-3 py-1 rounded-full inline-block shadow-sm">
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

        {/* Right Column: Interactive Zones */}
        <div className="flex-1 w-full flex flex-col md:flex-row items-center justify-between relative h-auto md:h-[600px] z-30 gap-16 md:gap-8">
          
          {/* 1. Chips Column */}
          <div className="w-full md:w-[300px] h-full flex flex-col justify-between gap-3 md:gap-0 z-30">
            <div className="text-xs font-bold text-[#1D2939]/50 uppercase tracking-widest mb-2 md:mb-0 px-2">Raw Biomarkers</div>
            {BIOMARKERS.map((marker, idx) => (
              <div 
                key={marker.id} 
                ref={(el) => { chipRefs.current[idx] = el; }}
                className="chip-gradient-card relative cursor-default h-[74px]"
              >
                <div 
                  className="absolute inset-0 rounded-xl"
                  style={{ backgroundColor: marker.tint, border: `1.5px solid ${marker.border}` }}
                />
                <div className="relative w-full h-full p-3 md:p-4 flex items-center gap-4 z-10">
                  <span className="font-archivo text-2xl font-bold opacity-30" style={{ color: marker.color }}>{marker.id}</span>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-archivo text-sm font-bold uppercase tracking-tight truncate" style={{ color: marker.color }}>{marker.name}</h4>
                    <p className="text-[11px] text-[#1D2939]/70 truncate leading-tight mt-0.5">{marker.description}</p>
                  </div>
                  {/* Subtle color dot */}
                  <div className="w-2 h-2 rounded-full shadow-sm" style={{ backgroundColor: marker.color }} />
                </div>
              </div>
            ))}
          </div>

          {/* Mobile connecting line (Only visible if SVG paths aren't suitable on tiny screens, but SVG absolute handles it now) */}
          {/* <div className="block md:hidden h-8 w-px border-l-2 border-dashed border-[#00AEEF]" /> */}

          {/* 3. Spectrum Bar Column */}
          <div className="w-full md:w-[420px] flex flex-col justify-center items-center md:items-start z-30 ml-auto mr-4 md:mr-12">
            <div className="fade-in-delayed w-full bg-white/60 backdrop-blur-sm p-6 rounded-2xl border border-[#1D2939]/5 shadow-xl">
              <div className="text-center md:text-left mb-8">
                <div className="text-xs font-bold text-[#1D2939]/50 uppercase tracking-widest mb-2">Composite Score</div>
                {/* Renamed from Proprietary Analysis per requirements */}
                <div className="font-archivo text-3xl font-bold uppercase tracking-tight text-[#1D2939]">Brain Omega Index</div>
              </div>

              {/* Spectrum Graphic */}
              <div className="relative w-full max-w-[360px] mx-auto md:mx-0">
                {/* Tier Labels */}
                <div className="flex justify-between items-end mb-3 font-archivo uppercase font-bold tracking-wider text-[10px] md:text-xs">
                  <div className="text-[#E61E26] w-[45%] pr-2 leading-tight">Needs<br/>Attention</div>
                  <div className="text-[#FDBA16] w-[35%] px-1 leading-tight text-center">Building</div>
                  <div className="text-[#00AEEF] w-[20%] pl-2 leading-tight text-right">Optimal</div>
                </div>
                
                {/* Horizontal Bar */}
                <div className="relative h-5 w-full flex rounded-full overflow-hidden shadow-inner bg-[#1D2939]/10">
                  <div className="h-full w-[45%] bg-[#E61E26]"></div>
                  <div className="h-full w-[35%] bg-[#FDBA16]"></div>
                  <div className="h-full w-[20%] bg-[#00AEEF]"></div>
                </div>

                {/* Number Scale */}
                <div className="flex justify-between items-start mt-3 font-figtree font-medium text-[#1D2939]/40 text-[11px]">
                  <span>0</span>
                  <span className="absolute left-[45%] transform -translate-x-1/2">45</span>
                  <span className="absolute left-[80%] transform -translate-x-1/2">80</span>
                  <span>100</span>
                </div>

                {/* Animated Marker exactly at 84% */}
                <div 
                  className="absolute top-[32px] bottom-0 w-full pointer-events-none"
                  style={{ left: '0%' }}
                >
                  <div 
                    ref={markerRef}
                    className="absolute top-0 left-[84%] transform -translate-x-1/2"
                  >
                    <div className="w-[2px] h-10 bg-[#1D2939] absolute -top-3 left-1/2 -translate-x-1/2 rounded-full z-10" />
                    <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-white rounded-full border-[5px] border-[#00AEEF] flex items-center justify-center shadow-2xl z-40 pulse-marker-gradient">
                      <span className="font-archivo font-bold text-[#1D2939] text-2xl leading-none">84</span>
                    </div>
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