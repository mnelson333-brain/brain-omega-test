import React, { useEffect, useState } from 'react';
import './_group.css';

export default function RadialDial() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  const score = 84;
  const maxScore = 100;
  
  // For SVG viewBox 0 0 400 250
  const cx = 200;
  const cy = 200;
  const r = 160;
  const strokeWidth = 24;
  
  // Need to draw three segments. Total arc is 180 degrees.
  const polarToCartesian = (centerX: number, centerY: number, radius: number, angleInDegrees: number) => {
    const angleInRadians = (angleInDegrees - 180) * Math.PI / 180.0;
    return {
      x: centerX + (radius * Math.cos(angleInRadians)),
      y: centerY + (radius * Math.sin(angleInRadians))
    };
  };

  const describeArc = (x: number, y: number, radius: number, startAngle: number, endAngle: number) => {
    const start = polarToCartesian(x, y, radius, endAngle);
    const end = polarToCartesian(x, y, radius, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
    return [
      "M", start.x, start.y, 
      "A", radius, radius, 0, largeArcFlag, 0, end.x, end.y
    ].join(" ");
  };

  // Percentages mapping to angles (0 to 180)
  // Needs Attention: 0-44
  // Building: 45-79
  // Optimal: 80-100
  const tiers = [
    { name: "Needs Attention", color: "#E61E26", startPct: 0, endPct: 44.5 },
    { name: "Building", color: "#FDBA16", startPct: 44.5, endPct: 79.5 },
    { name: "Optimal", color: "#00AEEF", startPct: 79.5, endPct: 100 }
  ];

  const getAngle = (pct: number) => (pct / 100) * 180;
  
  // Marker angle
  const scoreAngle = getAngle(score) - 90; // for rotation relative to top dead center if it was a full circle, wait.
  // Actually, angle from left (0) to right (180).
  // Left is -90deg rotation in CSS if origin is bottom center?
  // Our polar coordinates: 0 is left (-180 in math), 180 is right (0 in math).
  // For CSS rotate, 0deg is pointing up. So left is -90deg. Right is +90deg.
  // We want to map 0-100 to -90 to +90.
  const needleRotation = -90 + (score / maxScore) * 180;

  const biomarkers = [
    { name: "DHA", value: "Optimal", color: "text-[#00AEEF]" },
    { name: "EPA", value: "Optimal", color: "text-[#00AEEF]" },
    { name: "Omega 3 Index", value: "Building", color: "text-[#FDBA16]" },
    { name: "AA/EPA Ratio", value: "Needs Attention", color: "text-[#E61E26]" },
    { name: "Omega 6/Omega 3", value: "Optimal", color: "text-[#00AEEF]" },
    { name: "Oleic Acid", value: "Building", color: "text-[#FDBA16]" }
  ];

  return (
    <section className="radial-dial-container min-h-[900px] w-full flex flex-col items-center justify-center p-6 lg:p-12 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00AEEF] opacity-[0.03] rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-800/20 via-[#1D2939]/0 to-[#1D2939]/0 pointer-events-none" />

      <div className="max-w-5xl w-full z-10 flex flex-col items-center">
        
        {/* Header */}
        <div className="text-center mb-16 fade-in-up">
          <div className="inline-flex items-center justify-center px-3 py-1 mb-4 rounded-full border border-slate-700 bg-slate-800/50 backdrop-blur-sm text-xs font-medium tracking-wide uppercase text-slate-300">
            Patent Pending
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white mb-4">
            The Brain Omega Index
          </h2>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
            A comprehensive 0–100 score computed from six critical blood biomarkers, providing a clear picture of your cognitive foundation.
          </p>
        </div>

        {/* The Dial */}
        <div className="relative w-full max-w-2xl mx-auto mb-16 fade-in-up" style={{ animationDelay: '0.4s' }}>
          
          <div className="relative aspect-[2/1] w-full flex justify-center items-end">
            <svg viewBox="0 0 400 220" className="w-full h-full overflow-visible drop-shadow-2xl">
              <defs>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
                
                <linearGradient id="grad-red" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#E61E26" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#E61E26" />
                </linearGradient>
                <linearGradient id="grad-gold" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FDBA16" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#FDBA16" />
                </linearGradient>
                <linearGradient id="grad-cyan" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#00AEEF" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#00AEEF" />
                </linearGradient>
              </defs>

              {/* Background Track */}
              <path 
                d={describeArc(cx, cy, r, 0, 180)}
                fill="none"
                stroke="#2a3b52"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                className="opacity-50"
              />

              {/* Tiers */}
              {tiers.map((tier, i) => {
                const startAngle = getAngle(tier.startPct);
                const endAngle = getAngle(tier.endPct);
                // Slightly inset start/end to create gaps between segments
                const gap = 1;
                const pathData = describeArc(cx, cy, r, startAngle + (i === 0 ? 0 : gap), endAngle - (i === 2 ? 0 : gap));
                
                // Calculate stroke-dasharray based on length
                // length = 2 * PI * r * (angle / 360)
                const length = 2 * Math.PI * r * ((endAngle - startAngle) / 360);
                
                return (
                  <path
                    key={tier.name}
                    d={pathData}
                    fill="none"
                    stroke={tier.color}
                    strokeWidth={strokeWidth}
                    strokeLinecap={i === 0 ? "round" : i === 2 ? "round" : "butt"}
                    className={`dial-arc dial-arc-delay-${i + 1}`}
                    style={{
                      strokeDasharray: length + 20,
                      strokeDashoffset: mounted ? 0 : length + 20,
                      transition: "stroke-dashoffset 1s cubic-bezier(0.2, 0.8, 0.2, 1) ease-out",
                      transitionDelay: `${i * 0.2}s`
                    }}
                  />
                );
              })}

              {/* Tier Labels on Arc */}
              <text x="70" y="160" fill="#E61E26" className="text-[10px] font-bold uppercase tracking-wider font-display opacity-80" transform="rotate(-30 70 160)">Needs Attention</text>
              <text x="180" y="25" fill="#FDBA16" className="text-[10px] font-bold uppercase tracking-wider font-display opacity-80">Building</text>
              <text x="325" y="150" fill="#00AEEF" className="text-[10px] font-bold uppercase tracking-wider font-display opacity-80" transform="rotate(30 325 150)">Optimal</text>

              {/* Needle/Marker */}
              <g 
                className="needle-group" 
                style={mounted ? { transform: `rotate(${needleRotation}deg)` } : { transform: 'rotate(-90deg)' }}
              >
                {/* Needle Base Line */}
                <line x1="200" y1="200" x2="200" y2="40" stroke="#fff" strokeWidth="2" strokeDasharray="4 4" opacity="0.3" />
                {/* Pointer Cap */}
                <circle cx="200" cy="30" r="8" fill="#1D2939" stroke="#fff" strokeWidth="3" filter="url(#glow)" />
                {/* Pointer Tip inside arc */}
                <path d="M 195 20 L 205 20 L 200 10 Z" fill="#fff" />
              </g>

            </svg>
            
            {/* Center Score Display */}
            <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 flex flex-col items-center">
              <div className="font-display text-8xl md:text-[140px] font-bold leading-none text-white tracking-tighter" style={{ textShadow: '0 4px 24px rgba(0,0,0,0.5)' }}>
                {mounted ? score : 0}
              </div>
              <div className="uppercase tracking-[0.2em] text-[#00AEEF] font-bold text-sm md:text-base mt-2 font-display">
                Optimal Score
              </div>
            </div>
          </div>
        </div>

        {/* Stat Chips */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 w-full max-w-4xl mt-12 md:mt-24">
          {biomarkers.map((bio, idx) => (
            <div 
              key={bio.name} 
              className={`radial-chip fade-in-up rounded-xl p-4 md:p-5 flex flex-col justify-between chip-stagger-${idx + 1}`}
            >
              <div className="text-slate-400 text-xs md:text-sm font-medium tracking-wide uppercase mb-3">
                {bio.name}
              </div>
              <div className="flex items-center justify-between">
                <div className={`font-display font-bold uppercase tracking-wider text-sm md:text-base ${bio.color}`}>
                  {bio.value}
                </div>
                {/* Simple graphical indicator */}
                <div className="flex gap-1">
                  <div className={`w-1.5 h-1.5 rounded-full ${bio.value === 'Needs Attention' ? 'bg-[#E61E26]' : 'bg-slate-700'}`} />
                  <div className={`w-1.5 h-1.5 rounded-full ${bio.value === 'Building' || bio.value === 'Optimal' ? bio.value === 'Optimal' ? 'bg-slate-700' : 'bg-[#FDBA16]' : 'bg-slate-700'}`} />
                  <div className={`w-1.5 h-1.5 rounded-full ${bio.value === 'Optimal' ? 'bg-[#00AEEF]' : 'bg-slate-700'}`} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 fade-in-up chip-stagger-6 opacity-60 flex items-center gap-4">
          <div className="h-px w-12 bg-slate-700"></div>
          <span className="font-display uppercase tracking-widest text-xs text-slate-500 font-bold">Comprehensive Biomarker Analysis</span>
          <div className="h-px w-12 bg-slate-700"></div>
        </div>
      </div>
    </section>
  );
}
