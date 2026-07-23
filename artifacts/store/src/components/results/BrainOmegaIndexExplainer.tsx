import React, { useEffect, useState } from 'react';
import { tierColor } from '@/data/sampleResults';

const BIOMARKERS = [
  { name: 'DHA', desc: 'Structural foundation', value: '4.8%', tier: 'Optimal' },
  { name: 'EPA', desc: 'Inflammation tone', value: '1.3%', tier: 'Optimal' },
  { name: 'Omega 3 Index', desc: 'Total RBC Omega-3', value: '7.4%', tier: 'Fair' },
  { name: 'AA/EPA', desc: 'Cellular balance', value: '3:1', tier: 'Optimal' },
  { name: 'Omega 6/Omega 3', desc: 'Dietary ratio', value: '3.8:1', tier: 'Optimal' },
  { name: 'Oleic Acid', desc: 'Membrane fluidity', value: '15.4%', tier: 'Fair' },
];

export function BrainOmegaIndexExplainer() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section id="brain-omega-index" className="py-24 bg-[var(--bot-navy)] text-white relative overflow-hidden">
      {/* Background ambient glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00AEEF]/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#E61E26]/10 rounded-full blur-[80px] pointer-events-none" />

      <div className="container px-4 md:px-8 mx-auto max-w-7xl relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-white/5 border border-white/10 text-white font-bold text-[10px] tracking-[0.2em] uppercase mb-8 shadow-sm">
            Patent-Pending Algorithm
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-wider mb-6 uppercase text-white">
            Six Biomarkers.
            <br />
            <span className="text-[#00AEEF]">One Unified Score.</span>
          </h2>
          <p className="text-lg text-white/70 font-medium leading-relaxed">
            The Brain Omega Index synthesizes the complete matrix of red-blood-cell fatty acids into a single, highly actionable number. We don't just measure your levels — we compute how they interact.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto h-[600px] md:h-[700px] flex items-center justify-center">
          
          {/* SVG Connections */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
            <defs>
              <linearGradient id="line-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00AEEF" stopOpacity="0.2" />
                <stop offset="50%" stopColor="#FDBA16" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#E61E26" stopOpacity="0.8" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
            
            {BIOMARKERS.map((_, i) => {
              const angle = (i * 60) * (Math.PI / 180);
              // Calculate points from edge of center circle to edge of outer circles
              // We'll just draw from center to center and let the HTML elements overlay them
              const x1 = '50%';
              const y1 = '50%';
              const radius = 280; // Distance of outer nodes
              
              return (
                <g key={i}>
                  <line 
                    x1={x1} 
                    y1={y1} 
                    x2={`calc(50% + ${Math.sin(angle) * radius}px)`} 
                    y2={`calc(50% - ${Math.cos(angle) * radius}px)`} 
                    stroke="url(#line-grad)" 
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    className={`transition-all duration-1000 ${mounted ? 'opacity-100' : 'opacity-0'}`}
                    style={{ transitionDelay: `${i * 150}ms` }}
                  />
                  {mounted && (
                    <circle r="4" fill="#00AEEF" filter="url(#glow)">
                      <animateMotion 
                        dur="3s" 
                        repeatCount="indefinite" 
                        path={`M calc(50% + ${Math.sin(angle) * radius}px) calc(50% - ${Math.cos(angle) * radius}px) L 50% 50%`}
                        begin={`${i * 0.5}s`}
                      />
                    </circle>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Central Score Node */}
          <div className="relative z-20 flex flex-col items-center justify-center w-56 h-56 rounded-full bg-[var(--bot-navy)] border-4 border-[#00AEEF] shadow-[0_0_50px_rgba(0,174,239,0.3)] animate-pulse-slow">
            <div className="absolute inset-2 rounded-full border border-white/10" />
            <div className="absolute inset-4 rounded-full border border-[#00AEEF]/20 border-dashed animate-spin-slow" />
            
            <div className="text-[10px] font-bold uppercase tracking-widest text-[#00AEEF] mb-2">Brain Omega Index</div>
            <div className="font-display font-bold text-7xl text-white leading-none tracking-tighter mb-2">
              84
            </div>
            <div className="px-3 py-1 bg-[#00AEEF]/20 text-[#00AEEF] rounded-full text-[10px] font-bold uppercase tracking-widest border border-[#00AEEF]/30">
              Optimal
            </div>
          </div>

          {/* Outer Biomarker Nodes */}
          {BIOMARKERS.map((mark, i) => {
            const angle = (i * 60 - 90) * (Math.PI / 180);
            const isMobile = typeof window !== 'undefined' ? window.innerWidth < 768 : false;
            const radius = isMobile ? 140 : 280;
            const top = `calc(50% + ${Math.sin(angle) * radius}px)`;
            const left = `calc(50% + ${Math.cos(angle) * radius}px)`;
            
            return (
              <div 
                key={mark.name}
                className={`absolute z-10 w-40 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center text-center transition-all duration-1000 ${mounted ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}
                style={{ 
                  top, left,
                  transitionDelay: `${i * 150}ms`
                }}
              >
                <div className="w-14 h-14 rounded-full bg-[var(--bot-navy)] border-2 border-white/20 flex items-center justify-center mb-3 shadow-lg relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent" />
                  <span className="font-display font-bold text-sm text-white relative z-10">{mark.value}</span>
                </div>
                <div className="bg-[var(--bot-navy)]/80 backdrop-blur-sm border border-white/10 px-3 py-2 rounded-lg shadow-xl">
                  <div className="font-display font-bold uppercase text-xs text-white tracking-widest mb-1">{mark.name}</div>
                  <div className="text-[9px] uppercase tracking-widest text-white/50">{mark.desc}</div>
                </div>
              </div>
            );
          })}

        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {[
            { range: "0-44", label: "Needs Work", color: "#E61E26", desc: "Significant deficiency in structural and protective fatty acids." },
            { range: "45-79", label: "Fair", color: "#FDBA16", desc: "Baseline levels, but lacking the critical mass for optimal neuroprotection." },
            { range: "80-100", label: "Optimal", color: "#00AEEF", desc: "The clinical target for long-term cognitive health and fluidity." }
          ].map((tier, i) => (
            <div key={tier.label} className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: tier.color, boxShadow: `0 0 10px ${tier.color}` }} />
                <div className="font-display font-bold text-xl text-white">{tier.range}</div>
                <div className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-sm border" style={{ color: tier.color, borderColor: `${tier.color}40`, backgroundColor: `${tier.color}1A` }}>
                  {tier.label}
                </div>
              </div>
              <p className="text-sm text-white/60 font-medium leading-relaxed">{tier.desc}</p>
            </div>
          ))}
        </div>

      </div>

      <style>{`
        .animate-pulse-slow {
          animation: pulse-slow 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        @keyframes pulse-slow {
          0%, 100% { box-shadow: 0 0 40px rgba(0,174,239,0.2); }
          50% { box-shadow: 0 0 80px rgba(0,174,239,0.5); }
        }
        .animate-spin-slow {
          animation: spin 15s linear infinite;
        }
      `}</style>
    </section>
  );
}
