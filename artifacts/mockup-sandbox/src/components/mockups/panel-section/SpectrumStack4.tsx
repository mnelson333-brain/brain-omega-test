import React from "react";
import { Info } from "lucide-react";
import "./_spectrum-stack-4.css";

const miniMarkers = [
  { id: 1, name: "DHA", color: "#00AEEF", score: 85, glow: "glow-cyan" },
  { id: 2, name: "EPA", color: "#00AEEF", score: 78, glow: "glow-cyan" },
  { id: 3, name: "Omega 3 Index", color: "#00AEEF", score: 82, glow: "glow-cyan" },
  { id: 4, name: "AA/EPA", color: "#FDBA16", score: 65, glow: "glow-gold" },
  { id: 5, name: "Omega 6/Omega 3", color: "#FDBA16", score: 70, glow: "glow-gold" },
  { id: 6, name: "Oleic Acid", color: "#FDBA16", score: 60, glow: "glow-gold" },
];

function CircularGauge({ score, color, name, glow }: { score: number, color: string, name: string, glow: string }) {
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center p-4 bg-[#111827] rounded-xl border border-[#334155] shadow-inner relative">
      <div className="relative w-20 h-20 flex items-center justify-center">
        <svg className="w-full h-full" viewBox="0 0 64 64">
          <circle
            className="text-[#1E293B] stroke-current"
            strokeWidth="4"
            fill="transparent"
            r={radius}
            cx="32"
            cy="32"
          />
          <circle
            className={`gauge-ring animate-gauge ${glow}`}
            stroke={color}
            strokeWidth="4"
            strokeLinecap="round"
            fill="transparent"
            r={radius}
            cx="32"
            cy="32"
            style={{
              strokeDasharray: circumference,
              strokeDashoffset: strokeDashoffset,
              '--dasharray': circumference,
              '--dashoffset': strokeDashoffset,
            } as React.CSSProperties}
          />
        </svg>
        <span className="absolute text-white font-bold text-lg">{score}</span>
      </div>
      <span className="mt-3 text-xs font-semibold text-[#94A3B8] uppercase tracking-wider text-center w-full truncate">
        {name}
      </span>
    </div>
  );
}

export function SpectrumStack4() {
  const heroScore = 79;
  const heroRadius = 70;
  const heroCircumference = 2 * Math.PI * heroRadius;
  const heroStrokeDashoffset = heroCircumference - (heroScore / 100) * heroCircumference;

  return (
    <section className="w-full bg-[#F8FAFC] py-24 px-6 md:px-12 font-figtree font-sans text-[#1D2939] overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 xl:gap-24">
        
        {/* Left Column: Context & Brand */}
        <div className="flex-1 flex flex-col justify-center space-y-8 lg:sticky lg:top-24 h-max">
          <div className="space-y-4">
            <p className="text-[#E61E26] font-bold tracking-[0.2em] uppercase text-sm">
              The Panel
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#1D2939] leading-[1.1] tracking-tight">
              Essential brain biomarkers.
            </h2>
            <p className="text-lg md:text-xl text-[#475569] leading-relaxed max-w-xl">
              A standard lipid panel ignores the specific fatty acids that make up your brain's cellular structure. We measure what actually matters for long-term cognitive health.
            </p>
          </div>

          <div className="pt-8 border-t border-[#E2E8F0]">
            <p className="text-xs uppercase tracking-widest text-[#475569] mb-4 font-semibold">Included in the</p>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-black text-[#E61E26] tracking-tight">Brain</span>
              <span className="text-2xl font-light text-[#1D2939] tracking-tight flex items-start">
                Omega Test<sup className="text-[10px] mt-1 ml-0.5">™</sup>
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Gauge Cluster */}
        <div className="flex-[1.2] w-full">
          <div className="bg-[#1D2939] rounded-[2rem] p-8 md:p-10 shadow-2xl border border-[#334155] relative overflow-hidden flex flex-col items-center">
            
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#E61E26] opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#00AEEF] opacity-10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3 pointer-events-none" />
            
            {/* Hero Gauge */}
            <div className="relative z-10 w-full flex flex-col items-center mb-12">
              <div className="flex flex-col items-center text-center mb-8">
                <h3 className="text-white font-black text-2xl uppercase tracking-widest mb-1">Brain Omega Index</h3>
                <p className="text-[#94A3B8] text-sm">Synthesis of 6 structural & functional lipids</p>
              </div>

              <div className="relative w-48 h-48 flex items-center justify-center">
                <svg className="w-full h-full" viewBox="0 0 160 160">
                  <defs>
                    <linearGradient id="heroGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#00AEEF" />
                      <stop offset="100%" stopColor="#E61E26" />
                    </linearGradient>
                  </defs>
                  <circle
                    className="text-[#0F172A] stroke-current"
                    strokeWidth="12"
                    fill="transparent"
                    r={heroRadius}
                    cx="80"
                    cy="80"
                  />
                  <circle
                    className="gauge-ring animate-gauge glow-red"
                    stroke="url(#heroGradient)"
                    strokeWidth="12"
                    strokeLinecap="round"
                    fill="transparent"
                    r={heroRadius}
                    cx="80"
                    cy="80"
                    style={{
                      strokeDasharray: heroCircumference,
                      strokeDashoffset: heroStrokeDashoffset,
                      '--dasharray': heroCircumference,
                      '--dashoffset': heroStrokeDashoffset,
                    } as React.CSSProperties}
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-5xl font-black text-white">{heroScore}</span>
                  <span className="text-[#94A3B8] text-sm font-semibold uppercase tracking-widest mt-1">Score</span>
                </div>
              </div>
            </div>

            {/* Sub Gauges Grid */}
            <div className="w-full grid grid-cols-2 md:grid-cols-3 gap-4 z-10">
              {miniMarkers.map((marker) => (
                <CircularGauge 
                  key={marker.id} 
                  score={marker.score} 
                  color={marker.color} 
                  name={marker.name} 
                  glow={marker.glow}
                />
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default SpectrumStack4;