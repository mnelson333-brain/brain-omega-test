import React, { useEffect, useState } from "react";
import "./IndexGauge.css";
import { ArrowRight, CheckCircle2, ChevronRight, Activity, Brain, Droplets, ShieldCheck, Microscope, Info } from "lucide-react";

export function IndexGauge() {
  const [scrolled, setScrolled] = useState(false);
  const [scoreLoaded, setScoreLoaded] = useState(false);
  const [score, setScore] = useState(0);
  
  const targetScore = 82; // Example optimal score

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    
    // Simulate score counting up and gauge sweep
    setTimeout(() => {
      setScoreLoaded(true);
      let current = 0;
      const interval = setInterval(() => {
        current += 2;
        if (current >= targetScore) {
          setScore(targetScore);
          clearInterval(interval);
        } else {
          setScore(current);
        }
      }, 30);
    }, 300);
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const ctaClick = () => alert("Redirecting to checkout");

  // Gauge calculations
  const radius = 90;
  const circumference = 2 * Math.PI * radius;
  // Sweep from -225deg to 45deg = 270deg total
  const sweepAngle = 270;
  const dashArray = (sweepAngle / 360) * circumference;
  const emptyOffset = circumference - dashArray;
  
  // Progress calculations
  const progressPct = scoreLoaded ? Math.min(Math.max(targetScore, 0), 100) / 100 : 0;
  const progressOffset = circumference - (dashArray * progressPct) - emptyOffset;
  
  // Marker coordinate
  const angleDeg = -225 + (sweepAngle * progressPct);
  const angleRad = (angleDeg * Math.PI) / 180;
  const gx = 100 + radius * Math.cos(angleRad);
  const gy = 100 + radius * Math.sin(angleRad);
  
  // Determine color based on target
  const isOptimal = targetScore >= 80;
  const isFair = targetScore >= 45 && targetScore < 80;
  const gaugeColor = isOptimal ? "var(--bot-cyan)" : isFair ? "var(--bot-amber)" : "var(--bot-red)";
  const statusLabel = isOptimal ? "Optimal" : isFair ? "Fair" : "Needs Work";

  return (
    <div className="ig-root min-h-screen">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[var(--bot-border)] py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/__mockup/images/brand-bot-logo.png" alt="Brain Omega Test" className="h-8 object-contain" />
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-bold tracking-widest uppercase text-[var(--bot-navy)]">
            <a href="#science" className="hover:text-[var(--bot-cyan)] transition-colors">Science</a>
            <a href="#biomarkers" className="hover:text-[var(--bot-cyan)] transition-colors">Biomarkers</a>
            <a href="#report" className="hover:text-[var(--bot-cyan)] transition-colors">Report</a>
          </div>
          <button 
            onClick={ctaClick}
            className="bg-[var(--bot-navy)] hover:bg-[#0F172A] text-white px-6 py-2.5 rounded-full text-sm font-bold tracking-wider uppercase transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            Order Kit
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-24 px-6 overflow-hidden relative flex flex-col justify-center min-h-[90vh]">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[var(--bot-navy)] -skew-x-12 translate-x-32 -z-10 hidden lg:block"></div>
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-[var(--bot-cyan)] opacity-[0.03] rounded-full blur-[100px] -z-10 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
          <div className="max-w-2xl relative z-10">
            <div className="ig-animate-fade-up inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[var(--bot-border)] text-[10px] font-bold uppercase tracking-widest text-[var(--bot-navy)] mb-8 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--bot-cyan)] animate-pulse"></span>
              Quantitative Baseline
            </div>
            
            <h1 className="ig-animate-fade-up ig-delay-1 font-display text-5xl md:text-7xl font-bold text-[var(--bot-navy)] leading-[1.05] mb-6">
              Precision metrics for <br/>
              <span className="ig-spectrum-text">brain health.</span>
            </h1>
            
            <p className="ig-animate-fade-up ig-delay-2 text-lg md:text-xl text-[var(--bot-text)] mb-10 leading-relaxed font-medium">
              Don't guess with your cellular architecture. The Brain Omega Test measures the exact levels of DHA and EPA in your red blood cell membranes, distilling complex lipid data into one actionable index.
            </p>
            
            <div className="ig-animate-fade-up ig-delay-3 flex flex-col sm:flex-row items-center gap-6">
              <button 
                onClick={ctaClick}
                className="w-full sm:w-auto bg-[var(--bot-cyan)] hover:bg-[#009EDB] text-white px-8 py-4 rounded-full text-base font-bold tracking-wide uppercase transition-all shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                Order Your Kit <ArrowRight className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2 text-sm font-bold text-[var(--bot-text)] uppercase tracking-wider">
                <Microscope className="w-5 h-5 text-[var(--bot-navy)]" />
                CLIA-Certified
              </div>
            </div>
          </div>

          <div className="ig-animate-fade-up ig-delay-4 relative flex justify-center lg:justify-end perspective-1000 z-10">
            {/* The Hero Score Visualization */}
            <div className="ig-glass rounded-[2rem] p-10 relative z-10 w-full max-w-md transform-gpu rotate-y-[-5deg] rotate-x-[5deg]">
              <div className="ig-glow-bg"></div>
              <div className="flex justify-between items-start mb-8 relative z-10">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--bot-text)] mb-1 flex items-center gap-2">
                    <img src="/__mockup/images/brand-bot-icon.svg" className="w-4 h-4 opacity-50" />
                    Primary Output
                  </div>
                  <h2 className="font-display font-bold text-2xl text-[var(--bot-navy)]">Brain Omega Index</h2>
                </div>
                <div className="text-right">
                  <div className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border ${isOptimal ? 'text-[var(--bot-cyan)] border-[var(--bot-cyan)] bg-[#CFFAFE]' : isFair ? 'text-[var(--bot-amber)] border-[var(--bot-amber)] bg-[#FEF3C7]' : 'text-[var(--bot-red)] border-[var(--bot-red)] bg-[#FEE2E2]'}`}>
                    {statusLabel}
                  </div>
                </div>
              </div>

              <div className="relative w-full max-w-[320px] mx-auto aspect-square flex items-center justify-center z-10">
                 {/* Background Track */}
                 <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full transform">
                   {/* Full 270deg track */}
                   <circle 
                     cx="100" cy="100" r={radius} 
                     fill="none" 
                     className="ig-gauge-track" 
                     strokeWidth="16" 
                     strokeDasharray={`${dashArray} ${circumference}`}
                     strokeDashoffset={-emptyOffset/2}
                     transform="rotate(135 100 100)"
                   />
                 </svg>
                 
                 {/* Progress Sweep */}
                 <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full transform">
                   <circle 
                     cx="100" cy="100" r={radius} 
                     fill="none" 
                     stroke="url(#gauge-gradient)" 
                     strokeWidth="16" 
                     className="ig-gauge-progress"
                     strokeDasharray={`${dashArray} ${circumference}`}
                     strokeDashoffset={progressOffset}
                     transform="rotate(135 100 100)"
                   />
                   <defs>
                     <linearGradient id="gauge-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                       <stop offset="0%" stopColor="var(--bot-red)" />
                       <stop offset="50%" stopColor="var(--bot-amber)" />
                       <stop offset="100%" stopColor="var(--bot-cyan)" />
                     </linearGradient>
                   </defs>
                 </svg>

                 {/* Ticks & Zones */}
                 <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full transform pointer-events-none">
                    {/* 45 divider */}
                    <line x1="100" y1="10" x2="100" y2="20" stroke="var(--bot-bg)" strokeWidth="4" transform="rotate(-45 100 100)" />
                    {/* 80 divider */}
                    <line x1="100" y1="10" x2="100" y2="20" stroke="var(--bot-bg)" strokeWidth="4" transform="rotate(45 100 100)" />
                 </svg>
                 
                 {/* Marker dot */}
                 {scoreLoaded && (
                   <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full drop-shadow-md ig-marker-fade">
                     <circle cx={gx.toFixed(1)} cy={gy.toFixed(1)} r="14" fill="white" stroke={gaugeColor} strokeWidth="4" />
                     <circle cx={gx.toFixed(1)} cy={gy.toFixed(1)} r="4" fill={gaugeColor} />
                   </svg>
                 )}
                 
                 <div className="absolute inset-0 flex flex-col items-center justify-center pt-4">
                   <span className="font-display font-bold text-7xl text-[var(--bot-navy)] tracking-tighter tabular-nums leading-none">
                     {score}
                   </span>
                   <span className="text-xl text-[var(--bot-text)] font-sans font-bold tracking-widest uppercase mt-1">/ 100</span>
                 </div>
              </div>

              {/* Sub-metrics */}
              <div className="mt-8 grid grid-cols-2 gap-4 relative z-10 border-t border-[var(--bot-border)] pt-6">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--bot-text)] mb-1">DHA Level</div>
                  <div className="flex items-baseline gap-1">
                    <span className="font-display font-bold text-2xl text-[var(--bot-cyan)]">5.2</span>
                    <span className="text-xs text-[var(--bot-text)] font-bold">%</span>
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--bot-text)] mb-1">Omega-3 Index</div>
                  <div className="flex items-baseline gap-1">
                    <span className="font-display font-bold text-2xl text-[var(--bot-cyan)]">8.4</span>
                    <span className="text-xs text-[var(--bot-text)] font-bold">%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Science Quote Section */}
      <section id="science" className="py-32 px-6 bg-white border-y border-[var(--bot-border)] relative">
        <div className="max-w-4xl mx-auto text-center">
          <img src="/__mockup/images/brand-bot-icon.svg" className="w-16 h-16 mx-auto mb-10 opacity-10" />
          <h2 className="font-display text-3xl md:text-5xl font-bold text-[var(--bot-navy)] mb-10 leading-[1.2]">
            "Risk for incident AD in the highest RBC DHA quintile (Q5) was <span className="text-[var(--bot-cyan)]">49% lower</span> compared with the lowest quintile (Q1)."
          </h2>
          <div className="flex items-center justify-center gap-3 text-sm font-bold uppercase tracking-widest text-[var(--bot-text)]">
            <span className="w-8 h-[1px] bg-[var(--bot-border)]"></span>
            Sala-Vila et al., Nutrients 2022
            <span className="w-8 h-[1px] bg-[var(--bot-border)]"></span>
          </div>
        </div>
      </section>

      {/* What Moves the Number */}
      <section id="biomarkers" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 border-b border-[var(--bot-border)] pb-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-4xl md:text-5xl font-bold text-[var(--bot-navy)] mb-4">Inside the Index</h2>
              <p className="text-xl text-[var(--bot-text)] font-medium">
                Standard blood panels ignore these essential fatty acids. We analyze the 5 cellular biomarkers that define your baseline.
              </p>
            </div>
            <div className="hidden md:flex gap-2">
              <span className="w-3 h-3 rounded-full bg-[var(--bot-red)]"></span>
              <span className="w-3 h-3 rounded-full bg-[var(--bot-amber)]"></span>
              <span className="w-3 h-3 rounded-full bg-[var(--bot-cyan)]"></span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "DHA", desc: "The primary structural lipid of the brain. Critical for cognitive function and cellular membrane integrity.", color: "cyan" },
              { name: "EPA", desc: "Crucial for modulating cellular inflammation response and supporting systemic mood.", color: "cyan" },
              { name: "Omega-3 Index", desc: "Total combined EPA and DHA in your red blood cell membranes.", color: "cyan" },
              { name: "AA:EPA Ratio", desc: "The balance between pro-inflammatory (AA) and anti-inflammatory (EPA) fatty acids.", color: "amber" },
              { name: "Omega-6:Omega-3", desc: "Your overall essential fatty acid ratio reflecting dietary inflammatory status.", color: "red" }
            ].map((marker, i) => (
              <div key={i} className="bg-white rounded-3xl p-8 border border-[var(--bot-border)] hover:border-[var(--bot-cyan)] transition-colors group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--bot-bg)] rounded-bl-full -z-10 group-hover:bg-[#CFFAFE] transition-colors"></div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--bot-text)] mb-8">Biomarker 0{i+1}</div>
                <h3 className="font-display text-2xl font-bold text-[var(--bot-navy)] mb-4">{marker.name}</h3>
                <p className="text-[var(--bot-text)] leading-relaxed font-medium">{marker.desc}</p>
              </div>
            ))}
            
            <div className="bg-[var(--bot-navy)] rounded-3xl p-8 text-white flex flex-col justify-center relative overflow-hidden group hover:scale-[1.02] transition-transform cursor-pointer" onClick={ctaClick}>
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--bot-navy)] to-black z-0"></div>
              <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-[var(--bot-cyan)] opacity-20 rounded-full blur-[50px] z-0"></div>
              <div className="relative z-10">
                <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--bot-cyan)] mb-4">The Synthesis</div>
                <h3 className="font-display text-3xl font-bold mb-4">One Unified Score</h3>
                <p className="text-gray-300 leading-relaxed mb-8 font-medium">We weigh all 5 biomarkers to generate your personalized Brain Omega Index.</p>
                <div className="flex items-center gap-2 text-white font-bold text-sm uppercase tracking-widest group-hover:text-[var(--bot-cyan)] transition-colors">
                  View Sample Report <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Report Dashboard Preview */}
      <section id="report" className="py-32 px-6 bg-[var(--bot-bg)] border-t border-[var(--bot-border)]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-5">
            <div className="text-[var(--bot-cyan)] text-[10px] font-bold uppercase tracking-widest mb-4">Your Digital Dashboard</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-[var(--bot-navy)]">Clarity, delivered.</h2>
            <p className="text-lg text-[var(--bot-text)] mb-8 leading-relaxed font-medium">
              Your results live in a secure digital dashboard. We synthesize raw laboratory data into clear visual spectrums, track your progress over time, and provide actionable next steps.
            </p>
            <ul className="space-y-5 mb-10">
              {["Clear visual spectrums for every marker", "Personalized dietary shift recommendations", "Retest timeline planning", "Downloadable PDF for your physician"].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-[var(--bot-navy)] font-bold">
                  <div className="w-8 h-8 rounded-full bg-white border border-[var(--bot-border)] flex items-center justify-center shrink-0 shadow-sm">
                    <CheckCircle2 className="w-4 h-4 text-[var(--bot-cyan)]" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            <button 
              onClick={ctaClick}
              className="bg-[var(--bot-navy)] text-white px-8 py-4 rounded-full text-sm font-bold tracking-widest uppercase hover:bg-[#0F172A] transition-colors shadow-lg w-full sm:w-auto"
            >
              Order Your Kit
            </button>
          </div>
          
          <div className="lg:col-span-7 relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-[var(--bot-cyan)] to-[var(--bot-red)] rounded-[2rem] transform rotate-2 scale-105 opacity-20 blur-xl"></div>
            <img 
              src="/__mockup/images/bot-kit-direct.png" 
              alt="Dashboard Preview" 
              className="relative z-10 w-full rounded-[2rem] shadow-2xl border border-[var(--bot-border)] object-cover bg-white"
            />
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-32 px-6 text-center bg-white border-t border-[var(--bot-border)] relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[var(--bot-bg)] rounded-full blur-[80px] -z-10"></div>
        <div className="max-w-3xl mx-auto relative z-10">
          <img src="/__mockup/images/brand-bot-icon.svg" className="w-16 h-16 mx-auto mb-8" />
          <h2 className="font-display text-5xl font-bold text-[var(--bot-navy)] mb-6">Ready to find your baseline?</h2>
          <p className="text-xl text-[var(--bot-text)] mb-10 font-medium">Get the clinical-grade at-home test for $149.</p>
          <button 
            onClick={ctaClick}
            className="bg-[var(--bot-cyan)] hover:bg-[#009EDB] text-white px-10 py-5 rounded-full text-lg font-bold tracking-wider uppercase transition-all shadow-xl hover:-translate-y-1 inline-flex items-center gap-3"
          >
            Order The Test <ArrowRight className="w-6 h-6" />
          </button>
          <div className="mt-10 flex flex-wrap justify-center gap-8 text-sm font-bold uppercase tracking-widest text-[var(--bot-navy)]">
             <span className="flex items-center gap-2"><Droplets className="w-5 h-5 text-[var(--bot-cyan)]" /> Simple finger prick</span>
             <span className="flex items-center gap-2"><Activity className="w-5 h-5 text-[var(--bot-cyan)]" /> Results in 2 weeks</span>
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="py-10 px-6 bg-[var(--bot-navy)] text-white text-sm text-center md:text-left">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4 font-bold uppercase tracking-wider text-xs">
            <img src="/__mockup/images/brand-bot-logo.png" className="h-5 brightness-0 invert" />
            <span className="text-gray-400">© {new Date().getFullYear()} Brain Omega Test</span>
          </div>
          <div className="flex gap-8 font-bold uppercase tracking-wider text-xs text-gray-400">
            <a href="#" className="hover:text-[var(--bot-cyan)] transition-colors">Terms</a>
            <a href="#" className="hover:text-[var(--bot-cyan)] transition-colors">Privacy</a>
            <a href="#" className="hover:text-[var(--bot-cyan)] transition-colors">Contact</a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-8 text-[10px] text-gray-500 max-w-4xl text-left uppercase tracking-widest leading-relaxed">
          *These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.
        </div>
      </footer>
    </div>
  );
}
