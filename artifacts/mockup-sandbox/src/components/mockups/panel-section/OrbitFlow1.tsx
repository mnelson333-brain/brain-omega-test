import React, { useState, useEffect } from 'react';
import './_orbit-flow-1.css';

const markers = [
  { id: 1, name: "DHA", description: "The primary structural lipid of the brain.", score: 85 },
  { id: 2, name: "EPA", description: "Crucial for modulating cellular inflammation.", score: 78 },
  { id: 3, name: "Omega 3 Index", description: "Total combined EPA and DHA in RBC membranes.", score: 82 },
  { id: 4, name: "AA/EPA", description: "The balance of pro/anti-inflammatory fatty acids.", score: 65 },
  { id: 5, name: "Omega 6/Omega 3", description: "Overall essential fatty acid inflammatory status.", score: 70 },
  { id: 6, name: "Oleic Acid", description: "The key monounsaturated fat in your cell membranes.", score: 60 },
];

export function OrbitFlow1() {
  const [activeId, setActiveId] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="w-full bg-[#F8FAFC] py-20 px-6 md:px-12 font-sans text-[#1D2939] overflow-hidden min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto w-full">
        
        <div className="mb-16">
          <div className="inline-flex items-center space-x-2 mb-6">
            <span className="h-px w-8 bg-[#E61E26]"></span>
            <span className="text-[#E61E26] font-bold tracking-[0.2em] text-sm uppercase">The Panel</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-[#1D2939] tracking-tight leading-tight max-w-2xl mb-4">
            Essential brain biomarkers.
          </h2>
          <p className="text-lg text-[#475569] leading-relaxed max-w-xl">
            A standard lipid panel ignores the specific fatty acids that make up your brain's cellular structure. We measure what actually matters for long-term cognitive health.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row relative">
          
          {/* Left Side: Analyte Stack */}
          <div className="w-full lg:w-[45%] flex flex-col justify-between h-[600px] z-20">
            {markers.map((marker, i) => (
              <div 
                key={marker.id} 
                className="relative group pr-8 h-[80px] flex flex-col justify-center"
                onMouseEnter={() => setActiveId(marker.id)}
                onMouseLeave={() => setActiveId(null)}
              >
                <div className={`absolute inset-0 -mx-4 rounded-xl transition-colors duration-300 pointer-events-none ${activeId === marker.id ? 'bg-white shadow-sm border border-[#E2E8F0]' : 'bg-transparent border border-transparent'}`} />
                
                <div className="relative z-10">
                  <div className="flex justify-between items-baseline mb-1">
                    <h4 className={`font-bold text-[#1D2939] transition-colors ${activeId === marker.id ? 'text-[#00AEEF]' : ''}`}>
                      {marker.name}
                    </h4>
                    <span className="text-sm font-semibold text-[#475569]">{marker.score}</span>
                  </div>
                  <p className="text-xs text-[#475569] mb-3 truncate">{marker.description}</p>
                  
                  {/* Spectrum Bar */}
                  <div className="relative h-1.5 w-full bg-[#E2E8F0] rounded-full overflow-visible">
                    <div 
                      className={`absolute top-0 left-0 h-full rounded-full of1-gradient-bar ${mounted ? 'of1-bar-animate' : 'scale-x-0'}`}
                      style={{ width: `${marker.score}%`, animationDelay: `${i * 100}ms` }}
                    />
                    <div 
                      className={`absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white border-2 border-[#1D2939] rounded-full shadow-sm z-10 transition-transform duration-300 ${activeId === marker.id ? 'scale-125 border-[#00AEEF]' : ''} ${mounted ? 'of1-marker-animate' : 'opacity-0'}`}
                      style={{ left: `calc(${marker.score}% - 7px)`, animationDelay: `${i * 100 + 400}ms` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Connection Layer (SVG) */}
          <div className="hidden lg:block absolute inset-0 pointer-events-none z-10">
            <svg className="w-full h-[600px]" preserveAspectRatio="none">
              {markers.map((marker, i) => {
                const startY = i * (600 / 6) + (600 / 12); // Center of each row
                const startX = '45%';
                const endX = '75%';
                const endY = 300;
                const isActive = activeId === marker.id;

                return (
                  <path
                    key={marker.id}
                    d={`M ${parseFloat(startX) * 10} ${startY} C ${parseFloat(startX) * 10 + 150} ${startY}, ${parseFloat(endX) * 10 - 150} ${endY}, ${parseFloat(endX) * 10} ${endY}`}
                    fill="none"
                    stroke={isActive ? '#00AEEF' : '#1D2939'}
                    strokeWidth={isActive ? '2' : '1'}
                    strokeOpacity={isActive ? '0.6' : '0.1'}
                    className={`transition-all duration-300 ${isActive ? 'of1-path-flow' : ''}`}
                    style={{ transformOrigin: 'center' }}
                  />
                );
              })}
            </svg>
          </div>

          {/* Right Side: Orbit Hub */}
          <div className="w-full lg:w-[55%] flex items-center justify-center relative h-[600px] mt-16 lg:mt-0 z-20">
            
            {/* Ambient Rings */}
            <div className="of1-pulse-ring w-[320px] h-[320px]" />
            <div className="of1-pulse-ring w-[440px] h-[440px]" style={{ animationDelay: '-2s' }} />
            <div className="of1-pulse-ring w-[560px] h-[560px]" style={{ animationDelay: '-4s' }} />

            {/* Main Hub */}
            <div className="relative w-72 h-72 rounded-full bg-white shadow-2xl flex items-center justify-center of1-score-ring">
              <div className="w-full h-full bg-[#1D2939] rounded-full flex flex-col items-center justify-center p-8 relative overflow-hidden text-center">
                
                {/* Subtle Inner Glow */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#00AEEF] rounded-full blur-[40px] opacity-20 -translate-y-1/2 translate-x-1/4" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#E61E26] rounded-full blur-[40px] opacity-20 translate-y-1/2 -translate-x-1/4" />

                <div className="relative z-10 flex flex-col items-center">
                  <span className="text-[10px] font-bold tracking-widest text-[#94A3B8] mb-1 uppercase">
                    Brain Omega Test™
                  </span>
                  <h3 className="text-xl font-bold text-white leading-tight mb-4">
                    Brain Omega Index
                  </h3>
                  
                  <div className="text-6xl font-black text-white tracking-tighter mb-2">
                    79<span className="text-2xl text-[#64748b] font-medium ml-1">/100</span>
                  </div>
                  
                  <div className="h-1 w-12 bg-white/20 rounded-full mb-3 overflow-hidden">
                    <div className="h-full w-[79%] bg-[#00AEEF] rounded-full" />
                  </div>
                  
                  <p className="text-[11px] text-[#94A3B8] leading-tight max-w-[140px]">
                    All markers synthesized into one clear score.
                  </p>
                </div>

              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
