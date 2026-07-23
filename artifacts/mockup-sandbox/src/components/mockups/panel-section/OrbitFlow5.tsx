import React, { useState } from 'react';
import { Info } from 'lucide-react';
import './_orbit-flow5.css';

const markers = [
  { id: 1, name: "DHA", desc: "The primary structural lipid of the brain.", color: "cyan", hex: "#00AEEF", score: 85 },
  { id: 2, name: "EPA", desc: "Crucial for modulating cellular inflammation.", color: "cyan", hex: "#00AEEF", score: 78 },
  { id: 3, name: "Omega 3 Index", desc: "Total combined EPA and DHA in RBC membranes.", color: "cyan", hex: "#00AEEF", score: 82 },
  { id: 4, name: "AA/EPA", desc: "The balance of pro/anti-inflammatory fatty acids.", color: "gold", hex: "#FDBA16", score: 65 },
  { id: 5, name: "Omega 6/Omega 3", desc: "Overall essential fatty acid inflammatory status.", color: "gold", hex: "#FDBA16", score: 70 },
  { id: 6, name: "Oleic Acid", desc: "The key monounsaturated fat in your cell membranes.", color: "gold", hex: "#FDBA16", score: 60 },
];

export function OrbitFlow5() {
  const [hoveredNode, setHoveredNode] = useState<number | null>(null);

  // SVG paths connecting the left bars to the center orbit
  // Assuming right column is ~500x600, center is at (250, 300)
  const paths = [
    "M 0, 50 C 150, 50 150, 300 250, 300",
    "M 0, 150 C 150, 150 150, 300 250, 300",
    "M 0, 250 C 150, 250 150, 300 250, 300",
    "M 0, 350 C 150, 350 150, 300 250, 300",
    "M 0, 450 C 150, 450 150, 300 250, 300",
    "M 0, 550 C 150, 550 150, 300 250, 300",
  ];

  return (
    <section className="w-full bg-[#F8FAFC] py-24 px-6 md:px-12 font-sans text-[#1D2939] overflow-hidden min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-[1fr_500px] gap-12 lg:gap-8 items-center relative">
        
        {/* Left Column: Context & Spectrum Bars */}
        <div className="flex flex-col space-y-10 relative z-10">
          <div className="space-y-4">
            <div className="inline-flex items-center space-x-2">
              <span className="h-px w-8 bg-[#E61E26]"></span>
              <p className="text-[#E61E26] font-bold tracking-[0.2em] uppercase text-sm">
                The Panel
              </p>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#1D2939] leading-[1.1] tracking-tight">
              Essential brain biomarkers.
            </h2>
            <p className="text-lg md:text-xl text-[#475569] leading-relaxed max-w-xl">
              A standard lipid panel ignores the specific fatty acids that make up your brain's cellular structure. We measure what actually matters for long-term cognitive health.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-[#E2E8F0] space-y-6">
            <div className="flex justify-between items-end pb-4 border-b border-[#E2E8F0] mb-2">
              <h3 className="font-bold text-lg text-[#1D2939]">Individual Analytes</h3>
              <div className="flex gap-4 text-xs font-semibold uppercase tracking-wider text-[#475569]">
                <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#E61E26]" /> Needs Work</span>
                <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#00AEEF]" /> Optimal</span>
              </div>
            </div>

            <div className="flex flex-col gap-6 relative">
              {markers.map((marker, index) => (
                <div 
                  key={marker.id} 
                  className={`group flex flex-col gap-2 relative transition-opacity duration-300 ${hoveredNode && hoveredNode !== marker.id ? 'opacity-40' : 'opacity-100'}`}
                  onMouseEnter={() => setHoveredNode(marker.id)}
                  onMouseLeave={() => setHoveredNode(null)}
                >
                  <div className="flex justify-between items-baseline">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-[#1D2939] text-base">{marker.name}</h4>
                      <Info className="w-4 h-4 text-[#cbd5e1] group-hover:text-[#475569] transition-colors cursor-help" />
                    </div>
                    <span className="text-sm font-medium text-[#475569]">{marker.score}</span>
                  </div>
                  
                  <p className="text-sm text-[#475569] mb-1">{marker.desc}</p>
                  
                  <div className="relative h-3 w-full bg-[#E2E8F0] rounded-full overflow-hidden">
                    <div 
                      className={`absolute top-0 left-0 h-full rounded-full transition-all duration-1000 ${marker.color === 'cyan' ? 'flow5-gradient-cyan' : 'flow5-gradient-gold'}`}
                      style={{ width: `${marker.score}%` }}
                    />
                    <div 
                      className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-[#1D2939] rounded-full shadow-md z-10 transition-all duration-1000"
                      style={{ left: `calc(${marker.score}% - 8px)` }}
                    />
                  </div>

                  {/* Invisible anchor for SVG path connection conceptually */}
                  <div className="absolute right-0 top-1/2 w-1 h-1" id={`anchor-${marker.id}`} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Flow Streams & Orbit */}
        <div className="relative w-full h-[600px] flex items-center justify-center">
          
          {/* SVG Connection Streams */}
          {/* In a real responsive app, this would use a dynamic bounding box. For this mockup, we use absolute positioning tuned to the grid. */}
          <div className="absolute inset-0 pointer-events-none hidden lg:block -ml-[100px] w-[calc(100%+100px)]">
            <svg width="100%" height="100%" viewBox="0 0 600 600" preserveAspectRatio="none">
              <defs>
                <linearGradient id="stream-cyan" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#00AEEF" stopOpacity="0" />
                  <stop offset="50%" stopColor="#00AEEF" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#00AEEF" stopOpacity="0.8" />
                </linearGradient>
                <linearGradient id="stream-gold" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FDBA16" stopOpacity="0" />
                  <stop offset="50%" stopColor="#FDBA16" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#FDBA16" stopOpacity="0.8" />
                </linearGradient>
              </defs>
              
              {/* These paths conceptually flow from the left column bars into the center orbit */}
              {paths.map((d, i) => {
                const marker = markers[i];
                const isHovered = hoveredNode === marker.id;
                const isMuted = hoveredNode && !isHovered;
                
                return (
                  <path
                    key={i}
                    d={d}
                    fill="none"
                    stroke={`url(#stream-${marker.color})`}
                    strokeWidth={isHovered ? "6" : "3"}
                    className={`flow5-stream transition-all duration-300 ${isMuted ? 'opacity-10' : ''}`}
                    style={{ animationDelay: `${i * 0.1}s` }}
                  />
                );
              })}
            </svg>
          </div>

          {/* The Orbit Hub */}
          <div className="relative z-20 w-80 h-80 flex items-center justify-center">
            
            {/* Outer rotating rings */}
            <svg className="absolute inset-0 w-full h-full flow5-orbit-ring opacity-40 pointer-events-none" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="48" fill="none" stroke="#E2E8F0" strokeWidth="0.5" strokeDasharray="4 4" />
              <circle cx="50" cy="50" r="40" fill="none" stroke="#E2E8F0" strokeWidth="1" />
            </svg>
            <svg className="absolute inset-0 w-full h-full flow5-orbit-ring opacity-20 pointer-events-none" viewBox="0 0 100 100" style={{ animationDirection: 'reverse', animationDuration: '30s' }}>
              <circle cx="50" cy="50" r="30" fill="none" stroke="#00AEEF" strokeWidth="0.5" strokeDasharray="2 6" />
            </svg>

            {/* Inner Hub */}
            <div className="relative w-64 h-64 rounded-full bg-white shadow-2xl flex flex-col items-center justify-center p-6 border-4 border-[#F8FAFC]">
              
              {/* 0-100 Score Ring */}
              <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="46" fill="none" stroke="#E2E8F0" strokeWidth="4" />
                <circle 
                  cx="50" cy="50" r="46" 
                  fill="none" 
                  stroke="url(#hero-ring)" 
                  strokeWidth="4"
                  strokeDasharray="289"
                  strokeDashoffset="60" /* 79/100 roughly */
                  strokeLinecap="round"
                  className="transition-all duration-1000"
                />
                <defs>
                  <linearGradient id="hero-ring" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#E61E26" />
                    <stop offset="100%" stopColor="#00AEEF" />
                  </linearGradient>
                </defs>
              </svg>

              <div className="text-[10px] font-bold text-[#1D2939] tracking-wider mb-3 flex flex-col items-center">
                <span className="text-[#E61E26] text-sm">BRAIN</span>
                <span className="font-light">OMEGA TEST&trade;</span>
              </div>
              
              <div className="text-center relative">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-[#475569] mb-1">
                  Brain Omega<br/>Index
                </h3>
                <div className="text-6xl font-black text-[#1D2939] tracking-tighter">
                  79
                </div>
              </div>
              
              <div className="absolute bottom-8 text-[10px] text-[#475569] uppercase font-bold tracking-widest">
                Optimal
              </div>
            </div>

            {/* Floating Particles mimicking flow */}
            {markers.map((marker, i) => (
              <div 
                key={`particle-${marker.id}`}
                className="absolute w-3 h-3 rounded-full blur-[1px] animate-pulse pointer-events-none"
                style={{
                  backgroundColor: marker.hex,
                  top: `${20 + Math.random() * 60}%`,
                  left: `${20 + Math.random() * 60}%`,
                  animationDelay: `${i * 0.5}s`,
                  animationDuration: `${2 + Math.random() * 2}s`
                }}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
