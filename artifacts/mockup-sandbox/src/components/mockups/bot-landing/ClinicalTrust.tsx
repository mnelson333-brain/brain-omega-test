import React, { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, ShieldCheck, Beaker, FileText, ChevronRight, Activity, Brain } from "lucide-react";
import "./ClinicalTrust.css";

export function ClinicalTrust() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-200">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-6 h-6 text-blue-600" />
            <span className="font-semibold text-lg tracking-tight text-slate-900">Brain Omega Test</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#science" className="hover:text-blue-600 transition-colors">The Science</a>
            <a href="#biomarkers" className="hover:text-blue-600 transition-colors">Biomarkers</a>
            <a href="#process" className="hover:text-blue-600 transition-colors">How it Works</a>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-md font-medium text-sm transition-colors flex items-center gap-2">
            Order Test <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="z-10 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-6 border border-blue-100">
              <ShieldCheck className="w-4 h-4" />
              <span>Clinically Validated Diagnostics</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900 leading-[1.1] mb-6">
              Measure the biomarkers that matter for <span className="text-blue-600">long-term brain health.</span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
              An at-home blood test measuring DHA and EPA in red blood cell membranes. Serious diagnostic insight for health-conscious adults taking control of their cognitive future.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-md font-medium text-base transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20">
                Order Your Kit — $149
              </button>
              <span className="text-sm text-slate-500 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                CLIA-certified lab analysis
              </span>
            </div>
          </div>
          <div className="relative z-10 md:h-[600px] animate-fade-in-left">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-100 to-slate-50 rounded-2xl transform rotate-3 scale-105 -z-10"></div>
            <img 
              src="/__mockup/images/clinical-hero.png" 
              alt="Modern laboratory equipment" 
              className="rounded-2xl shadow-xl object-cover w-full h-full border border-white/50"
            />
            
            {/* Floating UI Element */}
            <div className="absolute -bottom-6 -left-6 bg-white p-5 rounded-xl shadow-xl border border-slate-100 flex items-center gap-4 animate-float">
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
                <Brain className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <div className="text-sm text-slate-500 font-medium">Brain Omega Index</div>
                <div className="text-xl font-bold text-slate-900">Comprehensive Report</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Science Section */}
      <section id="science" className="py-24 bg-white border-y border-slate-100">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Beaker className="w-10 h-10 text-blue-600 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Rooted in Peer-Reviewed Science</h2>
          <blockquote className="text-xl md:text-2xl font-medium text-slate-700 leading-relaxed mb-8">
            "Risk for incident AD in the highest RBC DHA quintile (Q5) was 49% lower compared with the lowest quintile (Q1)."
          </blockquote>
          <cite className="text-sm font-semibold text-slate-500 uppercase tracking-wider block">
            — Sala-Vila et al., Nutrients 2022
          </cite>
          
          <div className="mt-16 grid sm:grid-cols-3 gap-8 text-left">
            <div className="p-6 bg-slate-50 rounded-lg">
              <div className="text-3xl font-bold text-blue-600 mb-2">49%</div>
              <div className="text-sm text-slate-600 font-medium">Lower risk of incident Alzheimer's disease observed in the highest DHA quintile.</div>
            </div>
            <div className="p-6 bg-slate-50 rounded-lg">
              <div className="text-3xl font-bold text-blue-600 mb-2">RBC</div>
              <div className="text-sm text-slate-600 font-medium">Red blood cell membrane testing offers superior long-term status stability over plasma.</div>
            </div>
            <div className="p-6 bg-slate-50 rounded-lg">
              <div className="text-3xl font-bold text-blue-600 mb-2">CLIA</div>
              <div className="text-sm text-slate-600 font-medium">All samples processed in our certified clinical laboratory facilities.</div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Measure */}
      <section id="biomarkers" className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-16">
            <h2 className="text-3xl font-bold mb-4">Precision Biomarkers</h2>
            <p className="text-slate-400 text-lg">Your Brain Omega Index (0–100) is calculated from five critical lipid analytes. We categorize your score into three actionable tiers: Needs Work (0–44), Fair (45–79), and Optimal (80–100).</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "DHA", desc: "Docosahexaenoic acid, the primary structural lipid of the human brain cortex." },
              { name: "EPA", desc: "Eicosapentaenoic acid, crucial for managing cellular inflammatory responses." },
              { name: "Omega-3 Index", desc: "The sum of EPA and DHA expressed as a percentage of total RBC fatty acids." },
              { name: "AA:EPA Ratio", desc: "The balance between pro-inflammatory Arachidonic Acid and anti-inflammatory EPA." },
              { name: "Omega-6:Omega-3", desc: "The overall ratio of major essential fatty acid classes in the cell membrane." }
            ].map((marker, i) => (
              <div key={i} className="p-6 border border-slate-800 bg-slate-800/50 rounded-xl hover:bg-slate-800 transition-colors">
                <h3 className="text-xl font-bold text-blue-400 mb-2">{marker.name}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{marker.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="process" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-10">Clinical Insight, Delivered to Your Door.</h2>
              
              <div className="space-y-8">
                {[
                  { step: "01", title: "Collect your sample", desc: "A simple, painless finger prick provides the few drops of blood required for comprehensive RBC analysis." },
                  { step: "02", title: "Mail it to the lab", desc: "Use the prepaid envelope to send your sample to our CLIA-certified diagnostic laboratory." },
                  { step: "03", title: "Receive your report", desc: "Access your secure portal to view your Brain Omega Index, exact biomarker levels, and clinical insights." }
                ].map((s) => (
                  <div key={s.step} className="flex gap-4">
                    <div className="text-sm font-bold text-blue-600 pt-1">{s.step}</div>
                    <div>
                      <h4 className="text-xl font-semibold text-slate-900 mb-2">{s.title}</h4>
                      <p className="text-slate-600">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <button className="mt-10 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-md font-medium text-base transition-colors inline-flex items-center gap-2">
                Order Your Test Kit <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-blue-50 transform -rotate-3 rounded-2xl -z-10"></div>
              <img 
                src="/__mockup/images/clinical-kit.png" 
                alt="Brain Omega Test Kit" 
                className="w-full h-auto rounded-2xl shadow-lg border border-slate-100"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 py-12 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-slate-400" />
            <span className="font-medium text-slate-600">Brain Omega Test</span>
          </div>
          <div className="text-sm text-slate-500">
            © {new Date().getFullYear()} Brain Omega Test. All rights reserved.
          </div>
          <div className="text-xs text-slate-400 max-w-xs text-right">
            These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.
          </div>
        </div>
      </footer>
    </div>
  );
}
