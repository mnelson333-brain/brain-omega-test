import React, { useEffect, useState } from 'react';
import './HybridSpectrumAssembly.css';

export default function HybridSpectrumAssembly() {
  const [score, setScore] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      let current = 0;
      const target = 84;
      const interval = setInterval(() => {
        current += Math.ceil((target - current) / 10) + 1;
        if (current >= target) {
          setScore(target);
          clearInterval(interval);
        } else {
          setScore(current);
        }
      }, 30);
    }, 1500); // Wait for marker to drop
    return () => clearTimeout(timer);
  }, []);

  const biomarkers = [
    { name: "DHA", delay: "delay-400" },
    { name: "EPA", delay: "delay-500" },
    { name: "Omega 3 Index", delay: "delay-600" },
    { name: "AA/EPA Ratio", delay: "delay-700" },
    { name: "Omega 6/Omega 3 Ratio", delay: "delay-800" },
    { name: "Oleic Acid", delay: "delay-900" },
  ];

  return (
    <div className="hyb-assembly min-h-screen w-full flex flex-col items-center py-16 px-8 overflow-hidden relative">
      <div className="w-full max-w-5xl flex flex-col gap-12 relative z-10">
        
        {/* Header */}
        <header className="flex flex-col gap-4 text-center items-center animate-fade-in-up delay-100">
          <p className="uppercase tracking-widest text-xs font-semibold text-[#1D2939]/60">Patent Pending</p>
          <h1 className="hyb-assembly-display text-6xl md:text-7xl font-bold uppercase tracking-tight text-[#1D2939]">
            Brain Omega Index
          </h1>
          <p className="text-lg md:text-xl text-[#1D2939]/70 max-w-2xl mx-auto">
            A precise, multi-biomarker synthesis revealing the true functional state of your cellular health.
          </p>
        </header>

        {/* Assembly Stage */}
        <div className="relative mt-20 flex flex-col gap-16">
          
          {/* Spectrum Bar */}
          <div className="relative w-full h-12 flex rounded-full overflow-hidden shadow-inner bg-white/50 border border-white">
            <div className="animate-spectrum-tier delay-200 h-full bg-[#E61E26]/20 flex items-center justify-center border-r border-white/50" style={{ width: '45%' }}>
              <span className="hyb-assembly-display text-sm font-bold text-[#E61E26] uppercase tracking-wider opacity-60">Needs Attention</span>
            </div>
            <div className="animate-spectrum-tier delay-300 h-full bg-[#FDBA16]/20 flex items-center justify-center border-r border-white/50" style={{ width: '35%' }}>
              <span className="hyb-assembly-display text-sm font-bold text-[#b58000] uppercase tracking-wider opacity-60">Building</span>
            </div>
            <div className="animate-spectrum-tier delay-400 h-full bg-[#00AEEF]/20 flex items-center justify-center" style={{ width: '20%' }}>
              <span className="hyb-assembly-display text-sm font-bold text-[#007da8] uppercase tracking-wider opacity-60">Optimal</span>
            </div>

            {/* Marker */}
            <div className="absolute top-0 bottom-0 animate-marker delay-1000 z-10 flex flex-col items-center" style={{ left: '84%' }}>
              <div className="w-1 h-full bg-[#00AEEF] shadow-[0_0_10px_rgba(0,174,239,0.5)]"></div>
              <div className="absolute -top-16 bg-white border-2 border-[#00AEEF] text-[#1D2939] rounded-xl px-4 py-2 shadow-xl shadow-[#00AEEF]/20 flex flex-col items-center min-w-[80px]">
                <span className="hyb-assembly-display text-4xl font-black leading-none">{score}</span>
              </div>
            </div>
          </div>

          {/* Pipeline */}
          <div className="relative pt-8">
            {/* SVG Flow Lines converging to Analysis Node */}
            <svg className="absolute top-0 left-0 w-full h-32 -z-10" preserveAspectRatio="none">
              <path d="M 10%,20 C 10%,80 50%,80 50%,120" fill="none" stroke="#1D2939" strokeWidth="1" strokeOpacity="0.2" className="flow-line delay-500" />
              <path d="M 26%,20 C 26%,80 50%,80 50%,120" fill="none" stroke="#1D2939" strokeWidth="1" strokeOpacity="0.2" className="flow-line delay-600" />
              <path d="M 42%,20 C 42%,80 50%,80 50%,120" fill="none" stroke="#1D2939" strokeWidth="1" strokeOpacity="0.2" className="flow-line delay-700" />
              <path d="M 58%,20 C 58%,80 50%,80 50%,120" fill="none" stroke="#1D2939" strokeWidth="1" strokeOpacity="0.2" className="flow-line delay-800" />
              <path d="M 74%,20 C 74%,80 50%,80 50%,120" fill="none" stroke="#1D2939" strokeWidth="1" strokeOpacity="0.2" className="flow-line delay-900" />
              <path d="M 90%,20 C 90%,80 50%,80 50%,120" fill="none" stroke="#1D2939" strokeWidth="1" strokeOpacity="0.2" className="flow-line delay-1000" />
            </svg>

            {/* Biomarker Chips */}
            <div className="flex justify-between items-center px-4 md:px-0">
              {biomarkers.map((bm, i) => (
                <div key={i} className={`animate-fade-in-up ${bm.delay} bg-white shadow-sm border border-[#1D2939]/10 rounded-lg py-2 px-3 flex flex-col items-center justify-center text-center relative w-24 h-16`}>
                  <span className="hyb-assembly-display text-xs font-bold leading-tight uppercase text-[#1D2939]">{bm.name}</span>
                </div>
              ))}
            </div>

            {/* Analysis Node */}
            <div className="flex justify-center mt-12 animate-fade-in-up delay-1200">
              <div className="bg-[#1D2939] text-white py-3 px-6 rounded-full shadow-xl shadow-[#1D2939]/20 flex items-center gap-3 relative">
                <div className="w-2 h-2 bg-[#00AEEF] rounded-full animate-pulse"></div>
                <span className="hyb-assembly-display text-sm tracking-widest uppercase font-bold">Proprietary Analysis</span>
                
                {/* Arrow up to spectrum */}
                <svg className="absolute -top-16 left-1/2 -translate-x-1/2 w-8 h-16" viewBox="0 0 24 64">
                  <path d="M 12,64 L 12,0" fill="none" stroke="#00AEEF" strokeWidth="2" strokeDasharray="4 4" className="flow-line" />
                  <polygon points="12,0 8,8 16,8" fill="#00AEEF" />
                </svg>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
