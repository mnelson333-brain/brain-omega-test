import React, { useEffect } from "react";
import "./SingleFocusFunnel.css";
import { ArrowRight, ChevronDown, CheckCircle2, FlaskConical, Activity, HeartPulse } from "lucide-react";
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

    document.querySelectorAll(".sff-fade-up").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export function SingleFocusFunnel() {
  useScrollReveal();

  const ctaClick = () => alert("Redirect to checkout");

  return (
    <div className="sff-root selection:bg-pink-500 selection:text-white">
      {/* Persistent Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-5 flex justify-between items-center bg-white/70 backdrop-blur-xl border-b border-[hsl(var(--sff-border))]/50 transition-all duration-300">
        <div className="font-bold tracking-tight text-lg text-[hsl(var(--sff-text))]">
          Brain Omega Test
        </div>
        <Button 
          onClick={ctaClick}
          className="bg-[hsl(var(--sff-text))] hover:bg-black text-white rounded-full px-6 py-2 h-auto text-sm font-semibold tracking-wide"
        >
          ORDER KIT
        </Button>
      </nav>

      {/* Screen 1: The Hook */}
      <section className="sff-section bg-[hsl(var(--sff-surface))]">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[hsl(var(--sff-surface))] z-10"></div>
          <img 
            src="/__mockup/images/bot-premium-hero.png" 
            alt="Abstract wellness" 
            className="w-full h-full object-cover opacity-[0.15]"
          />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center mt-16">
          <div className="sff-fade-up inline-flex items-center justify-center space-x-2 bg-pink-50 text-pink-600 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-8 border border-pink-100">
            <span className="w-2 h-2 rounded-full bg-pink-500 animate-pulse"></span>
            <span>Clinical Grade Diagnostics</span>
          </div>
          
          <h1 className="sff-fade-up sff-delay-1 sff-serif text-6xl md:text-8xl lg:text-9xl font-medium leading-[1.05] mb-8 text-[hsl(var(--sff-text))]">
            Your brain needs <span className="text-pink-500 italic">omega-3.</span>
          </h1>
          
          <p className="sff-fade-up sff-delay-2 text-xl md:text-2xl text-[hsl(var(--sff-muted))] max-w-2xl mx-auto font-light leading-relaxed mb-12">
            Are you getting enough? Don't guess with your cognitive health. Measure the exact levels of DHA and EPA in your cells.
          </p>
          
          <div className="sff-fade-up sff-delay-3 flex flex-col items-center">
            <Button 
              onClick={ctaClick}
              className="bg-pink-600 hover:bg-pink-700 text-white rounded-full px-10 py-8 text-lg font-bold shadow-[0_8px_30px_rgba(236,72,153,0.3)] hover:scale-105 transition-all duration-300"
            >
              GET YOUR TEST KIT <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <p className="mt-6 text-sm text-[hsl(var(--sff-muted))] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-500" /> HSA/FSA Eligible
            </p>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-[hsl(var(--sff-muted))]">
          <ChevronDown className="w-6 h-6" />
        </div>
      </section>

      {/* Screen 2: The Science */}
      <section className="sff-section bg-[hsl(var(--sff-text))] text-white text-center">
        <div className="max-w-5xl mx-auto px-4">
          <HeartPulse className="sff-fade-up w-12 h-12 text-pink-500 mx-auto mb-10" />
          
          <h2 className="sff-fade-up sff-delay-1 sff-serif text-4xl md:text-6xl lg:text-7xl font-light leading-tight mb-12">
            "Risk for incident AD in the highest RBC DHA quintile (Q5) was 49% lower compared with the lowest quintile (Q1)."
          </h2>
          
          <div className="sff-fade-up sff-delay-2 flex flex-col items-center">
            <div className="w-16 h-px bg-white/20 mb-6"></div>
            <p className="text-sm tracking-[0.2em] uppercase text-white/60 font-medium">
              — Sala-Vila et al., Nutrients 2022
            </p>
          </div>
        </div>
      </section>

      {/* Screen 3: The Biomarkers */}
      <section className="sff-section bg-[hsl(var(--sff-surface))]">
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="sff-fade-up sff-serif text-5xl font-medium mb-8">5 Clinical Biomarkers. 1 Test.</h2>
            <p className="sff-fade-up sff-delay-1 text-lg text-[hsl(var(--sff-muted))] leading-relaxed mb-12">
              A standard blood panel ignores these critical fatty acids. We give you the complete picture of your cellular health.
            </p>
            
            <div className="space-y-6 sff-fade-up sff-delay-2">
              {[
                { name: "DHA", desc: "The primary structural component of the human brain." },
                { name: "EPA", desc: "Essential for modulating cellular inflammation." },
                { name: "Omega-3 Index", desc: "Total combined EPA and DHA in your red blood cell membranes." },
                { name: "AA:EPA Ratio", desc: "The balance between pro-inflammatory and anti-inflammatory fatty acids." },
                { name: "Omega-6:Omega-3", desc: "Overall dietary balance reflecting your inflammatory status." },
              ].map((marker, i) => (
                <div key={i} className="flex gap-4 items-start border-b border-[hsl(var(--sff-border))] pb-6">
                  <div className="font-bold text-pink-500 w-8">0{i+1}</div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">{marker.name}</h3>
                    <p className="text-[hsl(var(--sff-muted))]">{marker.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="order-1 lg:order-2 sff-fade-up flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-pink-100 rounded-full blur-[100px] opacity-50"></div>
              <img 
                src="/__mockup/images/bot-premium-kit.png" 
                alt="Kit contents" 
                className="relative z-10 w-full max-w-md mix-blend-multiply"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Screen 4: The Score */}
      <section className="sff-section bg-[hsl(var(--sff-bg))] overflow-hidden">
        <div className="max-w-6xl mx-auto w-full text-center mb-16">
          <h2 className="sff-fade-up sff-serif text-5xl md:text-6xl font-medium mb-6">The Brain Omega Index™</h2>
          <p className="sff-fade-up sff-delay-1 text-xl text-[hsl(var(--sff-muted))] max-w-2xl mx-auto">
            We synthesize your complex lipid data into a single, actionable score from 0-100. Know exactly where you stand.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto w-full grid grid-cols-1 md:grid-cols-3 gap-6 sff-fade-up sff-delay-2">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-[hsl(var(--sff-border))] flex flex-col items-center text-center">
            <div className="text-4xl font-light text-[hsl(var(--sff-muted))] mb-2">0-44</div>
            <div className="font-bold text-lg mb-4 text-[hsl(var(--sff-text))]">Needs Work</div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-4">
              <div className="h-full bg-slate-300 w-1/3"></div>
            </div>
            <p className="text-sm text-[hsl(var(--sff-muted))]">Significant room for optimization in your dietary protocol.</p>
          </div>
          
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-[hsl(var(--sff-border))] flex flex-col items-center text-center">
            <div className="text-4xl font-light text-[hsl(var(--sff-muted))] mb-2">45-79</div>
            <div className="font-bold text-lg mb-4 text-[hsl(var(--sff-text))]">Fair</div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-4">
              <div className="h-full bg-slate-400 w-2/3"></div>
            </div>
            <p className="text-sm text-[hsl(var(--sff-muted))]">Approaching protective levels, but not quite optimized.</p>
          </div>
          
          <div className="bg-[hsl(var(--sff-text))] text-white p-8 rounded-3xl shadow-xl flex flex-col items-center text-center relative overflow-hidden scale-105 z-10">
            <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500 rounded-full blur-[50px] opacity-20"></div>
            <div className="text-5xl font-light text-pink-400 mb-2">80-100</div>
            <div className="font-bold text-xl mb-4">Optimal</div>
            <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden mb-4">
              <div className="h-full bg-pink-500 w-[90%]"></div>
            </div>
            <p className="text-sm text-white/80">The clinical target for long-term cognitive protection.</p>
          </div>
        </div>
      </section>

      {/* Screen 5: Final Offer CTA */}
      <section className="sff-section bg-pink-600 text-white text-center">
        <div className="absolute inset-0 bg-[url('/__mockup/images/bot-premium-hero.png')] opacity-10 mix-blend-overlay object-cover"></div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="sff-fade-up sff-serif text-5xl md:text-7xl font-medium leading-tight mb-8">
            Stop guessing.<br />Start measuring.
          </h2>
          <p className="sff-fade-up sff-delay-1 text-xl md:text-2xl text-pink-100 font-light mb-12">
            Everything required to collect a viable sample from home. Analyzed in our CLIA-certified partner laboratory.
          </p>
          
          <div className="sff-fade-up sff-delay-2 bg-white text-[hsl(var(--sff-text))] p-8 md:p-12 rounded-[2.5rem] shadow-2xl max-w-lg mx-auto">
            <div className="flex justify-between items-center mb-8 border-b border-slate-100 pb-6">
              <div className="text-left">
                <h3 className="font-bold text-2xl">Brain Omega Test</h3>
                <p className="text-[hsl(var(--sff-muted))]">Complete Lipid Panel</p>
              </div>
              <div className="text-3xl font-light">$149</div>
            </div>
            
            <Button 
              onClick={ctaClick}
              className="w-full bg-pink-600 hover:bg-pink-700 text-white rounded-full py-8 text-xl font-bold shadow-lg hover:shadow-xl transition-all"
            >
              ORDER NOW
            </Button>
            
            <div className="mt-6 flex justify-center gap-6 text-sm font-medium text-[hsl(var(--sff-muted))]">
              <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-green-500"/> Free Shipping</span>
              <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-green-500"/> Secure Checkout</span>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer Minimal */}
      <footer className="py-12 text-center text-sm text-[hsl(var(--sff-muted))] bg-[hsl(var(--sff-surface))]">
        <div className="max-w-4xl mx-auto px-6">
          <p className="mb-6">© {new Date().getFullYear()} Brain Omega Test. All rights reserved.</p>
          <p className="text-xs opacity-70 leading-relaxed max-w-2xl mx-auto">
            *These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease. The Brain Omega Test provides personalized information regarding your Omega-3 levels to help you make lifestyle decisions. Always consult your physician before beginning any new diet or supplement regimen.
          </p>
        </div>
      </footer>
    </div>
  );
}
