import React from 'react';
import './_group.css';
import { Card } from "@/components/ui/card";

export default function BrainMap() {
  return (
    <div className="brainmap-container min-h-[900px] h-screen w-full flex flex-col items-center justify-center relative overflow-hidden font-figtree p-8">
      {/* Header */}
      <div className="absolute top-12 text-center max-w-3xl z-10">
        <div className="text-[var(--cyan)] font-archivo font-bold uppercase tracking-[0.2em] text-sm mb-4">
          Patent Pending
        </div>
        <h1 className="text-5xl md:text-7xl font-archivo font-bold text-[var(--navy)] uppercase leading-none tracking-tight mb-6">
          Brain Omega Index
        </h1>
        <p className="text-lg md:text-xl text-[var(--navy)]/70 max-w-2xl mx-auto leading-relaxed">
          Six vital blood biomarkers. One single composite score. An instantly understandable picture of your cognitive health potential.
        </p>
      </div>

      {/* Main Diagram Area */}
      <div className="relative w-full max-w-5xl h-[500px] mt-32 flex items-center justify-center">
        
        {/* Central Brain SVG with Score */}
        <div className="relative w-[320px] h-[320px] z-20 flex items-center justify-center brain-glow">
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M100 20C100 20 60 10 40 40C20 70 20 110 50 140C65 155 80 170 100 180C120 170 135 155 150 140C180 110 180 70 160 40C140 10 100 20 100 20Z" 
                  stroke="var(--navy)" strokeWidth="2" fill="var(--bg)" opacity="0.9" />
            <path d="M100 20V180M50 80C50 80 70 90 100 80M150 80C150 80 130 90 100 80M40 110C40 110 60 120 100 110M160 110C160 110 140 120 100 110M60 50C60 50 80 60 100 50M140 50C140 50 120 60 100 50" 
                  stroke="var(--cyan)" strokeWidth="1" strokeOpacity="0.5" />
            <circle cx="100" cy="100" r="45" fill="var(--bg)" />
            <circle cx="100" cy="100" r="45" stroke="var(--cyan)" strokeWidth="3" strokeDasharray="4 4" />
          </svg>
          <div className="absolute flex flex-col items-center justify-center">
            <span className="font-archivo text-6xl font-bold text-[var(--cyan)] leading-none">84</span>
            <span className="text-[var(--navy)]/60 text-xs font-bold uppercase tracking-wider mt-1">Score</span>
          </div>
        </div>

        {/* Left Biomarkers */}
        <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between py-12 w-64 z-30">
          <BiomarkerItem label="DHA" desc="Structural brain fat" align="right" />
          <BiomarkerItem label="EPA" desc="Anti-inflammatory" align="right" />
          <BiomarkerItem label="Omega 3 Index" desc="Red blood cell saturation" align="right" />
        </div>
        
        {/* Right Biomarkers */}
        <div className="absolute right-0 top-0 bottom-0 flex flex-col justify-between py-12 w-64 z-30">
          <BiomarkerItem label="AA/EPA Ratio" desc="Inflammatory balance" align="left" />
          <BiomarkerItem label="Omega 6/3 Ratio" desc="Dietary balance" align="left" />
          <BiomarkerItem label="Oleic Acid" desc="Myelin sheath health" align="left" />
        </div>

        {/* Connection Lines (Decorative) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" z-index="10">
          {/* Left lines */}
          <line x1="250" y1="120" x2="400" y2="200" className="biomarker-line" />
          <line x1="250" y1="250" x2="380" y2="250" className="biomarker-line" />
          <line x1="250" y1="380" x2="400" y2="300" className="biomarker-line" />
          
          {/* Right lines */}
          <line x1="774" y1="120" x2="624" y2="200" className="biomarker-line" />
          <line x1="774" y1="250" x2="644" y2="250" className="biomarker-line" />
          <line x1="774" y1="380" x2="624" y2="300" className="biomarker-line" />
        </svg>

      </div>

      {/* Tiers Scale */}
      <div className="absolute bottom-16 w-full max-w-4xl px-8 z-20">
        <div className="mb-4 text-center">
          <span className="font-archivo font-bold text-lg uppercase tracking-widest text-[var(--navy)]">Interpreting Your Score</span>
        </div>
        
        <div className="flex w-full h-4 rounded-full overflow-hidden mb-6">
          <div className="w-[45%] h-full bg-[var(--red)]" />
          <div className="w-[35%] h-full bg-[var(--gold)]" />
          <div className="w-[20%] h-full bg-[var(--cyan)] relative">
            {/* Score Indicator */}
            <div className="absolute top-1/2 left-[20%] -translate-y-1/2 -translate-x-1/2 w-4 h-8 bg-white rounded-sm border-2 border-[var(--navy)] shadow-md z-10" />
          </div>
        </div>

        <div className="flex justify-between w-full text-sm font-bold uppercase tracking-wider">
          <div className="flex flex-col text-[var(--red)]">
            <span>Needs Attention</span>
            <span className="opacity-70 text-xs">0–44</span>
          </div>
          <div className="flex flex-col text-[var(--gold)] text-center">
            <span>Building</span>
            <span className="opacity-70 text-xs">45–79</span>
          </div>
          <div className="flex flex-col text-[var(--cyan)] text-right">
            <span>Optimal</span>
            <span className="opacity-70 text-xs">80–100</span>
          </div>
        </div>
      </div>
      
    </div>
  );
}

function BiomarkerItem({ label, desc, align }: { label: string, desc: string, align: 'left' | 'right' }) {
  return (
    <div className={`flex flex-col ${align === 'right' ? 'text-right items-end' : 'text-left items-start'}`}>
      <div className="bg-white/50 backdrop-blur-sm border border-[var(--navy)]/10 px-4 py-2 rounded-lg shadow-sm">
        <h3 className="font-archivo font-bold text-xl text-[var(--navy)] uppercase tracking-wide">{label}</h3>
        <p className="text-sm text-[var(--navy)]/60 font-medium">{desc}</p>
      </div>
    </div>
  );
}
