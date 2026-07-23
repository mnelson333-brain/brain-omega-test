import React, { useEffect, useState } from "react";
import "./IndexSplit.css";
import { ArrowRight, CheckCircle2, Droplets, Activity, Microscope, ArrowUpRight } from "lucide-react";

export function IndexSplit() {
  const [scrolled, setScrolled] = useState(false);
  const [scoreLoaded, setScoreLoaded] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    setTimeout(() => setScoreLoaded(true), 600);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const ctaClick = () => alert("Redirecting to checkout");

  const score = 42; // Example score for hero
  const angle = ((score * 3.6 - 90) * Math.PI) / 180;
  const gx = 100 + 90 * Math.cos(angle);
  const gy = 100 + 90 * Math.sin(angle);

  return (
    <div className="isplit-root min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[var(--bot-border)] py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/__mockup/images/brand-bot-logo.png" alt="Brain Omega Test" className={`h-8 object-contain transition-all ${!scrolled ? 'brightness-0 invert' : ''}`} />
          </div>
          <div className={`hidden md:flex items-center gap-8 text-sm font-semibold tracking-wide ${scrolled ? 'text-[var(--bot-navy)]' : 'text-white'}`}>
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

      {/* Split Hero Section */}
      <section className="flex flex-col lg:flex-row min-h-screen">
        {/* Left: Content */}
        <div className="w-full lg:w-1/2 bg-[var(--bot-navy)] text-white pt-40 pb-20 px-6 lg:px-20 flex flex-col justify-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_top_right,var(--bot-cyan)_0%,transparent_50%)]"></div>
          
          <div className="relative z-10 max-w-xl">
            <div className="isplit-animate-up inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold uppercase tracking-widest text-[var(--bot-cyan)] mb-8">
              <span className="w-2 h-2 rounded-full bg-[var(--bot-cyan)] animate-pulse"></span>
              The Standard In Brain Health
            </div>
            
            <h1 className="isplit-animate-up isplit-delay-1 font-display text-5xl md:text-7xl font-bold leading-[1.05] mb-6">
              Your cognitive future, <br/>
              <span className="text-[var(--bot-cyan)]">quantified.</span>
            </h1>
            
            <p className="isplit-animate-up isplit-delay-2 text-lg md:text-xl text-gray-300 mb-10 leading-relaxed font-light">
              Don't guess with your brain health. The Brain Omega Test measures the exact levels of DHA and EPA in your red blood cells, synthesizing your cellular data into a single, actionable score.
            </p>
            
            <div className="isplit-animate-up isplit-delay-3 flex flex-col sm:flex-row items-center gap-6">
              <button 
                onClick={ctaClick}
                className="w-full sm:w-auto bg-white hover:bg-gray-100 text-[var(--bot-navy)] px-8 py-4 rounded-full text-base font-bold tracking-wide transition-all flex items-center justify-center gap-2"
              >
                ORDER YOUR KIT <ArrowRight className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2 text-sm font-semibold text-gray-400">
                <Microscope className="w-5 h-5 text-[var(--bot-cyan)]" />
                CLIA-Certified Lab
              </div>
            </div>
          </div>
        </div>

        {/* Right: Data Viz */}
        <div className="w-full lg:w-1/2 bg-[var(--bot-bg)] pt-20 lg:pt-40 pb-20 px-6 lg:px-20 flex flex-col justify-center items-center relative">
          
          <div className="w-full max-w-lg">
            <div className="isplit-animate-in isplit-delay-4 bg-white rounded-[2rem] p-10 shadow-2xl border border-[var(--bot-border)] relative">
              <div className="flex justify-between items-start mb-10">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[var(--bot-text)] mb-1 flex items-center gap-2">
                    <img src="/__mockup/images/brand-bot-icon.svg" className="w-4 h-4 opacity-50" />
                    Primary Metric
                  </div>
                  <h2 className="font-display font-bold text-3xl text-[var(--bot-navy)]">Brain Omega Index</h2>
                </div>
                <div className="text-right">
                  <div className="text-xs font-bold uppercase tracking-widest text-[var(--bot-red)] px-3 py-1 bg-[#FEE2E2] rounded-full">Needs Work</div>
                </div>
              </div>

              <div className="relative w-full max-w-[320px] mx-auto aspect-square flex items-center justify-center">
                 <svg viewBox="0 0 200 200" className="w-full h-full transform -rotate-90">
                   <circle cx="100" cy="100" r="90" fill="none" stroke="var(--bot-bg)" strokeWidth="16" />
                   <circle cx="100" cy="100" r="90" fill="none" stroke="var(--bot-red)" strokeWidth="16" strokeDasharray="248 317" strokeDashoffset="-3" />
                   <circle cx="100" cy="100" r="90" fill="none" stroke="var(--bot-amber)" strokeWidth="16" strokeDasharray="186 379" strokeDashoffset="-257" />
                   <circle cx="100" cy="100" r="90" fill="none" stroke="var(--bot-cyan)" strokeWidth="16" strokeDasharray="113 452" strokeDashoffset="-449" />
                 </svg>
                 
                 {scoreLoaded && (
                   <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full drop-shadow-md">
                     <circle cx={gx.toFixed(1)} cy={gy.toFixed(1)} r="12" fill="white" stroke="var(--bot-navy)" strokeWidth="4" className="animate-[isplit-fade-in_0.5s_ease-out_forwards]" />
                     <circle cx={gx.toFixed(1)} cy={gy.toFixed(1)} r="3.5" fill="var(--bot-navy)" className="animate-[isplit-fade-in_0.5s_ease-out_forwards]" />
                   </svg>
                 )}
                 
                 <div className="absolute inset-0 flex flex-col items-center justify-center pt-2">
                   <span className="font-display font-bold text-7xl text-[var(--bot-navy)] tracking-tighter">
                     {scoreLoaded ? score : "0"}<span className="text-3xl text-[var(--bot-text)] font-sans tracking-normal">/100</span>
                   </span>
                 </div>
              </div>

              {/* Biomarker preview lines */}
              <div className="mt-12 space-y-6">
                <div>
                  <div className="flex justify-between text-sm font-bold uppercase tracking-wider text-[var(--bot-navy)] mb-2">
                    <span>DHA Level</span>
                    <span>1.9%</span>
                  </div>
                  <div className="w-full h-2.5 bg-[var(--bot-bg)] rounded-full overflow-hidden">
                    <div className="h-full bg-[var(--bot-red)] rounded-full" style={{ width: scoreLoaded ? '20%' : '0%', transition: 'width 1s ease-out 0.2s' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm font-bold uppercase tracking-wider text-[var(--bot-navy)] mb-2">
                    <span>Omega-3 Index</span>
                    <span>3.8%</span>
                  </div>
                  <div className="w-full h-2.5 bg-[var(--bot-bg)] rounded-full overflow-hidden">
                    <div className="h-full bg-[var(--bot-red)] rounded-full" style={{ width: scoreLoaded ? '35%' : '0%', transition: 'width 1s ease-out 0.4s' }}></div>
                  </div>
                </div>
              </div>
            </div>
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

      {/* Biomarkers Breakdown - Editorial Grid */}
      <section id="biomarkers" className="py-24 px-6 bg-[var(--bot-bg)]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-4xl md:text-5xl font-bold text-[var(--bot-navy)] mb-4">Five Critical Biomarkers</h2>
              <p className="text-lg text-[var(--bot-text)]">
                A standard blood panel ignores these essential fatty acids. We measure what actually matters for long-term cellular architecture.
              </p>
            </div>
            <button className="hidden md:flex items-center gap-2 text-[var(--bot-navy)] font-bold uppercase tracking-widest text-sm hover:text-[var(--bot-cyan)] transition-colors">
              Explore the Science <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "DHA", desc: "The primary structural lipid of the brain. Critical for cognitive function.", color: "cyan" },
              { name: "EPA", desc: "Crucial for modulating cellular inflammation response and supporting mood.", color: "cyan" },
              { name: "Omega-3 Index", desc: "Total combined EPA and DHA in your red blood cell membranes.", color: "cyan" },
              { name: "AA:EPA Ratio", desc: "The balance between pro-inflammatory and anti-inflammatory fatty acids.", color: "amber" },
              { name: "Omega-6:Omega-3", desc: "Your overall essential fatty acid ratio reflecting inflammatory status.", color: "red" }
            ].map((marker, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 border border-[var(--bot-border)] hover:shadow-xl transition-shadow group flex flex-col justify-between">
                <div>
                  <div className={`w-12 h-12 rounded-full mb-6 flex items-center justify-center text-white font-bold
                    ${marker.color === 'cyan' ? 'bg-[var(--bot-cyan)]' : marker.color === 'amber' ? 'bg-[var(--bot-amber)]' : 'bg-[var(--bot-red)]'}`}>
                    0{i+1}
                  </div>
                  <h3 className="font-display text-xl font-bold text-[var(--bot-navy)] mb-3">{marker.name}</h3>
                  <p className="text-[var(--bot-text)] leading-relaxed">{marker.desc}</p>
                </div>
              </div>
            ))}
            
            <div className="bg-[var(--bot-navy)] rounded-2xl p-8 text-white flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute inset-0 isplit-spectrum-bar opacity-20 group-hover:opacity-30 transition-opacity"></div>
              <div className="relative z-10">
                <h3 className="font-display text-2xl font-bold mb-4">The Synthesis</h3>
                <p className="text-gray-300 leading-relaxed mb-8">We weigh all 5 biomarkers to generate your Brain Omega Index—a single, tracked score from 0-100.</p>
              </div>
              <div className="relative z-10 flex items-center gap-2 text-[var(--bot-cyan)] font-bold text-sm uppercase tracking-widest group-hover:translate-x-2 transition-transform">
                View Sample Report <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Report Dashboard Preview */}
      <section id="report" className="py-24 px-6 bg-white overflow-hidden border-t border-[var(--bot-border)]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="absolute inset-0 bg-[var(--bot-bg)] rounded-3xl transform -rotate-3 scale-105 -z-10"></div>
            <img 
              src="/__mockup/images/bot-kit-direct.png" 
              alt="Dashboard Preview" 
              className="relative z-10 w-full rounded-2xl shadow-xl border border-[var(--bot-border)] object-cover"
            />
          </div>
          
          <div className="order-1 lg:order-2">
            <div className="text-[var(--bot-cyan)] text-sm font-bold uppercase tracking-widest mb-4">Your Digital Dashboard</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-[var(--bot-navy)]">Clarity, delivered.</h2>
            <p className="text-lg text-[var(--bot-text)] mb-8 leading-relaxed">
              Your results are delivered securely to your digital dashboard. We don't just give you raw numbers—we synthesize your data into clear visual spectrums, track your trends over time, and provide specific action plans.
            </p>
            <ul className="space-y-4 mb-10">
              {["Clear visual spectrums for every marker", "Personalized dietary shift recommendations", "Retest timeline planning", "Downloadable PDF for your physician"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-[var(--bot-navy)] font-medium">
                  <CheckCircle2 className="w-5 h-5 text-[var(--bot-cyan)] shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <button 
              onClick={ctaClick}
              className="bg-[var(--bot-navy)] text-white px-8 py-4 rounded-full text-base font-bold tracking-wide hover:bg-[#0F172A] transition-colors shadow-lg hover:-translate-y-1"
            >
              ORDER YOUR KIT TODAY
            </button>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-24 px-6 text-center bg-[var(--bot-navy)] text-white">
        <div className="max-w-3xl mx-auto">
          <img src="/__mockup/images/brand-bot-icon.svg" className="w-16 h-16 mx-auto mb-8 opacity-50" />
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">Ready to find your baseline?</h2>
          <p className="text-xl text-gray-300 mb-10">Get the clinical-grade at-home test for $149.</p>
          <button 
            onClick={ctaClick}
            className="bg-[var(--bot-cyan)] hover:bg-[#009EDB] text-white px-10 py-5 rounded-full text-lg font-bold tracking-wide transition-all shadow-[0_0_40px_rgba(0,174,239,0.3)] hover:shadow-[0_0_60px_rgba(0,174,239,0.5)] hover:-translate-y-1 inline-flex items-center gap-2"
          >
            ORDER THE TEST <ArrowRight className="w-5 h-5" />
          </button>
          <div className="mt-8 flex justify-center gap-8 text-sm font-semibold text-gray-400">
             <span className="flex items-center gap-2"><Droplets className="w-4 h-4 text-[var(--bot-cyan)]" /> Simple finger prick</span>
             <span className="flex items-center gap-2"><Activity className="w-4 h-4 text-[var(--bot-cyan)]" /> Results in 2 weeks</span>
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="py-8 px-6 bg-[#0F172A] text-sm text-gray-400 text-center md:text-left">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 font-bold text-white uppercase tracking-wider text-xs">
            <img src="/__mockup/images/brand-bot-icon.svg" className="h-4 opacity-50" />
            © {new Date().getFullYear()} Brain Omega Test
          </div>
          <div className="flex gap-6 font-semibold uppercase tracking-wider text-xs">
            <a href="#" className="hover:text-[var(--bot-cyan)] transition-colors">Terms</a>
            <a href="#" className="hover:text-[var(--bot-cyan)] transition-colors">Privacy</a>
            <a href="#" className="hover:text-[var(--bot-cyan)] transition-colors">Contact</a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-6 text-xs text-gray-500 max-w-4xl text-left">
          *These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.
        </div>
      </footer>
    </div>
  );
}
