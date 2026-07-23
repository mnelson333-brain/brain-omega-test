import React, { useState, useEffect } from "react";
import { ArrowRight, BarChart3, Activity, ActivitySquare, CheckCircle2, FlaskConical, TrendingUp, Info } from "lucide-react";

const BOLD_CYAN = "#06b6d4";
const DARK_NAVY = "#0f172a";
const MUTED_SLATE = "#334155";
const RED_WARN = "#ef4444";
const GOLD_WARN = "#f59e0b";

export function DataDashboard() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-cyan-500 selection:text-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#020617]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FlaskConical className="w-6 h-6 text-cyan-400" />
            <span className="font-bold text-lg tracking-tight text-white">Brain Omega Test</span>
          </div>
          <button className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-5 py-2 rounded text-sm transition-colors uppercase tracking-wider">
            Order Test Kit
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative overflow-hidden pt-20 pb-32">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-cyan-500/20 rounded-full blur-[120px]"></div>
          <div className="absolute top-1/2 left-1/4 w-[600px] h-[300px] bg-indigo-500/20 rounded-full blur-[100px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-bold uppercase tracking-widest">
              <Activity className="w-4 h-4" />
              Quantify Your Cognitive Future
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] text-white tracking-tight">
              See what your <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">brain is made of.</span>
            </h1>
            
            <p className="text-xl text-slate-400 leading-relaxed max-w-lg">
              Stop guessing about your long-term brain health. Measure your exact cellular levels of neuroprotective Omega-3s with a clinical-grade at-home blood test.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-8 py-4 rounded transition-colors uppercase tracking-widest flex items-center justify-center gap-2 text-sm shadow-[0_0_20px_rgba(6,182,212,0.3)]">
                Get Your Dashboard
                <ArrowRight className="w-4 h-4" />
              </button>
              <button className="border border-white/20 hover:bg-white/5 text-white font-bold px-8 py-4 rounded transition-colors uppercase tracking-widest text-sm flex items-center justify-center">
                View Sample Report
              </button>
            </div>
          </div>

          {/* Interactive Mock Dashboard Hero */}
          <div className={`transition-all duration-1000 ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
            <div className="bg-[#0f172a] rounded-2xl border border-white/10 shadow-2xl overflow-hidden backdrop-blur-sm">
              <div className="bg-white/5 border-b border-white/10 px-4 py-3 flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                </div>
                <div className="text-xs font-medium text-slate-400 uppercase tracking-widest ml-4 flex-1">Brain Omega Dashboard</div>
                <div className="text-xs text-slate-500 bg-black/30 px-2 py-1 rounded">Live Demo</div>
              </div>
              
              <div className="p-6">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-black/40 rounded-xl p-5 border border-white/5 relative overflow-hidden group hover:border-cyan-500/30 transition-colors">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                      <BarChart3 className="w-16 h-16 text-cyan-400" />
                    </div>
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Brain Omega Index</div>
                    <div className="text-5xl font-bold text-white mb-2 flex items-baseline gap-1">82<span className="text-lg text-slate-500">/100</span></div>
                    <div className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded">
                      <TrendingUp className="w-3 h-3" /> +14 pts
                    </div>
                  </div>
                  
                  <div className="bg-black/40 rounded-xl p-5 border border-white/5 relative overflow-hidden group hover:border-indigo-500/30 transition-colors">
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Risk Stratification</div>
                    <div className="h-2 w-full bg-slate-800 rounded-full mb-6 overflow-hidden flex">
                      <div className="h-full bg-red-500 w-[20%]"></div>
                      <div className="h-full bg-amber-500 w-[40%]"></div>
                      <div className="h-full bg-cyan-400 w-[40%]"></div>
                    </div>
                    <div className="flex justify-between items-center mt-auto">
                      <span className="text-sm font-bold text-white">Optimal Tier</span>
                      <CheckCircle2 className="w-5 h-5 text-cyan-400" />
                    </div>
                  </div>
                </div>

                <div className="bg-black/40 rounded-xl p-5 border border-white/5">
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Cellular Analytes</div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-24 text-sm font-medium text-slate-300">DHA %</div>
                      <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden relative">
                        <div className="absolute left-0 top-0 bottom-0 bg-cyan-400 w-[85%] rounded-full shadow-[0_0_10px_rgba(34,211,238,0.5)]"></div>
                      </div>
                      <div className="w-12 text-right text-sm font-bold text-white">5.8%</div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-24 text-sm font-medium text-slate-300">EPA %</div>
                      <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden relative">
                        <div className="absolute left-0 top-0 bottom-0 bg-amber-400 w-[45%] rounded-full"></div>
                      </div>
                      <div className="w-12 text-right text-sm font-bold text-white">1.2%</div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-24 text-sm font-medium text-slate-300">Omega-3 Idx</div>
                      <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden relative">
                        <div className="absolute left-0 top-0 bottom-0 bg-cyan-400 w-[78%] rounded-full"></div>
                      </div>
                      <div className="w-12 text-right text-sm font-bold text-white">7.0%</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* The Science Claim */}
      <section className="py-24 bg-black relative border-y border-white/10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <FlaskConical className="w-12 h-12 text-slate-600 mx-auto mb-8" />
          <blockquote className="text-2xl md:text-4xl font-serif italic text-white leading-snug mb-8">
            "Risk for incident AD in the highest RBC DHA quintile (Q5) was <span className="text-cyan-400 font-bold not-italic">49% lower</span> compared with the lowest quintile (Q1)."
          </blockquote>
          <div className="text-slate-400 uppercase tracking-widest text-sm font-bold">
            — Sala-Vila et al., Nutrients 2022
          </div>
        </div>
      </section>

      {/* The Biomarkers Section */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">You can't fix what you don't measure.</h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Our clinical-grade diagnostics decode your cellular membranes to give you actionable data across five critical neuro-biomarkers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <BiomarkerCard 
              name="DHA Levels" 
              desc="The primary structural fatty acid of the brain, crucial for membrane fluidity and neurotransmission."
              metric="> 4.5%"
              target="Target"
              color="cyan"
            />
            <BiomarkerCard 
              name="EPA Levels" 
              desc="Highly anti-inflammatory fatty acid associated with mood regulation and cognitive maintenance."
              metric="> 1.5%"
              target="Target"
              color="indigo"
            />
            <BiomarkerCard 
              name="Omega-3 Index" 
              desc="The combined percentage of DHA and EPA in your red blood cell membranes."
              metric="> 8.0%"
              target="Target"
              color="emerald"
            />
            <BiomarkerCard 
              name="AA:EPA Ratio" 
              desc="The balance between pro-inflammatory Arachidonic Acid and anti-inflammatory EPA."
              metric="< 3.0"
              target="Target"
              color="amber"
            />
            <BiomarkerCard 
              name="Omega-6:3 Ratio" 
              desc="The overall dietary balance of structural fatty acids driving systemic inflammation levels."
              metric="< 4:1"
              target="Target"
              color="amber"
            />
            <div className="bg-gradient-to-br from-cyan-900/40 to-indigo-900/40 rounded-2xl p-8 border border-cyan-500/20 flex flex-col justify-center items-center text-center">
              <div className="text-4xl font-bold text-white mb-2">100</div>
              <div className="text-sm font-bold text-cyan-400 uppercase tracking-widest mb-4">Brain Omega Score</div>
              <p className="text-slate-300 text-sm">A unified, weighted metric telling you exactly where you stand.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tiers Section */}
      <section className="py-24 bg-slate-900/50 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Understand your baseline.</h2>
              <p className="text-slate-400 text-lg mb-8">
                Your custom dashboard categorizes your Brain Omega Index into three actionable tiers, guiding your supplementation and dietary strategy.
              </p>
              
              <div className="space-y-4">
                <TierRow label="Optimal" range="80–100" color="bg-cyan-400" text="text-cyan-400" desc="Neuroprotective levels associated with the lowest risk profiles." />
                <TierRow label="Fair" range="45–79" color="bg-amber-400" text="text-amber-400" desc="Suboptimal levels requiring targeted dietary intervention." />
                <TierRow label="Needs Work" range="0–44" color="bg-red-500" text="text-red-500" desc="Deficient levels correlating with accelerated cognitive decline." />
              </div>
            </div>
            
            <div className="bg-black/50 p-8 rounded-2xl border border-white/10 relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-[50px]"></div>
              <div className="flex items-end gap-4 mb-12">
                <div className="text-7xl font-bold text-white">41</div>
                <div className="text-xl text-slate-500 mb-2">/100</div>
                <div className="ml-auto px-3 py-1 bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-bold uppercase tracking-widest rounded-full">
                  Needs Work
                </div>
              </div>
              
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
                    <span>Protocol Adherence required</span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-red-500 w-[41%] rounded-full shadow-[0_0_10px_rgba(239,68,68,0.5)]"></div>
                  </div>
                </div>
                
                <div className="p-4 bg-white/5 rounded-lg border border-white/5 flex gap-4">
                  <Info className="w-6 h-6 text-amber-400 shrink-0" />
                  <p className="text-sm text-slate-300">
                    Your DHA levels are currently at 2.4%, falling in the bottom quintile. Implementing a high-dose omega-3 protocol is strongly recommended.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-cyan-950/20"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">Ready for your data?</h2>
          <p className="text-xl text-slate-300 mb-10">
            Order your at-home test kit today. A simple finger prick is all it takes to unlock your cognitive biomarker dashboard.
          </p>
          <button className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-10 py-5 rounded-lg transition-all uppercase tracking-widest text-lg shadow-[0_0_30px_rgba(6,182,212,0.4)] hover:shadow-[0_0_40px_rgba(6,182,212,0.6)] hover:-translate-y-1">
            Order Your Test Kit Now
          </button>
        </div>
      </section>

      <footer className="bg-black py-12 border-t border-white/10 text-center text-slate-500 text-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-center gap-2 mb-6 opacity-50">
            <FlaskConical className="w-5 h-5" />
            <span className="font-bold tracking-widest uppercase">Brain Omega Test</span>
          </div>
          <p className="max-w-2xl mx-auto">
            These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease. The Brain Omega Test provides a biomarker reading; all medical decisions should be made with a healthcare professional.
          </p>
        </div>
      </footer>
    </div>
  );
}

function BiomarkerCard({ name, desc, metric, target, color }: { name: string, desc: string, metric: string, target: string, color: string }) {
  return (
    <div className="bg-[#0f172a] rounded-2xl p-6 border border-white/5 hover:border-white/20 transition-colors flex flex-col">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-bold text-white uppercase tracking-wider">{name}</h3>
        <ActivitySquare className="w-5 h-5 text-slate-600" />
      </div>
      <p className="text-sm text-slate-400 mb-8 flex-1">{desc}</p>
      <div className="mt-auto flex items-end justify-between border-t border-white/5 pt-4">
        <div>
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">{target}</div>
          <div className="text-xl font-bold text-white">{metric}</div>
        </div>
      </div>
    </div>
  );
}

function TierRow({ label, range, color, text, desc }: { label: string, range: string, color: string, text: string, desc: string }) {
  return (
    <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
      <div className={`w-2 h-12 rounded-full ${color} shrink-0 mt-1 shadow-[0_0_10px_currentColor]`} style={{ color: "currentColor" }}></div>
      <div>
        <div className="flex items-baseline gap-3 mb-1">
          <h4 className={`text-lg font-bold uppercase tracking-wider ${text}`}>{label}</h4>
          <span className="text-sm font-medium text-slate-500">{range}</span>
        </div>
        <p className="text-sm text-slate-300">{desc}</p>
      </div>
    </div>
  );
}
