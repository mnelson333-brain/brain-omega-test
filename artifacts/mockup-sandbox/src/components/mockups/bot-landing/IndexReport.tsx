import React, { useEffect, useState } from "react";
import "./IndexReport.css";
import { ArrowRight, CheckCircle2, ChevronRight, Activity, Brain, Droplets, ShieldCheck, Microscope, FileText, FileBarChart } from "lucide-react";

export function IndexReport() {
  const [scrolled, setScrolled] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    
    // Simulate loading for animations
    setTimeout(() => setLoaded(true), 100);
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const ctaClick = () => alert("Redirecting to checkout");

  const score = 82; // Optimal
  const angle = ((score * 3.6 - 90) * Math.PI) / 180;
  const gx = 100 + 90 * Math.cos(angle);
  const gy = 100 + 90 * Math.sin(angle);

  const analytes = [
    { name: "DHA", value: "4.8%", pos: "85%", color: "var(--bot-cyan)", status: "Optimal" },
    { name: "EPA", value: "1.2%", pos: "45%", color: "var(--bot-amber)", status: "Fair" },
    { name: "Omega-3 Index", value: "6.0%", pos: "60%", color: "var(--bot-amber)", status: "Moderate" },
    { name: "AA:EPA", value: "12:1", pos: "70%", color: "var(--bot-amber)", status: "Moderate" },
    { name: "Omega-6:Omega-3", value: "4.5:1", pos: "55%", color: "var(--bot-amber)", status: "Fair" }
  ];

  return (
    <div className="ir-root min-h-screen">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[var(--bot-border)] py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/__mockup/images/brand-bot-logo.png" alt="Brain Omega Test" className="h-8 object-contain" />
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold tracking-wide text-[var(--bot-navy)]">
            <a href="#report" className="hover:text-[var(--bot-cyan)] transition-colors">THE REPORT</a>
            <a href="#science" className="hover:text-[var(--bot-cyan)] transition-colors">THE SCIENCE</a>
            <a href="#biomarkers" className="hover:text-[var(--bot-cyan)] transition-colors">BIOMARKERS</a>
          </div>
          <button 
            onClick={ctaClick}
            className="bg-[var(--bot-navy)] hover:bg-[#0F172A] text-white px-6 py-2.5 rounded-full text-sm font-bold tracking-wide transition-colors"
          >
            ORDER KIT
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-24 px-6 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-2/3 h-full bg-white -skew-x-12 translate-x-32 -z-10 hidden lg:block border-l border-[var(--bot-border)]"></div>
        <div className="absolute -top-40 right-20 w-[600px] h-[600px] bg-[var(--bot-cyan)] opacity-[0.03] rounded-full blur-[120px] -z-10"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-5 max-w-xl">
            <div className="ir-animate-fade-up inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[var(--bot-border)] text-xs font-bold uppercase tracking-widest text-[var(--bot-navy)] mb-6 shadow-sm">
              <FileBarChart className="w-4 h-4 text-[var(--bot-cyan)]" />
              Comprehensive Analysis
            </div>
            
            <h1 className="ir-animate-fade-up ir-delay-1 font-display text-5xl md:text-6xl lg:text-7xl font-bold text-[var(--bot-navy)] leading-[1.05] mb-6">
              The blueprint of your <span className="text-[var(--bot-cyan)]">brain health.</span>
            </h1>
            
            <p className="ir-animate-fade-up ir-delay-2 text-lg md:text-xl text-[var(--bot-text)] mb-8 leading-relaxed">
              A clinical-grade blood test that maps your exact cellular levels of cognitive-protective fatty acids into one definitive report.
            </p>
            
            <div className="ir-animate-fade-up ir-delay-3 flex flex-col sm:flex-row items-center gap-4">
              <button 
                onClick={ctaClick}
                className="w-full sm:w-auto bg-[var(--bot-cyan)] hover:bg-[#009EDB] text-white px-8 py-4 rounded-full text-base font-bold tracking-wide transition-all shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                ORDER YOUR KIT <ArrowRight className="w-5 h-5" />
              </button>
            </div>
            
            <div className="ir-animate-fade-up ir-delay-4 mt-8 flex items-center gap-6 text-sm font-semibold text-[var(--bot-text)] border-t border-[var(--bot-border)] pt-8">
              <div className="flex items-center gap-2">
                <Microscope className="w-5 h-5 text-[var(--bot-cyan)]" />
                CLIA-Certified
              </div>
              <div className="flex items-center gap-2">
                <Droplets className="w-5 h-5 text-[var(--bot-cyan)]" />
                Simple Prick
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 ir-animate-fade-up ir-delay-4 relative ir-perspective mt-10 lg:mt-0">
            {/* The Hero Document Visualization */}
            <div className="ir-glass-card rounded-2xl p-6 md:p-8 ir-3d-card relative mx-auto w-full max-w-[600px] bg-white">
              
              <div className="flex items-center justify-between border-b border-[var(--bot-border)] pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <img src="/__mockup/images/brand-bot-icon.svg" className="w-8 h-8" />
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--bot-text)]">Official Report</div>
                    <div className="font-display font-bold text-lg leading-none text-[var(--bot-navy)]">Brain Omega Test</div>
                  </div>
                </div>
                <div className="text-right hidden sm:block">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--bot-text)]">Patient ID</div>
                  <div className="font-mono text-xs font-semibold text-[var(--bot-navy)]">BOT-9482-11</div>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-8 items-center mb-8">
                <div className="relative w-48 shrink-0 aspect-square flex items-center justify-center">
                   <svg viewBox="0 0 200 200" className="w-full h-full transform -rotate-90">
                     <circle cx="100" cy="100" r="90" fill="none" stroke="var(--bot-bg)" strokeWidth="12" />
                     {/* Needs Work */}
                     <circle cx="100" cy="100" r="90" fill="none" stroke="var(--bot-red)" strokeWidth="12" strokeDasharray="248 317" strokeDashoffset="-3" />
                     {/* Fair */}
                     <circle cx="100" cy="100" r="90" fill="none" stroke="var(--bot-amber)" strokeWidth="12" strokeDasharray="186 379" strokeDashoffset="-257" />
                     {/* Optimal */}
                     <circle cx="100" cy="100" r="90" fill="none" stroke="var(--bot-cyan)" strokeWidth="12" strokeDasharray="113 452" strokeDashoffset="-449" />
                   </svg>
                   
                   {/* Score marker */}
                   {loaded && (
                     <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full drop-shadow-sm">
                       <circle cx={gx.toFixed(1)} cy={gy.toFixed(1)} r="10" fill="white" stroke="var(--bot-navy)" strokeWidth="3" className="animate-[ir-fade-up_0.5s_ease-out_forwards]" />
                       <circle cx={gx.toFixed(1)} cy={gy.toFixed(1)} r="3" fill="var(--bot-navy)" className="animate-[ir-fade-up_0.5s_ease-out_forwards]" />
                     </svg>
                   )}
                   
                   <div className="absolute inset-0 flex flex-col items-center justify-center pt-1">
                     <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--bot-text)] mb-1">Index Score</div>
                     <span className="font-display font-bold text-5xl text-[var(--bot-navy)] tracking-tighter leading-none">
                       {loaded ? score : "0"}
                     </span>
                     <span className="text-xs font-bold uppercase tracking-widest text-[var(--bot-cyan)] mt-1 px-2 py-0.5 bg-[#CFFAFE] rounded-sm">Optimal</span>
                   </div>
                </div>

                <div className="flex-1">
                  <h3 className="font-display font-bold text-xl text-[var(--bot-navy)] mb-2">Your Brain Omega Index</h3>
                  <p className="text-sm text-[var(--bot-text)] leading-relaxed mb-4">
                    Your score indicates optimal levels of neuroprotective fatty acids in your red blood cell membranes, correlating with healthy brain volume maintenance.
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="p-2 bg-[var(--bot-bg)] rounded-md border border-[var(--bot-border)] text-center">
                      <div className="text-[10px] font-bold text-[var(--bot-red)] uppercase tracking-wider mb-1">Needs Work</div>
                      <div className="text-xs font-semibold text-[var(--bot-navy)]">0-44</div>
                    </div>
                    <div className="p-2 bg-[var(--bot-bg)] rounded-md border border-[var(--bot-border)] text-center">
                      <div className="text-[10px] font-bold text-[var(--bot-amber)] uppercase tracking-wider mb-1">Fair</div>
                      <div className="text-xs font-semibold text-[var(--bot-navy)]">45-79</div>
                    </div>
                    <div className="p-2 bg-[#CFFAFE] border border-[var(--bot-cyan)] rounded-md text-center">
                      <div className="text-[10px] font-bold text-[var(--bot-cyan)] uppercase tracking-wider mb-1">Optimal</div>
                      <div className="text-xs font-semibold text-[var(--bot-navy)]">80-100</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Analyte Rows */}
              <div className="space-y-4">
                <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--bot-text)] border-b border-[var(--bot-border)] pb-2 mb-4">Detailed Biomarkers</div>
                {analytes.map((a, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-32 shrink-0">
                      <div className="text-xs font-bold text-[var(--bot-navy)] uppercase tracking-wider">{a.name}</div>
                    </div>
                    <div className="flex-1 relative h-3 bg-[var(--bot-bg)] rounded-full overflow-hidden">
                      <div className="absolute top-0 left-0 h-full ir-spectrum-bar w-full opacity-30"></div>
                      {loaded && (
                        <div className="absolute top-0 left-0 h-full ir-progress-fill" style={{ width: a.pos, background: a.color }}></div>
                      )}
                    </div>
                    <div className="w-16 text-right">
                      <div className="text-sm font-bold text-[var(--bot-navy)]">{a.value}</div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
            
            {/* Decorative background cards */}
            <div className="absolute top-6 -right-6 w-full max-w-[600px] h-full bg-white rounded-2xl opacity-50 transform rotate-3 border border-[var(--bot-border)] -z-10 shadow-lg"></div>
            <div className="absolute top-12 -right-12 w-full max-w-[600px] h-full bg-[var(--bot-bg)] rounded-2xl opacity-80 transform rotate-6 border border-[var(--bot-border)] -z-20"></div>
          </div>
        </div>
      </section>

      {/* Science Quote Section */}
      <section id="science" className="py-24 px-6 bg-[var(--bot-navy)] text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-1 ir-spectrum-bar"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--bot-cyan)] opacity-5 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <img src="/__mockup/images/brand-bot-icon.svg" className="w-12 h-12 mx-auto mb-8 opacity-20 brightness-0 invert" />
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-8 leading-tight">
            "Risk for incident AD in the highest RBC DHA quintile (Q5) was <span className="text-[var(--bot-cyan)]">49% lower</span> compared with the lowest quintile (Q1)."
          </h2>
          <p className="text-sm font-bold uppercase tracking-widest text-[var(--bot-cyan)]">
            — Sala-Vila et al., Nutrients 2022
          </p>
        </div>
      </section>

      {/* Value Prop / Features */}
      <section id="report" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-[var(--bot-navy)] mb-4">Inside the Report</h2>
            <p className="text-lg text-[var(--bot-text)] max-w-2xl mx-auto">
              Your results are delivered in a comprehensive digital dashboard and printable PDF, translating complex lab data into clear action.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[var(--bot-bg)] rounded-2xl p-8 border border-[var(--bot-border)]">
              <div className="w-12 h-12 rounded-xl bg-white border border-[var(--bot-border)] flex items-center justify-center mb-6 text-[var(--bot-cyan)]">
                <FileBarChart className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl font-bold text-[var(--bot-navy)] mb-3">Single-Score Clarity</h3>
              <p className="text-[var(--bot-text)] leading-relaxed">The Brain Omega Index synthesizes five individual lipid biomarkers into one clear 0-100 score.</p>
            </div>
            <div className="bg-[var(--bot-bg)] rounded-2xl p-8 border border-[var(--bot-border)]">
              <div className="w-12 h-12 rounded-xl bg-white border border-[var(--bot-border)] flex items-center justify-center mb-6 text-[var(--bot-amber)]">
                <Activity className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl font-bold text-[var(--bot-navy)] mb-3">Visual Spectrums</h3>
              <p className="text-[var(--bot-text)] leading-relaxed">See exactly where your levels fall on the spectrum from 'Needs Work' to 'Optimal' for every analyte.</p>
            </div>
            <div className="bg-[var(--bot-bg)] rounded-2xl p-8 border border-[var(--bot-border)]">
              <div className="w-12 h-12 rounded-xl bg-white border border-[var(--bot-border)] flex items-center justify-center mb-6 text-[var(--bot-red)]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl font-bold text-[var(--bot-navy)] mb-3">Clinical Action Plan</h3>
              <p className="text-[var(--bot-text)] leading-relaxed">Personalized dietary shifts, supplementation guidelines, and a defined timeline for retesting.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Biomarkers Breakdown */}
      <section id="biomarkers" className="py-24 px-6 bg-[var(--bot-bg)] border-y border-[var(--bot-border)]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="text-[var(--bot-cyan)] text-sm font-bold uppercase tracking-widest mb-4">The Panel</div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-[var(--bot-navy)] mb-6">Five essential markers.</h2>
              <p className="text-lg text-[var(--bot-text)] mb-8 leading-relaxed">
                A standard lipid panel ignores the specific fatty acids that make up your brain's cellular structure. We measure what actually matters for long-term cognitive health.
              </p>
              
              <div className="space-y-6">
                {[
                  { name: "DHA", desc: "The primary structural lipid of the brain.", color: "cyan" },
                  { name: "EPA", desc: "Crucial for modulating cellular inflammation.", color: "cyan" },
                  { name: "Omega-3 Index", desc: "Total combined EPA and DHA in RBC membranes.", color: "cyan" },
                  { name: "AA:EPA Ratio", desc: "The balance of pro/anti-inflammatory fatty acids.", color: "amber" },
                  { name: "Omega-6:Omega-3", desc: "Overall essential fatty acid inflammatory status.", color: "amber" }
                ].map((marker, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="mt-1">
                      <div className={`w-2 h-2 rounded-full ${marker.color === 'cyan' ? 'bg-[var(--bot-cyan)]' : 'bg-[var(--bot-amber)]'}`}></div>
                    </div>
                    <div>
                      <h4 className="font-bold text-[var(--bot-navy)] uppercase tracking-wider text-sm mb-1">{marker.name}</h4>
                      <p className="text-[var(--bot-text)] text-sm">{marker.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-white rounded-2xl transform rotate-3 scale-105 opacity-100 border border-[var(--bot-border)] shadow-xl"></div>
              <img 
                src="/__mockup/images/bot-premium-kit.png" 
                alt="Brain Omega Test Kit" 
                className="relative z-10 w-full rounded-2xl shadow-sm border border-[var(--bot-border)] object-cover bg-white"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-32 px-6 text-center bg-white relative">
        <div className="absolute bottom-0 left-0 w-full h-1 ir-spectrum-bar"></div>
        <div className="max-w-3xl mx-auto">
          <img src="/__mockup/images/brand-bot-icon.svg" className="w-16 h-16 mx-auto mb-8" />
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[var(--bot-navy)] mb-6">Quantify your cognitive future.</h2>
          <p className="text-xl text-[var(--bot-text)] mb-10">Get the clinical-grade at-home test for $149.</p>
          <button 
            onClick={ctaClick}
            className="bg-[var(--bot-cyan)] hover:bg-[#009EDB] text-white px-10 py-5 rounded-full text-lg font-bold tracking-wide transition-all shadow-xl hover:-translate-y-1 inline-flex items-center gap-2"
          >
            ORDER THE TEST <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="py-10 px-6 bg-[var(--bot-navy)] text-sm text-gray-400 text-center md:text-left">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3 font-bold text-white uppercase tracking-wider text-xs">
            <img src="/__mockup/images/brand-bot-logo.png" className="h-5 brightness-0 invert" />
            © {new Date().getFullYear()} Brain Omega Test
          </div>
          <div className="flex gap-6 font-semibold uppercase tracking-wider text-xs">
            <a href="#" className="hover:text-[var(--bot-cyan)] transition-colors">Terms</a>
            <a href="#" className="hover:text-[var(--bot-cyan)] transition-colors">Privacy</a>
            <a href="#" className="hover:text-[var(--bot-cyan)] transition-colors">Contact</a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-8 text-xs text-gray-500 max-w-4xl text-left border-t border-gray-800 pt-8">
          *These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.
        </div>
      </footer>
    </div>
  );
}
