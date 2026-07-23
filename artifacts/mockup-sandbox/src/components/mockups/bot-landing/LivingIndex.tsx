import React, { useEffect, useState } from "react";
import "./LivingIndex.css";
import { ArrowRight, CheckCircle2, Activity, Droplets, Microscope } from "lucide-react";

const HERO_STATES = [
  { score: 32, label: "Needs Work", color: "var(--bot-red)", bgClass: "bg-[#FEE2E2]", dha: "1.9%", o3: "3.8%" },
  { score: 61, label: "Fair", color: "var(--bot-amber)", bgClass: "bg-[#FEF3C7]", dha: "2.5%", o3: "5.1%" },
  { score: 88, label: "Optimal", color: "var(--bot-cyan)", bgClass: "bg-[#CFFAFE]", dha: "4.8%", o3: "8.5%" }
];

export function LivingIndex() {
  const [scrolled, setScrolled] = useState(false);
  const [stateIndex, setStateIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setStateIndex((prev) => (prev + 1) % HERO_STATES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const ctaClick = () => alert("Redirecting to checkout");

  const currentState = HERO_STATES[stateIndex];
  const angle = ((currentState.score * 3.6 - 90) * Math.PI) / 180;
  const gx = 100 + 90 * Math.cos(angle);
  const gy = 100 + 90 * Math.sin(angle);

  return (
    <div className="li-root min-h-screen">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[var(--bot-border)] py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/__mockup/images/brand-bot-logo.png" alt="Brain Omega Test" className="h-8 object-contain" />
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold tracking-wide text-[var(--bot-navy)]">
            <a href="#science" className="hover:text-[var(--bot-cyan)] transition-colors">THE SCIENCE</a>
            <a href="#biomarkers" className="hover:text-[var(--bot-cyan)] transition-colors">BIOMARKERS</a>
            <a href="#report" className="hover:text-[var(--bot-cyan)] transition-colors">YOUR REPORT</a>
          </div>
          <button 
            onClick={ctaClick}
            className="bg-[var(--bot-cyan)] hover:bg-[#009EDB] text-white px-6 py-2.5 rounded-full text-sm font-bold tracking-wide transition-colors shadow-lg shadow-[var(--bot-cyan)]/20"
          >
            ORDER KIT
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 overflow-hidden relative li-hero-transition" style={{ backgroundColor: currentState.color + "0A" }}>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[var(--bot-navy)] -skew-x-12 translate-x-32 -z-10 hidden lg:block"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 opacity-20 rounded-full blur-[100px] -z-10 li-hero-transition" style={{ backgroundColor: currentState.color }}></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="max-w-2xl">
            <div className="li-animate-fade-up inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[var(--bot-border)] text-xs font-bold uppercase tracking-widest text-[var(--bot-navy)] mb-8 shadow-sm">
              <span className="w-2 h-2 rounded-full animate-pulse li-hero-transition" style={{ backgroundColor: currentState.color }}></span>
              Know Your Number
            </div>
            
            <h1 className="li-animate-fade-up li-delay-1 font-display text-5xl md:text-7xl font-bold text-[var(--bot-navy)] leading-[1.05] mb-6">
              Your cognitive future, <br/>
              <span className="li-hero-transition" style={{ color: currentState.color }}>quantified.</span>
            </h1>
            
            <p className="li-animate-fade-up li-delay-2 text-lg md:text-xl text-[var(--bot-text)] mb-10 leading-relaxed">
              Don't guess with your brain health. The Brain Omega Test measures the exact levels of DHA and EPA in your red blood cells, synthesizing your cellular data into a single, actionable score.
            </p>
            
            <div className="li-animate-fade-up li-delay-3 flex flex-col sm:flex-row items-center gap-4">
              <button 
                onClick={ctaClick}
                className="w-full sm:w-auto bg-[var(--bot-navy)] hover:bg-[#0F172A] text-white px-8 py-4 rounded-full text-base font-bold tracking-wide transition-all shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                ORDER YOUR KIT <ArrowRight className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--bot-text)]">
                <Microscope className="w-5 h-5 li-hero-transition" style={{ color: currentState.color }} />
                CLIA-Certified Lab
              </div>
            </div>
          </div>

          <div className="li-animate-fade-up li-delay-4 relative perspective-1000">
            {/* The Hero Score Visualization */}
            <div className="li-glass-card rounded-3xl p-8 relative z-10 transform-gpu rotate-y-[-5deg] rotate-x-[5deg]">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[var(--bot-text)] mb-1 flex items-center gap-2">
                    <img src="/__mockup/images/brand-bot-icon.svg" className="w-4 h-4 opacity-50" />
                    Primary Metric
                  </div>
                  <h2 className="font-display font-bold text-2xl text-[var(--bot-navy)]">Brain Omega Index</h2>
                </div>
                <div className="text-right">
                  <div className={`text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full li-hero-transition`} style={{ color: currentState.color, backgroundColor: currentState.color + "20" }}>
                    {currentState.label}
                  </div>
                </div>
              </div>

              <div className="relative w-full max-w-[320px] mx-auto aspect-square flex items-center justify-center">
                 <svg viewBox="0 0 200 200" className="w-full h-full transform -rotate-90">
                   <circle cx="100" cy="100" r="90" fill="none" stroke="var(--bot-bg)" strokeWidth="16" />
                   {/* Background Track */}
                   <circle cx="100" cy="100" r="90" fill="none" stroke="var(--bot-border)" strokeWidth="16" strokeDasharray="565" strokeDashoffset="0" />
                   {/* Active Track */}
                   <circle 
                    cx="100" cy="100" r="90" fill="none" 
                    stroke={currentState.color} strokeWidth="16" 
                    strokeDasharray="565" 
                    strokeDashoffset={565 - (currentState.score / 100) * 565} 
                    className="li-hero-transition"
                    style={{ transitionDuration: '1.5s' }}
                   />
                 </svg>
                 
                 {/* Score marker animated */}
                 <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full drop-shadow-md">
                   <circle 
                    cx={gx.toFixed(1)} cy={gy.toFixed(1)} r="12" fill="white" 
                    stroke={currentState.color} strokeWidth="4" 
                    className="li-hero-transition" style={{ transitionDuration: '1.5s' }}
                   />
                   <circle 
                    cx={gx.toFixed(1)} cy={gy.toFixed(1)} r="3.5" fill={currentState.color} 
                    className="li-hero-transition" style={{ transitionDuration: '1.5s' }}
                   />
                 </svg>
                 
                 <div className="absolute inset-0 flex flex-col items-center justify-center pt-2">
                   <span className="font-display font-bold text-7xl text-[var(--bot-navy)] tracking-tighter transition-all duration-1000">
                     {currentState.score}<span className="text-3xl text-[var(--bot-text)] font-sans tracking-normal">/100</span>
                   </span>
                 </div>
              </div>

              {/* Biomarker preview lines */}
              <div className="mt-10 space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-[var(--bot-navy)] mb-1">
                    <span>DHA Level</span>
                    <span>{currentState.dha}</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full li-hero-transition" style={{ backgroundColor: currentState.color, width: `${Math.min(100, parseFloat(currentState.dha) * 20)}%`, transitionDuration: '1.5s' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-[var(--bot-navy)] mb-1">
                    <span>Omega-3 Index</span>
                    <span>{currentState.o3}</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full li-hero-transition" style={{ backgroundColor: currentState.color, width: `${Math.min(100, parseFloat(currentState.o3) * 10)}%`, transitionDuration: '1.5s' }}></div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative background elements for the card */}
            <div className="absolute top-10 -right-10 w-full h-full bg-white rounded-3xl opacity-50 transform rotate-6 border border-[var(--bot-border)] -z-10"></div>
            <div className="absolute top-20 -right-20 w-full h-full bg-[var(--bot-border)] rounded-3xl opacity-30 transform rotate-12 -z-20"></div>
          </div>
        </div>
      </section>

      {/* Science Quote Section */}
      <section id="science" className="py-24 px-6 bg-white border-y border-[var(--bot-border)]">
        <div className="max-w-4xl mx-auto text-center">
          <img src="/__mockup/images/brand-bot-icon.svg" className="w-12 h-12 mx-auto mb-8 opacity-20" />
          <h2 className="font-display text-3xl md:text-5xl font-bold text-[var(--bot-navy)] mb-8 leading-tight">
            "Risk for incident AD in the highest RBC DHA quintile (Q5) was <span className="text-[var(--bot-cyan)]">49% lower</span> compared with the lowest quintile (Q1)."
          </h2>
          <p className="text-sm font-bold uppercase tracking-widest text-[var(--bot-text)]">
            — Sala-Vila et al., Nutrients 2022
          </p>
        </div>
      </section>

      {/* Biomarkers Breakdown */}
      <section id="biomarkers" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-[var(--bot-navy)] mb-4">Five Critical Biomarkers</h2>
            <p className="text-lg text-[var(--bot-text)] max-w-2xl mx-auto">
              A standard blood panel ignores these essential fatty acids. We measure what actually matters for long-term cellular architecture.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "DHA", desc: "The primary structural lipid of the brain. Critical for cognitive function.", color: "cyan" },
              { name: "EPA", desc: "Crucial for modulating cellular inflammation response and supporting mood.", color: "cyan" },
              { name: "Omega-3 Index", desc: "Total combined EPA and DHA in your red blood cell membranes.", color: "cyan" },
              { name: "AA:EPA Ratio", desc: "The balance between pro-inflammatory and anti-inflammatory fatty acids.", color: "amber" },
              { name: "Omega-6:Omega-3", desc: "Your overall essential fatty acid ratio reflecting inflammatory status.", color: "red" }
            ].map((marker, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 border border-[var(--bot-border)] hover:shadow-xl transition-shadow group">
                <div className={`w-12 h-12 rounded-full mb-6 flex items-center justify-center text-white font-bold
                  ${marker.color === 'cyan' ? 'bg-[var(--bot-cyan)]' : marker.color === 'amber' ? 'bg-[var(--bot-amber)]' : 'bg-[var(--bot-red)]'}`}>
                  0{i+1}
                </div>
                <h3 className="font-display text-xl font-bold text-[var(--bot-navy)] mb-3">{marker.name}</h3>
                <p className="text-[var(--bot-text)] leading-relaxed">{marker.desc}</p>
              </div>
            ))}
            
            <div className="bg-[var(--bot-navy)] rounded-2xl p-8 text-white flex flex-col justify-center relative overflow-hidden">
              <div className="absolute inset-0 li-spectrum-bar opacity-20"></div>
              <div className="relative z-10">
                <h3 className="font-display text-2xl font-bold mb-4">The Synthesis</h3>
                <p className="text-gray-300 leading-relaxed mb-6">We weigh all 5 biomarkers to generate your Brain Omega Index—a single, tracked score from 0-100.</p>
                <div className="flex items-center gap-2 text-[var(--bot-cyan)] font-bold text-sm uppercase tracking-widest">
                  View Sample Report <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Report Dashboard Preview */}
      <section id="report" className="py-24 px-6 bg-[var(--bot-navy)] text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-full h-full li-spectrum-bar opacity-5"></div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-[var(--bot-cyan)] text-sm font-bold uppercase tracking-widest mb-4">Your Digital Dashboard</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">Clarity, delivered.</h2>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Your results are delivered securely to your digital dashboard. We don't just give you raw numbers—we synthesize your data into clear visual spectrums, track your trends over time, and provide specific action plans.
            </p>
            <ul className="space-y-4 mb-10">
              {["Clear visual spectrums for every marker", "Personalized dietary shift recommendations", "Retest timeline planning", "Downloadable PDF for your physician"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-300">
                  <CheckCircle2 className="w-5 h-5 text-[var(--bot-cyan)] shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <button 
              onClick={ctaClick}
              className="bg-white text-[var(--bot-navy)] px-8 py-4 rounded-full text-base font-bold tracking-wide hover:bg-gray-100 transition-colors"
            >
              ORDER YOUR KIT TODAY
            </button>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-[var(--bot-cyan)] to-[var(--bot-red)] rounded-2xl transform rotate-3 scale-105 opacity-50 blur-lg"></div>
            <img 
              src="/__mockup/images/bot-kit-direct.png" 
              alt="Dashboard Preview" 
              className="relative z-10 w-full rounded-2xl shadow-2xl border border-white/10 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-24 px-6 text-center bg-white border-t border-[var(--bot-border)]">
        <div className="max-w-3xl mx-auto">
          <img src="/__mockup/images/brand-bot-icon.svg" className="w-16 h-16 mx-auto mb-8" />
          <h2 className="font-display text-4xl font-bold text-[var(--bot-navy)] mb-6">Ready to find your baseline?</h2>
          <p className="text-xl text-[var(--bot-text)] mb-10">Get the clinical-grade at-home test for $149.</p>
          <button 
            onClick={ctaClick}
            className="bg-[var(--bot-navy)] hover:bg-[#0F172A] text-white px-10 py-5 rounded-full text-lg font-bold tracking-wide transition-all shadow-xl hover:-translate-y-1 inline-flex items-center gap-2"
          >
            ORDER THE TEST <ArrowRight className="w-5 h-5" />
          </button>
          <div className="mt-8 flex justify-center gap-8 text-sm font-semibold text-[var(--bot-text)]">
             <span className="flex items-center gap-2"><Droplets className="w-4 h-4 text-[var(--bot-cyan)]" /> Simple finger prick</span>
             <span className="flex items-center gap-2"><Activity className="w-4 h-4 text-[var(--bot-cyan)]" /> Results in 2 weeks</span>
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="py-8 px-6 bg-[var(--bot-bg)] border-t border-[var(--bot-border)] text-sm text-[var(--bot-text)] text-center md:text-left">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 font-bold text-[var(--bot-navy)] uppercase tracking-wider text-xs">
            <img src="/__mockup/images/brand-bot-logo.png" className="h-4" />
            © {new Date().getFullYear()} Brain Omega Test
          </div>
          <div className="flex gap-6 font-semibold uppercase tracking-wider text-xs">
            <a href="#terms" className="hover:text-[var(--bot-cyan)]">Terms</a>
            <a href="#privacy" className="hover:text-[var(--bot-cyan)]">Privacy</a>
            <a href="#contact" className="hover:text-[var(--bot-cyan)]">Contact</a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-6 text-xs text-gray-500 max-w-4xl text-left">
          *These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.
        </div>
      </footer>
    </div>
  );
}
