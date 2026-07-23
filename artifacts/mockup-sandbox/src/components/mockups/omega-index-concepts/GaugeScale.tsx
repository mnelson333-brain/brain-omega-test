import React, { useState, useEffect } from 'react';
import { ArrowRight, Activity } from 'lucide-react';

const biomarkers = [
  "DHA",
  "EPA",
  "Omega 3 Index",
  "AA/EPA Ratio",
  "Omega 6/Omega 3 Ratio",
  "Oleic Acid"
];

export default function GaugeScale() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Y positions corresponding to the centers of the 6 biomarker boxes in percentage
  const yPercents = [8.5, 25.1, 41.7, 58.3, 74.9, 91.5];

  return (
    <section className="min-h-[900px] w-full bg-[#F0F4F8] text-[#1D2939] flex flex-col justify-center items-center py-20 px-6 relative overflow-hidden">
      {/* Inject fonts and animations */}
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Archivo+Narrow:ital,wght@0,400..700;1,400..700&family=Figtree:ital,wght@0,300..900;1,300..900&display=swap');
        
        .font-archivo { font-family: 'Archivo Narrow', sans-serif; }
        .font-figtree { font-family: 'Figtree', sans-serif; }
        
        .animate-grow { transform-origin: bottom; animation: scaleY 1.5s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .animate-fade-in { opacity: 0; animation: fadeIn 1s ease-out forwards; }
        .animate-slide-up { opacity: 0; transform: translateY(20px); animation: slideUp 0.8s ease-out forwards; }
        
        @keyframes scaleY { from { transform: scaleY(0); } to { transform: scaleY(1); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
      `}} />

      <div className="font-figtree max-w-7xl w-full grid lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10">
        
        {/* LEFT COLUMN: Copy (spans 5 cols) */}
        <div className="lg:col-span-5 max-w-xl space-y-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div>
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="h-px w-8 bg-[#E61E26]"></span>
              <span className="text-[#E61E26] font-archivo font-bold uppercase tracking-wider text-sm">
                Patent Pending
              </span>
            </div>
            <h2 className="font-archivo text-5xl md:text-6xl font-bold uppercase leading-[0.95] tracking-tight text-[#1D2939]">
              The Brain<br/>Omega Index
            </h2>
          </div>
          
          <div className="space-y-6 text-lg text-slate-600">
            <p>
              A single, actionable score to measure your cognitive foundation. 
              Our proprietary index synthesizes six critical fatty acid biomarkers into one comprehensive metric.
            </p>
            <p>
              Instead of navigating complex lab values, instantly see where you stand on the clinically validated 0–100 scale, and track your progress from <span className="font-semibold text-[#E61E26]">Needs Attention</span> to <span className="font-semibold text-[#00AEEF]">Optimal</span>.
            </p>
          </div>

          <div className="pt-4">
            <button className="group bg-[#1D2939] text-white px-8 py-4 rounded-full font-archivo font-bold uppercase tracking-wide hover:bg-[#00AEEF] transition-all duration-300 flex items-center gap-3">
              Get Your Test
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: The Gauge Metaphor (spans 7 cols) */}
        <div className="lg:col-span-7 relative h-[600px] flex w-full max-w-2xl mx-auto lg:ml-auto overflow-visible">
          
          {/* Biomarkers List */}
          <div className="hidden md:flex w-48 flex-col justify-between py-6 relative z-10">
            {biomarkers.map((bm, i) => (
              <div 
                key={bm} 
                className="bg-white border border-slate-200 shadow-[0_2px_10px_rgba(0,0,0,0.03)] rounded-lg px-4 py-3.5 text-sm font-semibold text-[#1D2939] text-right transform transition-transform hover:-translate-x-1 animate-fade-in relative group flex items-center justify-between"
                style={{ animationDelay: `${0.3 + (i * 0.1)}s`, opacity: 0 }}
              >
                <Activity className="w-4 h-4 text-slate-300 group-hover:text-[#00AEEF] transition-colors" />
                <span>{bm}</span>
                {/* Connection point dot */}
                <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-slate-50 border-2 border-slate-300 z-20 group-hover:border-[#00AEEF] transition-colors"></div>
              </div>
            ))}
          </div>

          {/* SVG Connecting Lines (desktop only) */}
          <div className="hidden md:block flex-1 relative min-w-[100px]">
            {mounted && (
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                {biomarkers.map((_, i) => (
                  <path 
                    key={i}
                    d={`M 0 ${yPercents[i]} C 60 ${yPercents[i]}, 40 50, 100 50`}
                    fill="none"
                    stroke="#cbd5e1"
                    strokeWidth="1.5"
                    vectorEffect="non-scaling-stroke"
                    className="animate-fade-in"
                    style={{ animationDelay: `${0.8 + (i * 0.1)}s`, opacity: 0 }}
                  />
                ))}
              </svg>
            )}
            {/* Connection dot at the gauge base */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-4 h-4 rounded-full bg-[#1D2939] border-2 border-white z-20 shadow-md animate-fade-in" style={{ animationDelay: '1.4s', opacity: 0 }}></div>
          </div>

          {/* Vertical Gauge */}
          <div className="w-24 md:w-32 relative flex h-full md:ml-4 overflow-visible">
            
            {/* The Bar */}
            <div className="w-16 md:w-20 h-full flex flex-col-reverse rounded-full overflow-hidden bg-white shadow-[inset_0_4px_12px_rgba(0,0,0,0.1)] border-2 border-white z-10 relative">
              
              {/* Needs Attention: 0-44 */}
              <div className="w-full bg-[#E61E26] animate-grow relative group" style={{ height: '45%', animationDelay: '0.2s', transform: 'scaleY(0)' }}>
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              
              {/* Building: 45-79 */}
              <div className="w-full bg-[#FDBA16] animate-grow relative group" style={{ height: '35%', animationDelay: '0.4s', transform: 'scaleY(0)' }}>
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              
              {/* Optimal: 80-100 */}
              <div className="w-full bg-[#00AEEF] animate-grow relative group" style={{ height: '20%', animationDelay: '0.6s', transform: 'scaleY(0)' }}>
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>

              {/* Ruler Markings */}
              <div className="absolute inset-0 w-full h-full pointer-events-none flex flex-col-reverse z-20">
                {[0, 20, 40, 60, 80, 100].map(mark => (
                  <div key={mark} className="absolute w-6 border-b-2 border-white/60" style={{ bottom: `${mark}%` }}></div>
                ))}
              </div>
            </div>

            {/* Labels (Right of gauge) */}
            <div className="flex-1 relative ml-4 h-full pointer-events-none hidden sm:block">
              <div className="absolute flex flex-col justify-center animate-fade-in" style={{ bottom: '22.5%', transform: 'translateY(50%)', animationDelay: '1s', opacity: 0 }}>
                <span className="text-[#E61E26] font-archivo font-bold uppercase text-xs md:text-sm tracking-widest mb-0.5">Needs Attention</span>
                <span className="text-slate-500 text-xs font-bold">0 – 44</span>
              </div>
              <div className="absolute flex flex-col justify-center animate-fade-in" style={{ bottom: '62.5%', transform: 'translateY(50%)', animationDelay: '1.2s', opacity: 0 }}>
                <span className="text-[#FDBA16] font-archivo font-bold uppercase text-xs md:text-sm tracking-widest mb-0.5">Building</span>
                <span className="text-slate-500 text-xs font-bold">45 – 79</span>
              </div>
              <div className="absolute flex flex-col justify-center animate-fade-in" style={{ bottom: '90%', transform: 'translateY(50%)', animationDelay: '1.4s', opacity: 0 }}>
                <span className="text-[#00AEEF] font-archivo font-bold uppercase text-xs md:text-sm tracking-widest mb-0.5">Optimal</span>
                <span className="text-slate-500 text-xs font-bold">80 – 100</span>
              </div>
            </div>

            {/* The 84 Marker Plaque */}
            <div className="absolute z-30 animate-fade-in flex items-center" style={{ bottom: '84%', left: '-1rem', transform: 'translateY(50%)', animationDelay: '1.8s', opacity: 0 }}>
              <div className="bg-[#1D2939] text-white w-16 h-16 rounded-full flex items-center justify-center shadow-xl border-4 border-[#F0F4F8] relative z-10 transition-transform hover:scale-105 cursor-default">
                <span className="font-archivo font-bold text-2xl leading-none">84</span>
              </div>
              <div className="ml-3 bg-white text-[#1D2939] px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider shadow-lg border border-slate-100 flex items-center whitespace-nowrap hidden sm:flex">
                <div className="w-2 h-2 rounded-full bg-[#00AEEF] mr-2 animate-pulse"></div>
                Your Score
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
