import React, { useEffect } from "react";
import "./BrandSignal.css";
import { ArrowRight, ChevronRight, Activity, Brain, ShieldCheck } from "lucide-react";

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    document.querySelectorAll(".bs-fade-up").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export function BrandSignal() {
  useScrollReveal();

  return (
    <div className="bs-root min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center bg-white/90 backdrop-blur-md border-b border-[var(--bs-border)]">
        <div className="flex items-center gap-3">
          <img src="/__mockup/images/brand-bot-logo.png" alt="Brain Omega Test" className="h-8 object-contain" />
        </div>
        <div className="hidden md:flex items-center space-x-8 text-sm font-semibold tracking-wide text-[var(--bs-muted)]">
          <a href="#science" className="hover:text-[var(--bs-text)] transition-colors">Science</a>
          <a href="#biomarkers" className="hover:text-[var(--bs-text)] transition-colors">Biomarkers</a>
          <a href="#order" className="hover:text-[var(--bs-text)] transition-colors">Order</a>
        </div>
        <button className="bg-[var(--bs-cyan)] hover:bg-[#009CD6] text-white text-sm font-bold tracking-wide px-6 py-2.5 rounded-full transition-colors shadow-sm">
          Order Kit
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-24 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="z-10">
            <div className="bs-fade-up inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[var(--bs-border)] text-[var(--bs-text)] text-xs font-bold uppercase tracking-widest mb-8 shadow-sm">
              <img src="/__mockup/images/brand-bot-icon.svg" alt="" className="w-4 h-4" />
              <span>Clinical Diagnostic</span>
            </div>
            
            <h1 className="bs-fade-up bs-delay-1 bs-display text-5xl md:text-7xl font-bold leading-[1.05] text-[var(--bs-text)] mb-8">
              Protect your brain's <span className="bs-gradient-text">longevity</span>.
            </h1>
            
            <p className="bs-fade-up bs-delay-2 text-lg md:text-xl text-[var(--bs-muted)] max-w-xl font-medium leading-relaxed mb-10">
              Measure the exact levels of DHA and EPA in your red blood cell membranes with a clinical-grade at-home blood test.
            </p>
            
            <div className="bs-fade-up bs-delay-3 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <button className="bg-[var(--bs-text)] hover:bg-black text-white px-8 py-4 rounded-full text-base font-bold tracking-wide transition-all flex items-center gap-2 shadow-lg">
                Order the Test <ArrowRight size={18} />
              </button>
              <div className="flex items-center gap-2 text-sm font-bold text-[var(--bs-muted)] px-4">
                <ShieldCheck className="w-5 h-5 text-[var(--bs-cyan)]" />
                CLIA-Certified
              </div>
            </div>
          </div>
          
          <div className="bs-fade-up relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-[var(--bs-cyan)]/20 to-[var(--bs-amber)]/20 rounded-[3rem] transform rotate-3 scale-105 blur-lg"></div>
            <img 
              src="/__mockup/images/bot-premium-kit.png" 
              alt="Brain Omega Test Kit" 
              className="relative z-10 w-full max-w-md mx-auto object-cover rounded-2xl"
            />
            
            {/* Floating Metric */}
            <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl border border-[var(--bs-border)] z-20 w-64 hidden md:block">
              <div className="text-xs font-bold uppercase tracking-widest text-[var(--bs-muted)] mb-1">Brain Omega Index</div>
              <div className="flex items-baseline gap-1 mb-3">
                <span className="bs-display font-bold text-5xl text-[var(--bs-cyan)]">82</span>
                <span className="text-xl text-[var(--bs-muted)] font-medium">/100</span>
              </div>
              <div className="h-2 w-full rounded-full bs-spectrum-bar mb-2"></div>
              <div className="text-xs font-bold text-[var(--bs-cyan)] uppercase tracking-wider text-right">Optimal Range</div>
            </div>
          </div>
        </div>
      </section>

      {/* Science Quote */}
      <section id="science" className="py-24 px-6 bg-white relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full border border-[var(--bs-border)] flex items-center justify-center shadow-sm">
          <img src="/__mockup/images/brand-bot-icon.svg" alt="" className="w-6 h-6" />
        </div>
        
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="bs-fade-up bs-display text-3xl md:text-5xl font-semibold leading-snug mb-8 text-[var(--bs-text)]">
            "Risk for incident AD in the highest RBC DHA quintile (Q5) was <span className="text-[var(--bs-cyan)]">49% lower</span> compared with the lowest quintile (Q1)."
          </h2>
          <p className="bs-fade-up bs-delay-1 text-sm font-bold uppercase tracking-widest text-[var(--bs-muted)]">
            — Sala-Vila et al., Nutrients 2022
          </p>
        </div>
      </section>

      {/* The Report / Biomarkers */}
      <section id="biomarkers" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20 bs-fade-up">
            <h2 className="bs-display text-4xl font-bold text-[var(--bs-text)] mb-4">Five Essential Biomarkers</h2>
            <p className="text-lg text-[var(--bs-muted)] max-w-2xl mx-auto">We don't just give you a single number. We provide a complete picture of your cellular fatty acid profile.</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Visual Demo */}
            <div className="bs-fade-up bg-white p-8 rounded-3xl shadow-sm border border-[var(--bs-border)]">
              <div className="flex items-center justify-between mb-8 pb-6 border-b border-[var(--bs-border)]">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[var(--bs-muted)] mb-1">Score Breakdown</div>
                  <div className="bs-display text-2xl font-bold">Your Results</div>
                </div>
                <img src="/__mockup/images/brand-bot-icon.svg" alt="" className="w-8 h-8 opacity-20" />
              </div>
              
              <div className="space-y-6">
                {/* Simulated Marker Rows */}
                <div className="flex items-center gap-4">
                  <div className="w-32 text-sm font-bold text-[var(--bs-text)]">DHA</div>
                  <div className="flex-1 h-2 bg-[var(--bs-bg)] rounded-full overflow-hidden relative">
                    <div className="absolute top-0 left-0 h-full w-[85%] bg-[var(--bs-cyan)] rounded-full"></div>
                  </div>
                  <div className="w-16 text-right font-display font-bold text-[var(--bs-cyan)]">6.2%</div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-32 text-sm font-bold text-[var(--bs-text)]">EPA</div>
                  <div className="flex-1 h-2 bg-[var(--bs-bg)] rounded-full overflow-hidden relative">
                    <div className="absolute top-0 left-0 h-full w-[40%] bg-[var(--bs-amber)] rounded-full"></div>
                  </div>
                  <div className="w-16 text-right font-display font-bold text-[var(--bs-amber)]">1.2%</div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-32 text-sm font-bold text-[var(--bs-text)]">AA:EPA</div>
                  <div className="flex-1 h-2 bg-[var(--bs-bg)] rounded-full overflow-hidden relative">
                    <div className="absolute top-0 left-0 h-full w-[80%] bg-[var(--bs-red)] rounded-full"></div>
                  </div>
                  <div className="w-16 text-right font-display font-bold text-[var(--bs-red)]">22:1</div>
                </div>
              </div>
              
              <div className="mt-8 pt-6 border-t border-[var(--bs-border)] flex gap-4 text-xs font-bold uppercase tracking-widest text-[var(--bs-muted)]">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[var(--bs-red)]"></span> Needs Work</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[var(--bs-amber)]"></span> Fair</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[var(--bs-cyan)]"></span> Optimal</span>
              </div>
            </div>
            
            {/* List */}
            <div className="space-y-8">
              {[
                { name: "DHA", desc: "The primary structural component of the human brain. Critical for cognitive function and cellular integrity." },
                { name: "EPA", desc: "Essential for modulating cellular inflammation and supporting mood and cardiovascular health." },
                { name: "Omega-3 Index", desc: "Total combined EPA and DHA in your red blood cell membranes." },
                { name: "AA:EPA Ratio", desc: "The balance between pro-inflammatory (AA) and anti-inflammatory (EPA) fatty acids." },
                { name: "Omega-6:Omega-3", desc: "Overall dietary balance reflecting your inflammatory status." },
              ].map((marker, i) => (
                <div key={i} className="bs-fade-up flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-white shadow-sm border border-[var(--bs-border)] flex items-center justify-center text-[var(--bs-text)] font-bold text-sm shrink-0">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-[var(--bs-text)] mb-1">{marker.name}</h3>
                    <p className="text-[var(--bs-muted)] leading-relaxed">{marker.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="order" className="py-32 px-6 bg-[var(--bs-text)] text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[var(--bs-cyan)] opacity-10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/4"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[var(--bs-amber)] opacity-10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/4"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <img src="/__mockup/images/brand-bot-icon.svg" alt="" className="w-16 h-16 mx-auto mb-8 opacity-80" />
          <h2 className="bs-display text-4xl md:text-6xl font-bold mb-6">
            Know your baseline.
          </h2>
          <p className="text-xl text-gray-400 font-medium mb-12 max-w-2xl mx-auto">
            Stop guessing with your supplements. Get precise, actionable data on your brain's cellular health.
          </p>
          <button className="bg-white text-[var(--bs-text)] hover:bg-[var(--bs-bg)] px-10 py-5 rounded-full text-lg font-bold tracking-wide transition-transform hover:-translate-y-1 shadow-2xl mx-auto block">
            Order Your Kit • $149
          </button>
          <p className="mt-8 text-sm font-bold text-gray-500 uppercase tracking-widest">
            HSA/FSA Eligible • Free Shipping Both Ways
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-white border-t border-[var(--bs-border)] text-sm font-medium text-[var(--bs-muted)]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <img src="/__mockup/images/brand-bot-logo.png" alt="Brain Omega Test" className="h-6 opacity-80" />
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-[var(--bs-text)]">Terms</a>
            <a href="#" className="hover:text-[var(--bs-text)]">Privacy</a>
            <a href="#" className="hover:text-[var(--bs-text)]">Contact</a>
          </div>
          <div className="text-xs">
            © {new Date().getFullYear()} Brain Omega Test.
          </div>
        </div>
      </footer>
    </div>
  );
}
