import React, { useEffect } from "react";
import { ArrowRight, ChevronRight, Activity, Brain, ShieldCheck } from "lucide-react";
import "./SpectrumStory.css";
import { Button } from "@/components/ui/button";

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
      { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
    );

    document.querySelectorAll(".ss-fade-up").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export function SpectrumStory() {
  useScrollReveal();

  const ctaClick = () => alert("Redirecting to checkout...");

  return (
    <div className="ss-root min-h-screen selection:bg-[#00AEEF] selection:text-white">
      {/* Navigation */}
      <nav className="ss-nav fixed top-0 left-0 right-0 z-50 h-20 flex items-center justify-between px-6 md:px-12">
        <div className="flex items-center gap-3">
          <img src="/__mockup/images/brand-bot-logo.png" alt="Brain Omega Test" className="h-8 md:h-10 object-contain" />
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-6 text-sm font-semibold text-[var(--ss-navy-light)]">
            <a href="#science" className="hover:text-[var(--ss-navy)] transition-colors">The Science</a>
            <a href="#biomarkers" className="hover:text-[var(--ss-navy)] transition-colors">Biomarkers</a>
            <a href="#test" className="hover:text-[var(--ss-navy)] transition-colors">The Test</a>
          </div>
          <Button 
            onClick={ctaClick}
            className="bg-[var(--ss-cyan)] hover:bg-[#0096D1] text-white font-bold rounded-full px-6 py-5 text-sm uppercase tracking-wide shadow-lg shadow-[#00AEEF]/20 transition-all hover:scale-105"
          >
            Order Kit
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-24 px-6 md:px-12 bg-[var(--ss-navy)] text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-[var(--ss-cyan)]/20 via-transparent to-transparent rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-[var(--ss-red)]/20 via-transparent to-transparent rounded-full blur-3xl transform -translate-x-1/3 translate-y-1/3"></div>

        <div className="max-w-5xl mx-auto relative z-10 text-center flex flex-col items-center">
          <div className="ss-fade-up inline-flex items-center justify-center gap-2 mb-8 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-sm font-semibold uppercase tracking-widest text-[var(--ss-cyan)]">
            <Brain className="w-4 h-4" />
            <span>Clinical Grade Diagnostics</span>
          </div>
          
          <h1 className="ss-fade-up ss-delay-1 text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight mb-8">
            Your Cognitive Future is <br/>
            <span className="ss-gradient-text">Measurable.</span>
          </h1>
          
          <p className="ss-fade-up ss-delay-2 text-xl md:text-2xl text-[#94A3B8] font-medium max-w-3xl leading-relaxed mb-12">
            The Brain Omega Test analyzes the exact levels of DHA and EPA in your red blood cells. A definitive biomarker for long-term brain health, scored from 0 to 100.
          </p>

          <div className="ss-fade-up ss-delay-3 w-full max-w-3xl h-3 rounded-full bg-[#344054] flex overflow-hidden mb-16 shadow-inner">
            <div className="h-full bg-[var(--ss-red)] w-1/3 opacity-80"></div>
            <div className="h-full bg-[var(--ss-amber)] w-1/3 opacity-80"></div>
            <div className="h-full bg-[var(--ss-cyan)] w-1/3 opacity-80"></div>
          </div>
        </div>
      </section>

      {/* Act 1: The Danger (Red) */}
      <section id="science" className="ss-section-red py-24 px-6 md:px-12 bg-white relative">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="ss-fade-up flex items-center gap-3 mb-6">
              <span className="w-3 h-3 rounded-full bg-[var(--ss-red)] shadow-[0_0_12px_var(--ss-red)]"></span>
              <span className="text-sm font-bold uppercase tracking-widest text-[var(--ss-red)]">Needs Work • 0–44</span>
            </div>
            
            <h2 className="ss-fade-up text-4xl md:text-5xl font-bold text-[var(--ss-navy)] leading-tight mb-8">
              Are you starving your brain of its primary building block?
            </h2>
            
            <p className="ss-fade-up text-lg text-[var(--ss-muted)] leading-relaxed mb-10">
              DHA is the most abundant omega-3 fatty acid in the brain. Without sufficient cellular levels, you risk compromising cognitive longevity. Most adults, even those supplementing, fall into the suboptimal range.
            </p>

            <blockquote className="ss-fade-up p-8 bg-[var(--ss-bg)] border-l-4 border-[var(--ss-red)] rounded-r-2xl">
              <p className="text-xl font-medium italic text-[var(--ss-navy)] mb-4 leading-relaxed">
                "Risk for incident AD in the highest RBC DHA quintile (Q5) was 49% lower compared with the lowest quintile (Q1)."
              </p>
              <footer className="text-sm font-bold text-[var(--ss-muted)] uppercase tracking-wider">
                — Sala-Vila et al., Nutrients 2022
              </footer>
            </blockquote>
          </div>
          
          <div className="ss-fade-up flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md aspect-square bg-[var(--ss-bg)] rounded-[3rem] border border-[var(--ss-border)] flex items-center justify-center p-12 shadow-xl shadow-[var(--ss-red)]/5">
              <div className="absolute top-8 left-8">
                <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--ss-muted)]">Sample Result</div>
              </div>
              <div className="text-center">
                <div className="text-[120px] font-bold leading-none text-[var(--ss-red)] mb-4 tracking-tighter">38</div>
                <div className="text-2xl font-bold text-[var(--ss-navy)] uppercase tracking-widest">Needs Work</div>
              </div>
              
              <div className="absolute bottom-12 w-full px-12">
                <div className="ss-score-bar w-full bg-[#FEE2E2]">
                  <div className="ss-score-fill bg-[var(--ss-red)] w-[38%]"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Act 2: The Assessment (Amber) */}
      <section id="biomarkers" className="ss-section-amber py-24 px-6 md:px-12 bg-[#FCFCFD]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16 md:text-center max-w-3xl mx-auto">
            <div className="ss-fade-up flex items-center md:justify-center gap-3 mb-6">
              <span className="w-3 h-3 rounded-full bg-[var(--ss-amber)] shadow-[0_0_12px_var(--ss-amber)]"></span>
              <span className="text-sm font-bold uppercase tracking-widest text-[#D97706]">Fair • 45–79</span>
            </div>
            <h2 className="ss-fade-up text-4xl md:text-5xl font-bold text-[var(--ss-navy)] leading-tight mb-6">
              Establish your baseline.
            </h2>
            <p className="ss-fade-up text-lg text-[var(--ss-muted)] leading-relaxed">
              You can't optimize what you don't measure. We look past standard lipid panels to analyze 5 specific clinical biomarkers within your red blood cell membranes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "DHA", desc: "The primary structural component of the human brain. Critical for cognitive function.", val: "4.2%", stat: "Fair" },
              { title: "EPA", desc: "Essential for modulating cellular inflammation and supporting mood.", val: "0.8%", stat: "Fair" },
              { title: "Omega-3 Index", desc: "Total combined EPA and DHA in your red blood cell membranes.", val: "5.0%", stat: "Fair" },
              { title: "AA:EPA Ratio", desc: "The balance between pro-inflammatory and anti-inflammatory fatty acids.", val: "12:1", stat: "Fair" },
              { title: "Omega-6:Omega-3", desc: "Overall dietary balance reflecting your inflammatory status.", val: "6:1", stat: "Fair" }
            ].map((marker, i) => (
              <div key={i} className="ss-fade-up bg-white p-8 rounded-2xl border border-[var(--ss-border)] shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-xl font-bold text-[var(--ss-navy)]">{marker.title}</h3>
                  <div className="text-lg font-bold text-[#D97706]">{marker.val}</div>
                </div>
                <p className="text-sm text-[var(--ss-muted)] leading-relaxed mb-6 h-10">{marker.desc}</p>
                <div className="ss-score-bar bg-[#FEF3C7]">
                  <div className="ss-score-fill bg-[var(--ss-amber)] w-[65%]"></div>
                </div>
              </div>
            ))}

            {/* The Index Card itself */}
            <div className="ss-fade-up bg-[var(--ss-navy)] p-8 rounded-2xl border border-[var(--ss-navy-light)] shadow-xl text-white flex flex-col justify-center">
              <h3 className="text-2xl font-bold mb-4">The Brain Omega Index™</h3>
              <p className="text-[#94A3B8] text-sm leading-relaxed mb-8">We synthesize all 5 biomarkers into a single, actionable score from 0-100, weighting DHA heavily for cognitive focus.</p>
              <div className="flex items-center gap-4 text-sm font-bold uppercase tracking-wider text-[var(--ss-amber)]">
                See Sample Report <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Act 3: The Goal (Cyan) */}
      <section id="test" className="ss-section-cyan py-24 px-6 md:px-12 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="ss-fade-up order-2 lg:order-1 relative flex justify-center">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#E0F2FE] to-[#F0F9FF] rounded-3xl transform -rotate-3 scale-105 border border-[#BAE6FD]"></div>
            <img 
              src="/__mockup/images/bot-premium-kit.png" 
              alt="Brain Omega Test Kit" 
              className="relative z-10 w-full max-w-md rounded-2xl shadow-2xl mix-blend-multiply"
            />
            
            <div className="absolute -bottom-8 -right-4 bg-white p-6 rounded-2xl shadow-2xl border border-[var(--ss-border)] z-20 flex flex-col gap-2 min-w-[200px]">
              <div className="flex justify-between items-end mb-2">
                <div className="text-[10px] font-bold text-[var(--ss-muted)] uppercase tracking-widest">Brain Omega Score</div>
                <div className="text-xs font-bold text-[var(--ss-cyan)] uppercase tracking-wider">Optimal</div>
              </div>
              <div className="text-5xl font-bold text-[var(--ss-navy)] leading-none tracking-tighter">88<span className="text-2xl text-[var(--ss-muted)]">/100</span></div>
              <div className="ss-score-bar w-full bg-[#CFFAFE] mt-2">
                <div className="ss-score-fill bg-[var(--ss-cyan)] w-[88%]"></div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="ss-fade-up flex items-center gap-3 mb-6">
              <span className="w-3 h-3 rounded-full bg-[var(--ss-cyan)] shadow-[0_0_12px_var(--ss-cyan)]"></span>
              <span className="text-sm font-bold uppercase tracking-widest text-[#0284C7]">Optimal • 80–100</span>
            </div>
            
            <h2 className="ss-fade-up text-4xl md:text-5xl font-bold text-[var(--ss-navy)] leading-tight mb-8">
              Reach the optimal zone.
            </h2>
            
            <p className="ss-fade-up text-lg text-[var(--ss-muted)] leading-relaxed mb-10">
              The path to optimal cognitive health starts with clear data. Order your clinical-grade test kit, collect a painless sample from home, and receive your comprehensive digital report.
            </p>

            <ul className="ss-fade-up space-y-4 mb-10">
              {[
                "CLIA-certified laboratory analysis",
                "Painless finger-prick collection",
                "Pre-paid return shipping included",
                "HSA/FSA eligible purchase"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-[var(--ss-navy)] font-medium">
                  <ShieldCheck className="w-5 h-5 text-[var(--ss-cyan)]" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="ss-fade-up flex flex-col sm:flex-row items-center gap-4">
              <Button 
                onClick={ctaClick}
                className="w-full sm:w-auto bg-[var(--ss-cyan)] hover:bg-[#0096D1] text-white font-bold rounded-full px-8 py-7 text-lg uppercase tracking-wide shadow-xl shadow-[#00AEEF]/20 transition-all hover:-translate-y-1"
              >
                Order Test Kit — $149
              </Button>
            </div>
          </div>
          
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[var(--ss-navy)] text-[#94A3B8] py-16 px-6 md:px-12 border-t border-[var(--ss-navy-light)]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div className="flex items-center gap-4">
            <img src="/__mockup/images/brand-bot-icon.svg" alt="BOT Icon" className="w-10 h-10 opacity-50 grayscale" />
            <span className="text-white font-bold text-xl tracking-tight">Brain Omega Test</span>
          </div>
          <div className="flex gap-8 text-sm font-semibold">
            <a href="#" className="hover:text-white transition-colors">Science</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
        <div className="max-w-6xl mx-auto text-xs leading-relaxed opacity-60 text-center md:text-left">
          *These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease. The Brain Omega Test provides personalized information regarding your Omega-3 levels to help you make lifestyle decisions. Always consult your physician before beginning any new diet or supplement regimen.
          <br/><br/>
          © {new Date().getFullYear()} Brain Omega Test. All rights reserved.
        </div>
      </footer>

    </div>
  );
}
