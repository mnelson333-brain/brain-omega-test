import React, { useEffect } from "react";
import "./WarmMomentum.css";
import { ArrowRight, Activity, Shield, Zap, Target } from "lucide-react";

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    document.querySelectorAll(".wm-fade-in").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export function WarmMomentum() {
  useScrollReveal();

  const handleCta = () => alert("Proceed to order");

  return (
    <div className="wm-root font-sans">
      
      {/* Alert Bar */}
      <div className="bg-[#1D2939] text-white text-center py-2 px-4 text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2">
        <div className="w-2 h-2 rounded-full bg-[#E61E26] wm-pulse-dot"></div>
        Kits available now. HSA/FSA eligible.
      </div>

      {/* Nav */}
      <nav className="wm-nav sticky top-0 z-50 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img src="/__mockup/images/brand-bot-logo.png" alt="Brain Omega Test" className="h-8" />
        </div>
        <button onClick={handleCta} className="wm-btn-primary px-6 py-2.5 text-sm hidden sm:block">
          Order Now — $149
        </button>
        <button onClick={handleCta} className="wm-btn-primary px-5 py-2 text-sm sm:hidden">
          Order
        </button>
      </nav>

      {/* Hero */}
      <section className="relative pt-16 pb-24 px-6 overflow-hidden flex flex-col items-center text-center">
        {/* Decor */}
        <div className="absolute top-0 right-10 w-64 h-64 bg-[#FDBA16] rounded-full blur-[100px] opacity-20"></div>
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#E61E26] rounded-full blur-[120px] opacity-10"></div>
        
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="wm-fade-in inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-gray-200 shadow-sm text-sm font-bold text-[#1D2939] mb-8">
            <img src="/__mockup/images/brand-bot-icon.svg" className="w-5 h-5" alt="" />
            <span>The definitive biomarker for cellular brain health.</span>
          </div>
          
          <h1 className="wm-fade-in wm-delay-1 wm-title-huge mb-6">
            YOUR BRAIN NEEDS <span className="wm-text-gradient">OMEGA-3</span>.<br/>ARE YOU GUESSING?
          </h1>
          
          <p className="wm-fade-in wm-delay-2 text-xl text-gray-600 mb-10 max-w-2xl mx-auto font-medium">
            A standard blood panel ignores the most critical structural fats in your brain. 
            Stop taking supplements blindly—measure your exact RBC DHA & EPA levels at home.
          </p>
          
          <div className="wm-fade-in wm-delay-3 flex flex-col sm:flex-row justify-center items-center gap-4">
            <button onClick={handleCta} className="wm-btn-primary px-8 py-4 text-lg w-full sm:w-auto flex items-center justify-center gap-2">
              Get Your Test Kit <ArrowRight size={20} />
            </button>
            <div className="flex items-center gap-2 text-sm font-bold text-gray-500">
              <Shield size={18} className="text-[#00AEEF]" /> CLIA-Certified Lab
            </div>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="wm-fade-in mt-16 relative max-w-5xl w-full">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#F0F4F8] z-10 h-full w-full"></div>
          <img 
            src="/__mockup/images/bot-kit-direct.png" 
            alt="Brain Omega Test Kit"
            className="w-full max-w-2xl mx-auto rounded-2xl shadow-2xl relative z-0 transform rotate-1"
          />
          
          {/* Floating UI Element */}
          <div className="absolute top-1/4 right-[10%] z-20 bg-white p-4 rounded-xl shadow-xl border border-gray-100 hidden md:flex items-center gap-4 animate-[bounce_3s_ease-in-out_infinite]">
            <div className="text-4xl font-black text-[#00AEEF]">82</div>
            <div>
              <div className="text-[10px] uppercase font-bold text-gray-400">Brain Omega Score</div>
              <div className="text-sm font-bold text-[#1D2939]">Optimal Range</div>
            </div>
          </div>
        </div>
      </section>

      {/* Science Quote */}
      <section className="py-24 px-6 wm-bg-diagonal text-white">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <Target size={40} className="text-[#FDBA16] mx-auto mb-8" />
          <h2 className="wm-fade-in text-3xl md:text-5xl font-black leading-tight mb-8">
            THE DATA IS UNDENIABLE.
          </h2>
          <blockquote className="wm-fade-in wm-delay-1 text-xl md:text-2xl font-medium leading-relaxed italic border-l-4 border-[#E61E26] pl-6 text-left mb-8 max-w-3xl mx-auto bg-white/5 p-6 rounded-r-xl">
            "Risk for incident AD in the highest RBC DHA quintile (Q5) was 49% lower compared with the lowest quintile (Q1)."
            <footer className="mt-4 text-xs font-bold text-[#00AEEF] not-italic uppercase tracking-widest">
              — Sala-Vila et al., Nutrients 2022
            </footer>
          </blockquote>
        </div>
      </section>

      {/* Biomarkers / The Report */}
      <section className="py-24 px-6 bg-white relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 wm-fade-in">
            <h2 className="text-4xl md:text-5xl font-black text-[#1D2939] mb-4 uppercase">
              5 Precision Biomarkers
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto font-medium">
              We translate complex lipid science into a single actionable dashboard.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            <div className="order-2 lg:order-1 space-y-6">
              {[
                { name: "DHA", desc: "The primary structural component of the human brain. Critical for cognitive function." },
                { name: "EPA", desc: "Essential for modulating cellular inflammation and supporting mood." },
                { name: "Omega-3 Index", desc: "Total combined EPA and DHA in your red blood cell membranes." },
                { name: "AA:EPA Ratio", desc: "The balance between pro-inflammatory and anti-inflammatory fatty acids." },
                { name: "Omega-6:Omega-3", desc: "Overall dietary balance reflecting your inflammatory status." }
              ].map((item, i) => (
                <div key={i} className="wm-fade-in flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
                  <div className="w-8 h-8 rounded-full bg-[#1D2939] text-white flex items-center justify-center font-bold text-sm shrink-0 mt-1">
                    {i+1}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#1D2939] mb-1">{item.name}</h3>
                    <p className="text-gray-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="order-1 lg:order-2 wm-fade-in wm-delay-2">
              <div className="wm-card p-8 bg-[#1D2939] text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#E61E26] rounded-full blur-[80px] opacity-40"></div>
                
                <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-8">The Brain Omega Score</h3>
                
                <div className="mb-10">
                  <div className="wm-gauge-bar w-full mb-4 relative">
                    {/* Score indicator */}
                    <div className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-4 border-[#1D2939] rounded-full" style={{ left: '42%' }}></div>
                  </div>
                  <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                    <span className="text-[#E61E26]">Needs Work (0-44)</span>
                    <span className="text-[#FDBA16]">Fair (45-79)</span>
                    <span className="text-[#00AEEF]">Optimal (80+)</span>
                  </div>
                </div>

                <div className="bg-white/10 rounded-xl p-6 border border-white/10 text-center">
                  <div className="text-6xl font-black text-white mb-1">42</div>
                  <div className="text-sm font-bold text-[#E61E26] uppercase tracking-widest mb-2">Needs Work</div>
                  <p className="text-sm text-gray-300">
                    A score in this range indicates significant room for improvement in your cellular DHA/EPA saturation.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 wm-bg-gradient-amber text-[#1D2939] text-center">
        <div className="max-w-3xl mx-auto wm-fade-in">
          <img src="/__mockup/images/brand-bot-icon.svg" className="w-16 h-16 mx-auto mb-6 brightness-0 opacity-80" alt="" />
          <h2 className="text-4xl md:text-6xl font-black mb-6 uppercase">
            Start Optimizing Today.
          </h2>
          <p className="text-xl font-medium mb-10 text-[#1D2939]/80">
            Order your kit, collect your sample in 5 minutes, and get clarity on your cellular brain health.
          </p>
          <button onClick={handleCta} className="wm-btn-secondary px-10 py-5 text-xl w-full sm:w-auto shadow-2xl">
            Order Your Kit — $149
          </button>
          <div className="mt-8 flex justify-center gap-6 text-sm font-bold uppercase tracking-widest text-[#1D2939]/70">
            <span className="flex items-center gap-2"><Zap size={16}/> Free Shipping</span>
            <span className="flex items-center gap-2"><Shield size={16}/> Secure Data</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1D2939] text-gray-400 py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <img src="/__mockup/images/brand-bot-logo.png" className="h-6 brightness-0 invert opacity-50" alt="Brain Omega Test" />
          <div className="text-xs font-bold uppercase tracking-widest flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-8 text-xs leading-relaxed text-gray-500 opacity-60 text-center md:text-left">
          *These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.
        </div>
      </footer>

    </div>
  );
}
