import React from "react";
import "./BiomarkerFlow.css";

const BIOMARKERS = [
  "DHA",
  "EPA",
  "Omega 3 Index",
  "AA/EPA Ratio",
  "Omega 6/Omega 3",
  "Oleic Acid"
];

export default function BiomarkerFlow() {
  return (
    <section className="w-full min-h-screen flex items-center justify-center flow-bg font-figtree p-8">
      <div className="max-w-6xl w-full mx-auto flex flex-col items-center">
        {/* Header */}
        <div className="text-center mb-16 max-w-2xl">
          <p className="text-[#00AEEF] font-bold tracking-widest uppercase text-sm mb-3">Patent Pending</p>
          <h1 className="font-archivo text-5xl md:text-6xl font-bold uppercase tracking-tight text-[#1D2939] mb-4">
            Brain Omega Index
          </h1>
          <p className="text-lg text-[#1D2939]/80 leading-relaxed">
            We don't just look at one number. Our proprietary algorithm synthesizes six crucial blood biomarkers into a single, actionable score for your brain health.
          </p>
        </div>

        {/* Pipeline Diagram */}
        <div className="relative w-full flex flex-col md:flex-row items-center justify-between py-12 px-4 md:px-12 rounded-3xl flow-card mb-16 overflow-hidden">
          
          {/* SVG Background Lines */}
          <div className="absolute inset-0 pointer-events-none hidden md:block">
            <svg className="w-full h-full" preserveAspectRatio="none">
              <path d="M 220 80 C 400 80, 450 200, 600 200" className="flow-line" />
              <path d="M 220 140 C 400 140, 450 200, 600 200" className="flow-line" />
              <path d="M 220 200 C 400 200, 450 200, 600 200" className="flow-line" />
              <path d="M 220 260 C 400 260, 450 200, 600 200" className="flow-line" />
              <path d="M 220 320 C 400 320, 450 200, 600 200" className="flow-line" />
              <path d="M 220 380 C 400 380, 450 200, 600 200" className="flow-line" />
              
              {/* Converged Line */}
              <path d="M 680 200 L 850 200" className="flow-line flow-line-active" />
            </svg>
          </div>

          {/* Left: Biomarkers */}
          <div className="flex flex-col gap-4 relative z-10 w-full md:w-56 mb-12 md:mb-0">
            <div className="text-sm font-bold text-[#1D2939]/60 uppercase tracking-widest mb-2 pl-2">Raw Biomarkers</div>
            {BIOMARKERS.map((marker, i) => (
              <div key={i} className="flow-chip rounded-xl p-4 flex items-center justify-between group cursor-default">
                <span className="font-semibold text-[#1D2939]">{marker}</span>
                <div className="w-2 h-2 rounded-full bg-[#1D2939]/20 group-hover:bg-[#00AEEF] transition-colors" />
              </div>
            ))}
          </div>

          {/* Center: Algorithm */}
          <div className="relative z-10 flex flex-col items-center justify-center mb-12 md:mb-0">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-[#1D2939] flex items-center justify-center text-white text-center p-4 shadow-xl border-4 border-white z-10">
              <div>
                <svg className="w-8 h-8 mx-auto mb-2 text-[#00AEEF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
                <div className="font-archivo font-bold text-sm tracking-widest uppercase leading-tight">Proprietary<br/>Analysis</div>
              </div>
            </div>
            {/* Mobile-only connector */}
            <div className="h-16 w-0.5 border-l-2 border-dashed border-[#00AEEF] my-2 md:hidden" />
          </div>

          {/* Right: Score */}
          <div className="relative z-10 flex flex-col items-center">
            <div className="text-sm font-bold text-[#1D2939]/60 uppercase tracking-widest mb-6 text-center">Composite Score</div>
            <div className="w-48 h-48 md:w-56 md:h-56 rounded-full bg-white border-[8px] border-[#00AEEF] flex flex-col items-center justify-center shadow-2xl pulse-ring">
              <span className="font-archivo text-7xl md:text-8xl font-bold text-[#1D2939] leading-none tracking-tighter">84</span>
              <span className="font-bold text-[#00AEEF] tracking-widest uppercase mt-2">Optimal</span>
            </div>
          </div>

        </div>

        {/* Legend */}
        <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border-t-4 border-[#E61E26] shadow-sm">
            <div className="text-3xl font-archivo font-bold text-[#1D2939] mb-1">0–44</div>
            <div className="font-bold text-[#E61E26] uppercase tracking-wider text-sm mb-2">Needs Attention</div>
            <p className="text-[#1D2939]/70 text-sm leading-relaxed">
              Significant fatty acid imbalance. Targeted interventions highly recommended to support brain health.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-2xl border-t-4 border-[#FDBA16] shadow-sm">
            <div className="text-3xl font-archivo font-bold text-[#1D2939] mb-1">45–79</div>
            <div className="font-bold text-[#FDBA16] uppercase tracking-wider text-sm mb-2">Building</div>
            <p className="text-[#1D2939]/70 text-sm leading-relaxed">
              Moderate profile. Opportunities exist to optimize ratios and increase protective omega-3 reserves.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border-t-4 border-[#00AEEF] shadow-sm">
            <div className="text-3xl font-archivo font-bold text-[#1D2939] mb-1">80–100</div>
            <div className="font-bold text-[#00AEEF] uppercase tracking-wider text-sm mb-2">Optimal</div>
            <p className="text-[#1D2939]/70 text-sm leading-relaxed">
              Excellent neuro-protective profile. Ratios indicate robust support for cognitive function and longevity.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}