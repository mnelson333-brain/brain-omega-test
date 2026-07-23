import React, { useState, useEffect, useRef } from "react";
import "./_orbit-flow-4.css";

const markers = [
  { id: 1, name: "DHA", code: "DHA", color: "cyan", score: 85, yPos: 15 },
  { id: 2, name: "EPA", code: "EPA", color: "cyan", score: 78, yPos: 29 },
  { id: 3, name: "Omega 3 Index", code: "O3I", color: "cyan", score: 82, yPos: 43 },
  { id: 4, name: "AA/EPA", code: "AEP", color: "gold", score: 65, yPos: 57 },
  { id: 5, name: "Omega 6/Omega 3", code: "O63", color: "gold", score: 70, yPos: 71 },
  { id: 6, name: "Oleic Acid", code: "OLA", color: "gold", score: 60, yPos: 85 },
];

export function OrbitFlow4() {
  const [activeNode, setActiveNode] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <section className="relative w-full bg-[#F8FAFC] py-24 px-6 md:px-12 font-sans text-[#1D2939] overflow-hidden min-h-[900px] flex items-center" ref={containerRef}>
      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        <div className="mb-12">
          <div className="inline-flex items-center space-x-2 mb-6">
            <span className="h-px w-8 bg-[#E61E26]"></span>
            <span className="text-[#E61E26] font-bold tracking-[0.2em] text-sm uppercase">The Panel</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#1D2939] tracking-tight leading-tight">
            Essential brain biomarkers.
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 relative">
          
          {/* Left: Analytes list */}
          <div className="flex-1 w-full lg:max-w-md flex flex-col gap-6 relative z-20">
            {markers.map((marker, idx) => {
              const isActive = activeNode === marker.id;
              return (
                <div 
                  key={marker.id} 
                  className={`group relative p-4 rounded-xl border border-[#E2E8F0] bg-white shadow-sm transition-all duration-300 ${isActive ? 'ring-2 ring-[#00AEEF]/20 border-[#00AEEF]/50' : 'hover:border-gray-300'}`}
                  onMouseEnter={() => setActiveNode(marker.id)}
                  onMouseLeave={() => setActiveNode(null)}
                >
                  <div className="flex justify-between items-baseline mb-3">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-bold text-[#475569] bg-[#F8FAFC] px-2 py-0.5 rounded border border-[#E2E8F0]">
                        {marker.code}
                      </span>
                      <h4 className="font-bold text-[#1D2939] text-sm">{marker.name}</h4>
                    </div>
                    <span className="font-mono text-xs font-medium text-[#475569]">{marker.score}</span>
                  </div>
                  
                  <div className="relative h-2 w-full bg-[#F8FAFC] rounded-full overflow-hidden border border-[#E2E8F0]">
                    <div 
                      className={`absolute top-0 left-0 h-full rounded-full animate-orbit4-slide ${marker.color === 'cyan' ? 'orbit4-bg-cyan' : 'orbit4-bg-gold'}`}
                      style={{ width: `${marker.score}%`, animationDelay: `${idx * 100}ms` }}
                    />
                    <div 
                      className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white border border-[#1D2939] rounded-full shadow-sm animate-orbit4-pop z-10"
                      style={{ left: `calc(${marker.score}% - 6px)`, animationDelay: `${idx * 100 + 400}ms` }}
                    />
                  </div>
                  
                  {/* Connector anchor point */}
                  <div className="absolute top-1/2 -right-1 w-2 h-2 rounded-full bg-[#E2E8F0] transform -translate-y-1/2" />
                </div>
              );
            })}
          </div>

          {/* SVG Connectors Background */}
          <div className="absolute inset-0 pointer-events-none hidden lg:block z-0">
            <svg className="w-full h-full" preserveAspectRatio="none">
              {markers.map((marker, idx) => {
                const isActive = activeNode === marker.id || activeNode === null;
                const isHovered = activeNode === marker.id;
                
                // Approximate coordinates for visually pleasing circuit traces
                // Starts from right edge of left column, ends at left edge of the central hub
                const startX = "38%";
                const startY = `${marker.yPos}%`;
                const midX1 = "50%";
                const midY = "50%"; // Hub center
                const endX = "65%";
                
                // Draw a step-like path
                const path = `M 38% ${marker.yPos}% L 50% ${marker.yPos}% L 50% 50% L 65% 50%`;
                
                // We'll use a different visual approach: direct SVG with a viewBox to map coordinates properly
                return null; 
              })}
            </svg>
          </div>

          {/* Connectors (CSS based for responsiveness) */}
          <div className="hidden lg:block absolute left-[40%] right-[30%] top-0 bottom-0 pointer-events-none z-10">
            {markers.map((marker, idx) => {
              const isActive = activeNode === marker.id || activeNode === null;
              const isHovered = activeNode === marker.id;
              const strokeColor = marker.color === 'cyan' ? '#00AEEF' : '#FDBA16';
              const delay = idx * 100 + 800;
              
              // Circuit trace: horizontal from bar, vertical to center, horizontal to hub
              return (
                <svg key={marker.id} className="absolute inset-0 w-full h-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path
                    d={`M 0,${marker.yPos} L 30,${marker.yPos} L 50,50 L 100,50`}
                    fill="none"
                    stroke={isHovered ? strokeColor : '#E2E8F0'}
                    strokeWidth={isHovered ? 0.5 : 0.2}
                    className={`orbit4-trace transition-all duration-300 ${isActive ? 'opacity-100' : 'opacity-20'}`}
                    style={{ animationDelay: `${delay}ms` }}
                  />
                  {isHovered && (
                    <circle cx="0" cy={`${marker.yPos}`} r="1" fill={strokeColor} />
                  )}
                </svg>
              );
            })}
          </div>

          {/* Right: Hub */}
          <div className="flex-1 w-full flex justify-center relative z-20">
            <div className="relative w-[320px] h-[320px] flex items-center justify-center">
              {/* Orbital Rings */}
              <div className="absolute inset-[-40px] rounded-full border border-[#E2E8F0] orbit4-pulse-ring" />
              <div className="absolute inset-[-80px] rounded-full border border-[#E2E8F0] orbit4-pulse-ring" style={{ animationDelay: '-2s' }} />
              
              {/* Hub Container */}
              <div className="relative w-full h-full rounded-full bg-white shadow-2xl flex flex-col items-center justify-center">
                {/* Gradient Score Ring */}
                <div className="absolute inset-0 rounded-full orbit4-hero-ring p-[6px]">
                  <div className="w-full h-full bg-white rounded-full flex flex-col items-center justify-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#00AEEF]/5 rounded-full blur-xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
                    
                    <div className="relative z-10 flex flex-col items-center text-center p-6">
                      <div className="font-mono text-[10px] font-bold text-[#475569] tracking-[0.2em] mb-3 flex flex-col items-center">
                        <span className="text-[#E61E26]">BRAIN OMEGA TEST&trade;</span>
                      </div>
                      
                      <div className="text-6xl font-black text-[#1D2939] tracking-tighter mb-1 relative">
                        79
                        <span className="absolute -top-1 -right-8 text-xl font-medium text-[#475569]">/100</span>
                      </div>
                      
                      <div className="text-sm font-bold text-[#1D2939] mt-2 mb-1">
                        Brain Omega Index
                      </div>
                      
                      <div className="text-xs text-[#475569] max-w-[140px] leading-tight">
                        Synthesis of all essential markers.
                      </div>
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
