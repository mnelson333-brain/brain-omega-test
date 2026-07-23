import React, { useEffect, useState } from "react";
import "./QuietUrgency.css";
import { ArrowRight, ChevronRight, Activity, Beaker, ShieldCheck } from "lucide-react";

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

    document.querySelectorAll(".qu-fade-up, .qu-chart-bar").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  return scrolled;
}

export function QuietUrgency() {
  useScrollReveal();
  const scrolled = useScrolled();

  const handleOrder = () => alert("Redirect to checkout!");

  return (
    <div className="qu-root min-h-screen text-base antialiased selection:bg-white selection:text-black pb-24">
      {/* Navigation */}
      <nav className={`qu-nav fixed top-0 left-0 right-0 z-50 px-6 py-5 flex justify-between items-center ${scrolled ? 'scrolled' : ''}`}>
        <div className="text-sm font-semibold tracking-widest uppercase text-white">
          Brain Omega Test
        </div>
        <div className="hidden md:flex items-center space-x-8 text-xs tracking-[0.2em] uppercase text-neutral-400">
          <a href="#science" className="hover:text-white transition-colors">The Science</a>
          <a href="#biomarkers" className="hover:text-white transition-colors">Biomarkers</a>
        </div>
        <button 
          onClick={handleOrder}
          className="text-xs tracking-[0.2em] uppercase font-bold bg-white text-black px-6 py-3 hover:bg-neutral-200 transition-colors"
        >
          Order Kit
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex flex-col justify-center px-6 md:px-16 pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/__mockup/images/bot-premium-hero.png" 
            alt="Brain health visualization" 
            className="w-full h-full object-cover opacity-40 mix-blend-luminosity grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-[#030303]"></div>
          <div className="absolute inset-0 bg-[#030303]/40"></div>
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto w-full text-center flex flex-col items-center">
          <div className="qu-fade-up inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs tracking-widest uppercase text-neutral-300 mb-8 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
            Kits Available Now
          </div>
          <h1 className="qu-fade-up qu-delay-1 qu-serif text-5xl md:text-7xl lg:text-8xl font-medium leading-[1.1] mb-8 text-white tracking-tight">
            Clarity for your <br />
            <span className="italic text-neutral-400">cognitive future.</span>
          </h1>
          <p className="qu-fade-up qu-delay-2 text-lg md:text-xl text-neutral-400 max-w-2xl font-light leading-relaxed mb-12">
            The clinical-grade, at-home blood test measuring the exact levels of DHA and EPA in your cellular membranes. Know your baseline.
          </p>
          <div className="qu-fade-up qu-delay-3">
            <button onClick={handleOrder} className="group relative inline-flex items-center justify-center bg-white text-black px-10 py-5 text-sm tracking-[0.2em] uppercase font-bold hover:bg-neutral-200 transition-all duration-300 overflow-hidden">
              <span className="relative z-10 flex items-center gap-3">
                Order Diagnostic Kit <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            <div className="mt-4 flex items-center justify-center gap-4 text-xs tracking-widest uppercase text-neutral-500 font-medium">
              <span>$149 USD</span>
              <span className="w-1 h-1 rounded-full bg-neutral-600"></span>
              <span>HSA/FSA Eligible</span>
            </div>
          </div>
        </div>
      </section>

      {/* The Science Urgency */}
      <section id="science" className="py-32 px-6 md:px-16 bg-[#0a0a0a] border-y border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <div className="qu-fade-up mx-auto w-px h-24 bg-gradient-to-b from-white/0 via-white/20 to-white/0 mb-12"></div>
          <h2 className="qu-fade-up qu-delay-1 qu-serif text-3xl md:text-5xl font-normal leading-snug mb-10 text-white">
            "Risk for incident AD in the highest RBC DHA quintile (Q5) was 49% lower compared with the lowest quintile (Q1)."
          </h2>
          <p className="qu-fade-up qu-delay-2 text-xs tracking-[0.2em] uppercase text-neutral-500 font-bold mb-16">
            — Sala-Vila et al., Nutrients 2022
          </p>
          
          <div className="qu-fade-up qu-delay-3 max-w-2xl mx-auto text-neutral-400 font-light leading-relaxed">
            <p className="mb-6">Don't guess with your cognitive longevity. A standard blood panel ignores these critical fatty acids.</p>
            <p>If you don't measure your baseline, you have no idea if your diet or supplement protocol is actually reaching your cells. We provide the definitive metric.</p>
          </div>
        </div>
      </section>

      {/* The Report & Index */}
      <section id="biomarkers" className="py-32 px-6 md:px-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1 qu-fade-up">
            <div className="bg-[#0f0f0f] border border-white/10 p-10 md:p-14 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-[120px] opacity-[0.03] group-hover:opacity-[0.05] transition-opacity duration-700"></div>
              
              <div className="relative z-10">
                <div className="flex justify-between items-end mb-12">
                  <p className="text-xs tracking-[0.2em] uppercase text-neutral-500 font-bold">
                    The Brain Omega Index
                  </p>
                  <div className="text-right">
                    <span className="qu-serif text-7xl font-normal text-white leading-none">82</span>
                    <span className="text-xl text-neutral-500 font-light">/100</span>
                  </div>
                </div>
                
                <div className="text-xs tracking-[0.2em] uppercase text-black bg-white font-bold inline-block px-4 py-1.5 mb-12">
                  Optimal Tier
                </div>
              </div>

              <div className="relative z-10 space-y-8">
                <div>
                  <div className="flex justify-between text-xs tracking-widest uppercase mb-3 font-medium">
                    <span className="text-neutral-500">Needs Work (0-44)</span>
                  </div>
                  <div className="w-full h-px bg-white/10 relative"></div>
                </div>
                <div>
                  <div className="flex justify-between text-xs tracking-widest uppercase mb-3 font-medium">
                    <span className="text-neutral-500">Fair (45-79)</span>
                  </div>
                  <div className="w-full h-px bg-white/10 relative"></div>
                </div>
                <div>
                  <div className="flex justify-between text-xs tracking-widest uppercase mb-3 font-bold">
                    <span className="text-white">Optimal (80-100)</span>
                  </div>
                  <div className="w-full h-px bg-white/10 relative">
                    <div className="qu-chart-bar absolute top-0 left-0 h-px bg-white w-[15%]"></div>
                    <div className="absolute top-1/2 left-[15%] -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="order-1 lg:order-2">
            <h2 className="qu-fade-up qu-serif text-4xl md:text-5xl font-normal leading-tight mb-8 text-white">
              5 clinical biomarkers. <br />1 simple score.
            </h2>
            <p className="qu-fade-up qu-delay-1 text-lg text-neutral-400 font-light leading-relaxed mb-12">
              We synthesize your complex lipid data into a single, actionable index. We measure the exact fatty acids incorporated into your red blood cell membranes.
            </p>
            
            <div className="qu-fade-up qu-delay-2 space-y-6">
              {[
                { name: "DHA", desc: "The primary structural lipid of the brain." },
                { name: "EPA", desc: "Crucial for cellular inflammation response." },
                { name: "Omega-3 Index", desc: "Total combined RBC EPA + DHA." },
                { name: "AA:EPA Ratio", desc: "The balance of pro- to anti-inflammatory lipids." },
                { name: "Omega-6:Omega-3", desc: "Your overall essential fatty acid ratio." }
              ].map((analyte, i) => (
                <div key={i} className="flex items-start border-b border-white/10 pb-6 group">
                  <div className="w-1/3 text-xs tracking-[0.15em] uppercase text-white font-bold mt-1 group-hover:text-neutral-300 transition-colors">
                    {analyte.name}
                  </div>
                  <div className="w-2/3 text-neutral-400 font-light text-sm leading-relaxed">
                    {analyte.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Kit / Process Section */}
      <section className="py-32 px-6 md:px-16 bg-[#0f0f0f] border-t border-white/5 relative overflow-hidden">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
          <div>
            <h2 className="qu-fade-up qu-serif text-4xl md:text-5xl font-normal leading-tight mb-8 text-white">
              Precision testing, <br />without the clinic.
            </h2>
            <div className="qu-fade-up qu-delay-1 space-y-10 mt-12">
              {[
                { title: "Order Your Kit", desc: "Shipped fast to your door in discreet, climate-stable packaging.", icon: <Beaker size={20} strokeWidth={1.5}/> },
                { title: "Quick Collection", desc: "A simple, nearly painless finger-prick takes just 5 minutes.", icon: <Activity size={20} strokeWidth={1.5}/> },
                { title: "Clinical Analysis", desc: "Processed in our CLIA-certified partner laboratory. Results in 7-10 days.", icon: <ShieldCheck size={20} strokeWidth={1.5}/> },
              ].map((step, i) => (
                <div key={i} className="flex gap-6">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white">
                    {step.icon}
                  </div>
                  <div>
                    <h3 className="text-sm tracking-widest uppercase font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-neutral-400 font-light leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="qu-fade-up qu-delay-2 lg:justify-self-end w-full">
            <div className="bg-[#1a1a1a] p-8 md:p-12 border border-white/5 relative">
              <div className="absolute top-0 right-0 w-full h-1/2 bg-gradient-to-b from-white/[0.02] to-transparent"></div>
              <img 
                src="/__mockup/images/bot-premium-kit.png" 
                alt="Brain Omega Test Kit" 
                className="w-full max-w-sm mx-auto aspect-square object-contain relative z-10 drop-shadow-2xl"
              />
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-white/10 pt-8">
                <div>
                  <h3 className="qu-serif text-2xl text-white mb-1">Brain Omega Test</h3>
                  <p className="text-neutral-500 text-sm font-light">$149 USD • FSA/HSA Eligible</p>
                </div>
                <button onClick={handleOrder} className="w-full sm:w-auto bg-white text-black px-8 py-4 text-xs tracking-[0.2em] uppercase font-bold hover:bg-neutral-200 transition-colors whitespace-nowrap">
                  Order Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Bottom CTA triggered by scroll */}
      <div className={`qu-sticky-cta ${scrolled ? 'visible' : ''}`}>
        <button onClick={handleOrder} className="bg-white text-black px-8 py-4 text-xs tracking-[0.2em] uppercase font-bold shadow-[0_10px_40px_rgba(255,255,255,0.15)] hover:bg-neutral-200 hover:scale-105 transition-all duration-300 flex items-center gap-3">
          Order Diagnostic Kit <ArrowRight size={14} />
        </button>
      </div>

      {/* Footer */}
      <footer className="py-16 px-6 md:px-16 border-t border-white/10 text-xs font-light text-neutral-500 bg-[#030303]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div className="tracking-[0.2em] uppercase font-bold text-white">
            Brain Omega Test
          </div>
          <div className="flex gap-8 tracking-widest uppercase">
            <a href="#" className="hover:text-white transition-colors">Science</a>
            <a href="#" className="hover:text-white transition-colors">Methodology</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
        <div className="max-w-6xl mx-auto text-center md:text-left text-neutral-600 leading-relaxed max-w-3xl">
          *These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease. The Brain Omega Test provides personalized information regarding your Omega-3 levels to help you make lifestyle decisions. Always consult your physician before beginning any new diet or supplement regimen.
          <br /><br />
          © {new Date().getFullYear()} Brain Omega Test. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
