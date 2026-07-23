import React, { useState } from 'react';
import './_orbit-flow-3.css';

const markers = [
  { id: 1, name: "DHA", score: 85, color: "cyan" },
  { id: 2, name: "EPA", score: 78, color: "cyan" },
  { id: 3, name: "Omega 3 Index", score: 82, color: "cyan" },
  { id: 4, name: "AA/EPA", score: 65, color: "gold" },
  { id: 5, name: "Omega 6/Omega 3", score: 70, color: "gold" },
  { id: 6, name: "Oleic Acid", score: 60, color: "gold" },
];

export function OrbitFlow3() {
  const [activeNode, setActiveNode] = useState<number | null>(null);

  // Layout math for 1200x800 viewBox
  // List starts at Y=170, spacing=80 (60px height + 20px gap)
  // Therefore mid-points of items are: 170+30, 250+30, ...
  const startY = [200, 280, 360, 440, 520, 600];
  const endX = 800; // Center of the right area (400px + 400px)
  const endY = 400; // Center of height 800px

  return (
    <section className="w-full min-h-screen bg-[#F8FAFC] py-24 px-6 overflow-hidden flex items-center relative font-sans">
      <div className="w-full max-w-[1200px] mx-auto relative h-[800px] flex items-center">
        
        {/* SVG Flow Lines (Hidden on mobile, visible on lg) */}
        <svg className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid meet">
          {startY.map((sy, i) => {
            const isActive = activeNode === markers[i].id;
            // Cubic bezier curve from right edge of list (x=400) to center of orbit (x=800)
            const pathD = `M 400,${sy} C 550,${sy} 600,${endY} ${endX},${endY}`;
            return (
              <g key={i}>
                <path
                  d={pathD}
                  fill="none"
                  stroke={isActive ? (markers[i].color === 'cyan' ? '#00AEEF' : '#FDBA16') : '#E2E8F0'}
                  strokeWidth={isActive ? "4" : "2"}
                  className={`transition-all duration-500 ${isActive ? 'of3-animate-line' : ''}`}
                  strokeLinecap="round"
                />
                {isActive && (
                  <circle 
                    cx={400} 
                    cy={sy} 
                    r="4" 
                    fill={markers[i].color === 'cyan' ? '#00AEEF' : '#FDBA16'} 
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* Layout */}
        <div className="absolute inset-0 w-full h-full flex flex-col lg:flex-row">
          
          {/* Left: Text + Bars */}
          <div className="w-full lg:w-[400px] flex flex-col justify-center relative z-10 h-full py-12 lg:py-0">
            <div className="space-y-4 mb-8">
              <p className="text-[#E61E26] font-bold tracking-[0.2em] uppercase text-sm">
                The Panel
              </p>
              <h2 className="text-4xl md:text-5xl font-black text-[#1D2939] leading-[1.1] tracking-tight">
                Essential brain biomarkers.
              </h2>
              <p className="text-lg text-[#475569] leading-relaxed">
                A standard lipid panel ignores the specific fatty acids that make up your brain's cellular structure. We measure what actually matters for long-term cognitive health.
              </p>
            </div>

            <div className="flex flex-col space-y-[20px] pt-4 lg:absolute lg:left-0 lg:w-full" style={{ top: '170px' }}>
              {markers.map((marker) => (
                <div 
                  key={marker.id}
                  className={`relative p-3 rounded-xl border transition-all duration-300 cursor-default bg-white/80 backdrop-blur-md
                    ${activeNode === marker.id ? 'border-[#cbd5e1] shadow-lg scale-105 z-20' : 'border-[#E2E8F0] hover:border-[#cbd5e1] shadow-sm z-10'}
                  `}
                  style={{ height: '60px' }}
                  onMouseEnter={() => setActiveNode(marker.id)}
                  onMouseLeave={() => setActiveNode(null)}
                >
                  <div className="flex justify-between items-end mb-1">
                    <h4 className="font-bold text-[#1D2939] text-sm leading-none">{marker.name}</h4>
                    <span className="text-xs font-bold text-[#475569] leading-none">{marker.score}</span>
                  </div>
                  <div className="relative h-2 w-full bg-[#E2E8F0] rounded-full overflow-hidden mt-2">
                    <div 
                      className="absolute top-0 left-0 h-full rounded-full of3-gradient-bar"
                      style={{ width: `${marker.score}%` }}
                    />
                    <div 
                      className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white border-2 border-[#1D2939] rounded-full shadow-sm z-10 transition-all duration-300"
                      style={{ left: `calc(${marker.score}% - 6px)`, transform: activeNode === marker.id ? 'scale(1.5)' : 'scale(1)' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Orbit Flow */}
          <div className="flex-1 relative flex items-center justify-center h-full z-10 mt-12 lg:mt-0">
            {/* The Orbit Graphic */}
            <div className="relative w-[300px] h-[300px] md:w-[500px] md:h-[500px] flex items-center justify-center">
              
              {/* Outer Rings */}
              <div className="absolute w-full h-full rounded-full border border-[#E2E8F0] of3-orbit-pulse" />
              <div className="absolute w-[70%] h-[70%] rounded-full border border-[#E2E8F0] of3-orbit-pulse" style={{ animationDelay: '-2s' }} />

              {/* Inner Circle (Brain Omega Index) */}
              <div className={`relative z-30 w-48 h-48 md:w-64 md:h-64 rounded-full shadow-2xl flex flex-col items-center justify-center bg-white transition-transform duration-500 ${activeNode !== null ? 'scale-105' : 'scale-100'}`}>
                
                {/* Red/Cyan split ring */}
                <div className="absolute inset-0 rounded-full of3-red-cyan-ring p-[4px] shadow-[0_0_30px_rgba(0,174,239,0.2)]">
                  <div className="w-full h-full bg-white rounded-full flex flex-col items-center justify-center overflow-hidden relative">
                    
                    {/* Inner background gradient */}
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#F8FAFC] to-white" />
                    
                    <div className="relative z-10 flex flex-col items-center text-center px-4">
                      <div className="text-[9px] md:text-[10px] font-bold text-[#1D2939] tracking-widest mb-2 flex flex-col items-center uppercase">
                        <span className="text-[#E61E26] text-[10px] md:text-xs">Brain</span>
                        <span className="font-light">Omega Test<sup className="text-[8px]">™</sup></span>
                      </div>
                      
                      <div className="text-5xl md:text-6xl font-black text-[#1D2939] tracking-tighter mb-1">
                        79
                      </div>
                      
                      <div className="text-[10px] md:text-xs font-bold text-[#475569] uppercase tracking-widest">
                        Brain Omega Index
                      </div>
                      <div className="text-[9px] md:text-[10px] text-[#64748b] mt-1 md:mt-2 max-w-[120px] md:max-w-[140px] leading-tight">
                        Synthesis of all 6 markers
                      </div>
                    </div>

                    {/* Progress arc overlay simulating 79/100 */}
                    <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none">
                      <circle 
                        cx="50%" cy="50%" r="48%" 
                        fill="none" 
                        stroke="#00AEEF" 
                        strokeWidth="8" 
                        strokeDasharray="300"
                        strokeDashoffset="63"
                        className="opacity-20"
                      />
                    </svg>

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
