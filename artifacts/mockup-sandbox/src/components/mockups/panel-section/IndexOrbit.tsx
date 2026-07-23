import React, { useState } from 'react';
import './Orbit.css';

const analytes = [
  { id: 1, name: 'DHA', desc: 'The primary structural lipid of the brain.', color: '#00AEEF', group: 'cyan' },
  { id: 2, name: 'EPA', desc: 'Crucial for modulating cellular inflammation.', color: '#00AEEF', group: 'cyan' },
  { id: 3, name: 'Omega 3 Index', desc: 'Total combined EPA and DHA in RBC membranes.', color: '#00AEEF', group: 'cyan' },
  { id: 4, name: 'AA/EPA', desc: 'The balance of pro/anti-inflammatory fatty acids.', color: '#FDBA16', group: 'gold' },
  { id: 5, name: 'Omega 6/Omega 3', desc: 'Overall essential fatty acid inflammatory status.', color: '#FDBA16', group: 'gold' },
  { id: 6, name: 'Oleic Acid', desc: 'The key monounsaturated fat in your cell membranes.', color: '#FDBA16', group: 'gold' },
];

export function IndexOrbit() {
  const [activeNode, setActiveNode] = useState<number | null>(null);

  // Calculate positions for the 6 nodes around a circle
  const radius = 160;
  const positions = analytes.map((_, i) => {
    // Start at -90deg (top) and go clockwise
    const angle = (i * 60 - 90) * (Math.PI / 180);
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
    };
  });

  return (
    <section className="orbit-container bg-[#F8FAFC] py-24 min-h-screen flex items-center w-full">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Copy & Legend */}
          <div className="flex flex-col space-y-12">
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

            <div className="flex flex-col space-y-4">
              {analytes.map((analyte) => (
                <div 
                  key={analyte.id}
                  className={`flex items-start space-x-4 p-4 rounded-xl border transition-all duration-300 ${
                    activeNode === analyte.id 
                      ? 'border-gray-300 bg-white shadow-sm' 
                      : 'border-transparent hover:border-gray-200'
                  }`}
                  onMouseEnter={() => setActiveNode(analyte.id)}
                  onMouseLeave={() => setActiveNode(null)}
                >
                  <div 
                    className="w-3 h-3 rounded-full mt-1.5 shrink-0"
                    style={{ backgroundColor: analyte.color }}
                  />
                  <div>
                    <h4 className="font-bold text-[#1D2939]">{analyte.name}</h4>
                    <p className="text-sm text-[#475569] leading-relaxed mt-1">{analyte.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: The Orbit Graphic */}
          <div className="relative w-full aspect-square max-w-[600px] mx-auto flex items-center justify-center">
            
            {/* Connecting Lines SVG */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 500 500">
              <g transform="translate(250, 250)">
                {positions.map((pos, i) => (
                  <line
                    key={i}
                    x1="0"
                    y1="0"
                    x2={pos.x}
                    y2={pos.y}
                    stroke={activeNode === analytes[i].id ? analytes[i].color : '#E2E8F0'}
                    strokeWidth={activeNode === analytes[i].id ? '2' : '1'}
                    className="transition-all duration-300"
                  />
                ))}
              </g>
            </svg>

            {/* Background Pulse Rings */}
            <div className="absolute w-[240px] h-[240px] rounded-full border border-[#E2E8F0] orbit-pulse" />
            <div className="absolute w-[360px] h-[360px] rounded-full border border-[#E2E8F0] orbit-pulse" style={{ animationDelay: '-2s' }} />

            {/* Center Hub: Brain Omega Index */}
            <div className="relative z-10 w-48 h-48 rounded-full bg-white shadow-xl flex flex-col items-center justify-center">
              <div className="absolute inset-0 rounded-full orbit-gradient-ring p-[3px]">
                <div className="w-full h-full bg-white rounded-full" />
              </div>
              
              <div className="relative z-20 flex flex-col items-center text-center p-4">
                <div className="text-[10px] font-bold text-[#1D2939] tracking-wider mb-2 flex flex-col items-center">
                  <span className="text-[#E61E26] text-sm">BRAIN</span>
                  <span className="font-light">OMEGA TEST&trade;</span>
                </div>
                <div className="text-4xl font-black text-[#1D2939] tracking-tighter mb-1">
                  INDEX
                </div>
                <div className="text-xs text-[#475569] max-w-[100px] leading-tight">
                  All markers synthesized into one clear score.
                </div>
              </div>
            </div>

            {/* Orbiting Nodes */}
            <div className="absolute inset-0">
              {positions.map((pos, i) => {
                const analyte = analytes[i];
                const isActive = activeNode === analyte.id;
                
                return (
                  <div
                    key={analyte.id}
                    className="absolute w-20 h-20 -ml-10 -mt-10 flex items-center justify-center node-hover cursor-pointer z-20"
                    style={{
                      left: `calc(50% + ${pos.x}px)`,
                      top: `calc(50% + ${pos.y}px)`,
                    }}
                    onMouseEnter={() => setActiveNode(analyte.id)}
                    onMouseLeave={() => setActiveNode(null)}
                  >
                    <div className="relative flex flex-col items-center">
                      <div 
                        className={`w-4 h-4 rounded-full transition-all duration-300 ${isActive ? 'scale-150' : 'scale-100'}`}
                        style={{ backgroundColor: analyte.color, boxShadow: `0 0 10px ${analyte.color}40` }}
                      />
                      <div 
                        className={`absolute top-full mt-2 text-center text-xs font-bold whitespace-nowrap transition-all duration-300 ${
                          isActive ? 'text-[#1D2939] opacity-100' : 'text-[#475569] opacity-70'
                        }`}
                      >
                        {analyte.name}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
