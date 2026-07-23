import React, { useRef, useEffect, useState } from "react";
import "./_orbit-v2.css";

const markers = [
  { id: 1, name: "DHA", color: "cyan", score: 85 },
  { id: 2, name: "EPA", color: "cyan", score: 78 },
  { id: 3, name: "Omega 3 Index", color: "cyan", score: 82 },
  { id: 4, name: "AA/EPA", color: "gold", score: 65 },
  { id: 5, name: "Omega 6/Omega 3", color: "gold", score: 70 },
  { id: 6, name: "Oleic Acid", color: "gold", score: 60 },
];

export function OrbitFlow2() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rightRef = useRef<HTMLDivElement>(null);

  const [lines, setLines] = useState<{ x1: number; y1: number; x2: number; y2: number; color: string }[]>([]);

  useEffect(() => {
    const updateLines = () => {
      if (!containerRef.current || !rightRef.current) return;
      const containerRect = containerRef.current.getBoundingClientRect();
      const rightRect = rightRef.current.getBoundingClientRect();

      const newLines = markers.map((marker, i) => {
        const leftEl = leftRefs.current[i];
        if (!leftEl) return { x1: 0, y1: 0, x2: 0, y2: 0, color: marker.color };

        const leftRect = leftEl.getBoundingClientRect();

        return {
          x1: leftRect.right - containerRect.left,
          y1: leftRect.top + leftRect.height / 2 - containerRect.top,
          x2: rightRect.left + rightRect.width / 2 - containerRect.left,
          y2: rightRect.top + rightRect.height / 2 - containerRect.top,
          color: marker.color,
        };
      });

      setLines(newLines);
    };

    updateLines();
    window.addEventListener("resize", updateLines);
    return () => window.removeEventListener("resize", updateLines);
  }, []);

  return (
    <section className="w-full bg-[#F8FAFC] py-24 px-6 md:px-12 font-sans text-[#1D2939] overflow-hidden min-h-screen flex items-center relative">
      <div ref={containerRef} className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 lg:gap-24 relative z-10">
        
        {/* SVG Connector Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" style={{ minHeight: '600px' }}>
          {lines.map((line, i) => {
            const midX = (line.x1 + line.x2) / 2;
            const path = `M ${line.x1} ${line.y1} C ${midX} ${line.y1}, ${midX} ${line.y2}, ${line.x2} ${line.y2}`;
            return (
              <g key={i}>
                <path d={path} fill="none" stroke="#E2E8F0" strokeWidth="2" />
                <path 
                  d={path} 
                  fill="none" 
                  strokeWidth="2" 
                  className={`flow-line flow-line-${line.color} opacity-40`} 
                />
              </g>
            );
          })}
        </svg>

        {/* Left Column: Context & Spectrum Bars */}
        <div className="flex flex-col space-y-12 relative z-10">
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2">
              <span className="h-px w-8 bg-[#E61E26]"></span>
              <span className="text-[#E61E26] font-bold tracking-[0.2em] text-sm uppercase">The Panel</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-black text-[#1D2939] tracking-tight leading-tight">
              Essential brain biomarkers.
            </h2>
            
            <p className="text-lg text-[#475569] leading-relaxed max-w-lg">
              A standard lipid panel ignores the specific fatty acids that make up your brain's cellular structure. We measure what actually matters for long-term cognitive health.
            </p>
          </div>

          <div className="flex flex-col space-y-6">
            {markers.map((marker, i) => (
              <div 
                key={marker.id} 
                className="flex flex-col gap-2 bg-white p-4 rounded-xl shadow-sm border border-[#E2E8F0]"
                ref={(el) => { leftRefs.current[i] = el; }}
              >
                <div className="flex justify-between items-baseline">
                  <h4 className="font-bold text-[#1D2939] text-sm">{marker.name}</h4>
                  <span className="text-xs font-medium text-[#475569]">{marker.score}</span>
                </div>
                <div className="relative h-2 w-full bg-[#E2E8F0] rounded-full overflow-hidden">
                  <div 
                    className={`absolute top-0 left-0 h-full rounded-full orbit2-bg-${marker.color}`}
                    style={{ width: `${marker.score}%` }}
                  />
                  <div 
                    className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white border border-[#1D2939] rounded-full shadow-sm z-10"
                    style={{ left: `calc(${marker.score}% - 6px)` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Orbit Hub */}
        <div className="relative w-full aspect-square max-w-[500px] mx-auto flex items-center justify-center z-10">
          {/* Background Pulse Rings */}
          <div className="absolute w-[300px] h-[300px] rounded-full border border-[#E2E8F0] orbit2-pulse" />
          <div className="absolute w-[450px] h-[450px] rounded-full border border-[#E2E8F0] orbit2-pulse" style={{ animationDelay: '-2s' }} />

          {/* Center Hub */}
          <div 
            ref={rightRef}
            className="relative w-56 h-56 rounded-full bg-[#1D2939] shadow-2xl flex flex-col items-center justify-center p-2 border-4 border-[#00AEEF]/20"
          >
            {/* Score Ring (Red to Cyan) */}
            <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="48" fill="none" stroke="#334155" strokeWidth="4" />
              <circle cx="50" cy="50" r="48" fill="none" stroke="url(#gradient)" strokeWidth="4" strokeDasharray="301.59" strokeDashoffset={301.59 * (1 - 84/100)} strokeLinecap="round" />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#E61E26" />
                  <stop offset="100%" stopColor="#00AEEF" />
                </linearGradient>
              </defs>
            </svg>

            <div className="text-[10px] font-bold text-[#E61E26] tracking-wider mb-2 uppercase">
              Brain Omega Test
            </div>
            <div className="text-2xl font-black text-white tracking-tight mb-2 text-center leading-none">
              Brain Omega<br/>Index
            </div>
            <div className="text-5xl font-black text-[#00AEEF] tracking-tighter">
              84
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default OrbitFlow2;