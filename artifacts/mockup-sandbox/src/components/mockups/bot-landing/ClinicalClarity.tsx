import React, { useEffect } from "react";
import "./ClinicalClarity.css";
import { ArrowRight, ChevronRight, Activity, Brain, CheckCircle2, ShieldCheck, Microscope } from "lucide-react";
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
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    document.querySelectorAll(".cc-fade-up").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export function ClinicalClarity() {
  useScrollReveal();

  const ctaClick = () => alert("Redirect to checkout!");

  return (
    <div className="cc-root min-h-screen antialiased selection:cc-bg-cyan selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/__mockup/images/brand-bot-logo.png" alt="Brain Omega Test" className="h-8 object-contain" />
          </div>
          <div className="hidden md:flex items-center space-x-8 text-sm font-semibold cc-navy">
            <a href="#science" className="hover:cc-cyan transition-colors">The Science</a>
            <a href="#biomarkers" className="hover:cc-cyan transition-colors">Biomarkers</a>
            <a href="#report" className="hover:cc-cyan transition-colors">Your Report</a>
          </div>
          <Button 
            onClick={ctaClick}
            className="cc-bg-cyan hover:brightness-110 text-white font-bold rounded-lg px-6 shadow-sm transition-all"
          >
            ORDER KIT
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 md:pt-40 md:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative z-10">
            <div className="cc-fade-up inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-bold uppercase tracking-widest cc-navy mb-8">
              <span className="w-2 h-2 rounded-full cc-bg-cyan animate-pulse"></span>
              Clinical-Grade Diagnostics
            </div>
            
            <h1 className="cc-fade-up cc-delay-1 text-5xl md:text-6xl lg:text-7xl font-extrabold cc-navy leading-[1.1] mb-6 tracking-tight">
              See inside your cells. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1D2939] to-[#00AEEF]">Protect your brain.</span>
            </h1>
            
            <p className="cc-fade-up cc-delay-2 text-lg md:text-xl text-slate-600 mb-10 font-medium leading-relaxed max-w-lg">
              The Brain Omega Test is an at-home blood test measuring the exact levels of DHA and EPA in your red blood cell membranes—the definitive biomarkers for cognitive longevity.
            </p>
            
            <div className="cc-fade-up cc-delay-3 flex flex-col sm:flex-row items-center gap-4">
              <Button 
                onClick={ctaClick}
                className="cc-bg-navy hover:brightness-110 text-white font-bold text-lg py-7 px-8 rounded-xl shadow-lg transition-all hover:-translate-y-1 w-full sm:w-auto flex items-center gap-2"
              >
                GET YOUR TEST KIT <ArrowRight className="w-5 h-5" />
              </Button>
              <div className="flex items-center gap-2 text-sm font-bold text-slate-500">
                <ShieldCheck className="w-5 h-5 cc-cyan" />
                CLIA-Certified Lab
              </div>
            </div>
          </div>
          
          <div className="relative z-10 cc-fade-up lg:justify-self-end w-full max-w-lg">
            {/* Report-style Hero Graphic */}
            <div className="cc-card p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 cc-bg-cyan opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
              <div className="flex justify-between items-start mb-8">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Your Result</div>
                  <h3 className="font-bold text-xl cc-navy">Brain Omega Index</h3>
                </div>
                <img src="/__mockup/images/brand-bot-icon.svg" className="w-8 h-8 opacity-20" alt="" />
              </div>
              
              <div className="flex items-end gap-2 mb-6">
                <span className="font-bold text-7xl leading-none cc-cyan">82</span>
                <span className="font-bold text-2xl text-slate-400 mb-1">/100</span>
              </div>
              
              <div className="space-y-4">
                <div className="relative h-4 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div className="absolute top-0 left-0 h-full w-[82%] rounded-full bg-gradient-to-r from-[#E61E26] via-[#FDBA16] to-[#00AEEF]"></div>
                </div>
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  <span>Needs Work (0-44)</span>
                  <span>Fair (45-79)</span>
                  <span className="cc-cyan">Optimal (80-100)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Science Quote */}
      <section id="science" className="py-24 px-6 bg-white border-y border-slate-200/50">
        <div className="max-w-4xl mx-auto text-center">
          <Microscope className="w-12 h-12 cc-cyan mx-auto mb-8 opacity-80" />
          <blockquote className="cc-fade-up text-2xl md:text-4xl font-semibold leading-snug cc-navy mb-8">
            "Risk for incident AD in the highest RBC DHA quintile (Q5) was 49% lower compared with the lowest quintile (Q1)."
          </blockquote>
          <p className="cc-fade-up cc-delay-1 text-sm font-bold uppercase tracking-widest text-slate-500">
            — Sala-Vila et al., Nutrients 2022
          </p>
        </div>
      </section>

      {/* Biomarkers / The Report */}
      <section id="biomarkers" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="cc-fade-up text-sm font-bold uppercase tracking-widest cc-cyan mb-3">5 Biomarkers</h2>
            <h3 className="cc-fade-up cc-delay-1 text-3xl md:text-5xl font-extrabold cc-navy mb-6">A complete cellular profile.</h3>
            <p className="cc-fade-up cc-delay-2 text-lg text-slate-600 max-w-2xl mx-auto font-medium">
              We measure the specific fatty acids incorporated into your red blood cell membranes, providing a precise window into your long-term cognitive foundation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              {[
                { name: "DHA", desc: "The primary structural lipid of the human brain. Critical for cognitive function.", val: "4.8%" },
                { name: "EPA", desc: "Essential for modulating cellular inflammation and supporting mood.", val: "1.2%" },
                { name: "Omega-3 Index", desc: "Total combined EPA and DHA in your red blood cell membranes.", val: "6.0%" },
                { name: "AA:EPA Ratio", desc: "The balance between pro-inflammatory and anti-inflammatory fatty acids.", val: "8.5:1" },
                { name: "Omega-6:Omega-3", desc: "Overall dietary balance reflecting your inflammatory status.", val: "4.2:1" }
              ].map((marker, i) => (
                <div key={i} className="cc-fade-up cc-card p-6 flex flex-col sm:flex-row gap-6 items-start sm:items-center">
                  <div className="w-12 h-12 shrink-0 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 font-bold">
                    0{i + 1}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-lg cc-navy mb-1">{marker.name}</h4>
                    <p className="text-sm text-slate-600 font-medium">{marker.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="cc-fade-up cc-delay-2 lg:sticky lg:top-32 self-start">
              <div className="cc-card p-8 bg-[#1D2939] text-white border-none shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 cc-bg-cyan opacity-20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
                <div className="relative z-10">
                  <h3 className="font-bold text-2xl mb-2">The Brain Omega Index</h3>
                  <p className="text-slate-400 text-sm font-medium mb-10">We synthesize your 5 biomarkers into a single, actionable score from 0-100.</p>
                  
                  <div className="space-y-8">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-bold text-sm uppercase tracking-wider text-[#E61E26]">Needs Work</span>
                        <span className="text-slate-400 text-sm font-bold">0-44</span>
                      </div>
                      <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-[#E61E26] w-[30%]"></div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-bold text-sm uppercase tracking-wider text-[#FDBA16]">Fair</span>
                        <span className="text-slate-400 text-sm font-bold">45-79</span>
                      </div>
                      <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-[#FDBA16] w-[60%]"></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-bold text-sm uppercase tracking-wider text-[#00AEEF]">Optimal</span>
                        <span className="text-slate-400 text-sm font-bold">80-100</span>
                      </div>
                      <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-[#00AEEF] w-[90%] shadow-[0_0_10px_#00AEEF]"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA / Footer */}
      <section className="py-24 px-6 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto text-center">
          <img src="/__mockup/images/brand-bot-icon.svg" className="w-16 h-16 mx-auto mb-8" alt="Brain Omega Test Icon" />
          <h2 className="cc-fade-up text-4xl md:text-5xl font-extrabold cc-navy mb-6 tracking-tight">
            Stop guessing. Start measuring.
          </h2>
          <p className="cc-fade-up cc-delay-1 text-lg text-slate-600 mb-10 font-medium max-w-2xl mx-auto">
            Get clinical-grade insights into your cellular health delivered straight to your digital dashboard.
          </p>
          <div className="cc-fade-up cc-delay-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              onClick={ctaClick}
              className="cc-bg-cyan hover:brightness-110 text-white font-bold text-lg py-7 px-10 rounded-xl shadow-lg transition-all hover:-translate-y-1 w-full sm:w-auto"
            >
              ORDER KIT - $149
            </Button>
          </div>
          <div className="cc-fade-up cc-delay-3 mt-8 flex flex-wrap justify-center gap-6 text-sm font-bold text-slate-500 uppercase tracking-widest">
            <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 cc-cyan" /> Free Shipping</span>
            <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 cc-cyan" /> HSA/FSA Eligible</span>
          </div>
        </div>
      </section>

      <footer className="bg-slate-50 py-12 px-6 border-t border-slate-200 text-center md:text-left">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <img src="/__mockup/images/brand-bot-logo.png" alt="Brain Omega Test" className="h-6 opacity-50 grayscale" />
          </div>
          <p className="text-xs text-slate-400 font-medium max-w-xl">
            *These statements have not been evaluated by the FDA. This product is not intended to diagnose, treat, cure, or prevent any disease. Always consult your physician.
          </p>
        </div>
      </footer>
    </div>
  );
}
