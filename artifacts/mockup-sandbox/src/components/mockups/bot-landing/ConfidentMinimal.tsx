import React, { useEffect, useRef, useState } from "react";
import "./ConfidentMinimal.css";
import { ArrowRight, ShieldCheck, Activity, Brain, Clock, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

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

    document.querySelectorAll(".cm-reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export function ConfidentMinimal() {
  useScrollReveal();

  const ctaClick = () => alert("Redirect to checkout!");

  return (
    <div className="cm-root min-h-screen antialiased bg-[#FAF9F6] text-[#1A1A1A] selection:bg-[#FF3366] selection:text-white">
      {/* Navigation - Quiet */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-6 flex justify-between items-center bg-[#FAF9F6]/90 backdrop-blur-md border-b border-black/5 transition-all duration-500">
        <div className="text-xs tracking-[0.2em] uppercase font-bold text-[#1A1A1A]">
          Brain Omega Test
        </div>
        <div className="hidden md:flex items-center space-x-12 text-xs tracking-widest uppercase text-[#1A1A1A]/50 font-medium">
          <a href="#science" className="hover:text-[#1A1A1A] transition-colors">Science</a>
          <a href="#biomarkers" className="hover:text-[#1A1A1A] transition-colors">Biomarkers</a>
          <a href="#order" className="hover:text-[#1A1A1A] transition-colors">Order</a>
        </div>
        <button onClick={ctaClick} className="text-xs tracking-widest uppercase font-bold border-b border-[#1A1A1A] pb-1 hover:text-[#FF3366] hover:border-[#FF3366] transition-all">
          Order Kit
        </button>
      </nav>

      {/* Hero Section - Restrained Premium */}
      <section className="relative min-h-[90vh] flex flex-col justify-center px-6 md:px-12 pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40 mix-blend-multiply">
          <img 
            src="/__mockup/images/bot-premium-hero.png" 
            alt="Abstract wellness" 
            className="w-full h-full object-cover filter grayscale contrast-125 opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FAF9F6] via-transparent to-[#FAF9F6]"></div>
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <p className="cm-reveal text-xs tracking-[0.3em] uppercase text-[#1A1A1A]/50 mb-8 font-bold">
            Diagnostic Clarity for Cognitive Longevity
          </p>
          <h1 className="cm-reveal cm-delay-1 font-serif text-5xl md:text-7xl lg:text-8xl font-light leading-[1.05] mb-10 text-[#1A1A1A] tracking-tight">
            Know your mind.<br />
            <span className="italic text-[#1A1A1A]/40">Protect your future.</span>
          </h1>
          <p className="cm-reveal cm-delay-2 text-lg md:text-xl text-[#1A1A1A]/60 max-w-2xl mx-auto font-light leading-relaxed mb-12">
            A clinical-grade, at-home blood test measuring omega-3 fatty acids in your red blood cells. The definitive biomarker for cognitive longevity, finally accessible.
          </p>
          <div className="cm-reveal cm-delay-3 flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8">
            <button onClick={ctaClick} className="group relative overflow-hidden bg-[#1A1A1A] text-white px-10 py-5 text-xs tracking-[0.2em] uppercase font-bold transition-all hover:shadow-2xl">
              <span className="relative z-10 flex items-center space-x-3">
                <span>Order the Test</span>
                <ArrowRight size={16} strokeWidth={2} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            <span className="text-xs tracking-widest uppercase text-[#1A1A1A]/50 font-bold">$149 USD</span>
          </div>
        </div>
      </section>

      {/* Quote Section - Spacious */}
      <section id="science" className="py-32 px-6 md:px-12 bg-white flex justify-center text-center">
        <div className="max-w-4xl">
          <div className="cm-reveal mx-auto w-px h-24 bg-black/10 mb-16"></div>
          <h2 className="cm-reveal cm-delay-1 font-serif text-3xl md:text-5xl font-light leading-tight mb-12 text-[#1A1A1A]">
            "Risk for incident AD in the highest RBC DHA quintile (Q5) was 49% lower compared with the lowest quintile (Q1)."
          </h2>
          <p className="cm-reveal cm-delay-2 text-xs tracking-[0.2em] uppercase text-[#1A1A1A]/50 font-bold">
            — Sala-Vila et al., Nutrients 2022
          </p>
        </div>
      </section>

      {/* The Report & Index - Restrained */}
      <section id="biomarkers" className="py-32 px-6 md:px-12 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          
          <div className="order-2 lg:order-1 cm-reveal">
            <div className="bg-white p-12 lg:p-16 border border-black/5 shadow-sm relative overflow-hidden group rounded-sm">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#1A1A1A]/5 rounded-full blur-[80px] -mr-10 -mt-10"></div>
              
              <div className="relative z-10">
                <p className="text-xs tracking-[0.2em] uppercase text-[#1A1A1A]/40 mb-16 font-bold">
                  The Brain Omega Index
                </p>
                <div className="mb-6 flex items-baseline">
                  <span className="font-serif text-8xl font-light text-[#1A1A1A] leading-none">82</span>
                  <span className="text-2xl text-[#1A1A1A]/40 ml-2">/100</span>
                </div>
                <div className="text-xs tracking-[0.2em] uppercase text-[#1A1A1A] font-bold mb-16 border border-[#1A1A1A]/20 inline-block px-4 py-2 rounded-full">
                  Optimal Tier
                </div>
              </div>

              <div className="relative z-10 space-y-8">
                <div className="border-t border-black/5 pt-4">
                  <div className="flex justify-between text-xs tracking-widest uppercase mb-3 font-bold">
                    <span className="text-[#1A1A1A]/60">Needs Work</span>
                    <span className="text-[#1A1A1A]/40">0 – 44</span>
                  </div>
                </div>
                <div className="border-t border-black/5 pt-4">
                  <div className="flex justify-between text-xs tracking-widest uppercase mb-3 font-bold">
                    <span className="text-[#1A1A1A]/60">Fair</span>
                    <span className="text-[#1A1A1A]/40">45 – 79</span>
                  </div>
                </div>
                <div className="border-t border-black/5 pt-4">
                  <div className="flex justify-between text-xs tracking-widest uppercase mb-3 font-bold">
                    <span className="text-[#1A1A1A]">Optimal</span>
                    <span className="text-[#1A1A1A]">80 – 100</span>
                  </div>
                  <div className="w-full h-1 bg-black/5 rounded-full overflow-hidden mt-4">
                    <div className="w-[10%] h-full bg-[#1A1A1A] ml-[80%] rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="order-1 lg:order-2">
            <p className="cm-reveal text-xs tracking-[0.3em] uppercase text-[#1A1A1A]/50 mb-6 font-bold">
              Precision Metrics
            </p>
            <h2 className="cm-reveal cm-delay-1 font-serif text-4xl md:text-5xl font-light leading-tight mb-8 text-[#1A1A1A]">
              What we measure.
            </h2>
            <p className="cm-reveal cm-delay-2 text-lg text-[#1A1A1A]/60 font-light leading-relaxed mb-12">
              A standard blood panel ignores these critical fatty acids. We measure the specific lipids incorporated into your red blood cell membranes, providing a precise window into your long-term cellular architecture.
            </p>
            
            <div className="cm-reveal cm-delay-3 space-y-6">
              {[
                { name: "DHA", desc: "The primary structural lipid of the brain." },
                { name: "EPA", desc: "Crucial for modulating cellular inflammation." },
                { name: "Omega-3 Index", desc: "Total combined RBC EPA + DHA." },
                { name: "AA:EPA Ratio", desc: "The balance of pro- to anti-inflammatory lipids." },
                { name: "Omega-6:Omega-3", desc: "Your overall essential fatty acid ratio." }
              ].map((analyte, i) => (
                <div key={i} className="flex flex-col sm:flex-row sm:items-baseline border-b border-black/5 pb-6">
                  <div className="w-full sm:w-1/3 text-xs tracking-[0.15em] uppercase text-[#1A1A1A] font-bold mb-2 sm:mb-0">
                    {analyte.name}
                  </div>
                  <div className="w-full sm:w-2/3 text-[#1A1A1A]/60 font-light text-sm sm:text-base">
                    {analyte.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The Direct Response Moment - Loud, High Conviction, Unmissable */}
      <section id="order" className="py-24 px-6 md:px-12 bg-[#FF3366] text-white">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          <div className="lg:w-1/2 cm-reveal">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-sm text-white text-xs tracking-widest font-bold uppercase mb-8 border border-white/20 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-[#00FF66] animate-pulse"></span>
              Kits in stock. HSA/FSA Eligible.
            </div>
            
            <h2 className="font-serif text-5xl md:text-7xl font-light leading-[1.05] mb-8">
              Your brain needs Omega-3.<br />
              <span className="font-bold italic">Are you getting enough?</span>
            </h2>
            
            <p className="text-xl text-white/90 font-light leading-relaxed mb-10 max-w-lg">
              Stop guessing. Stop taking supplements blindly. Take control of your cognitive future today with clinical-grade data.
            </p>
            
            <div className="bg-white/10 p-6 md:p-8 rounded-sm border border-white/20 backdrop-blur-sm mb-10">
              <div className="flex justify-between items-end mb-6 border-b border-white/20 pb-6">
                <div>
                  <h3 className="font-serif text-2xl mb-1">Brain Omega Test Kit</h3>
                  <p className="text-white/70 text-sm font-light">Complete diagnostic & digital report</p>
                </div>
                <div className="text-3xl font-light">$149</div>
              </div>
              <Button 
                onClick={ctaClick}
                className="w-full bg-white text-[#FF3366] hover:bg-black hover:text-white font-bold tracking-[0.1em] uppercase text-sm py-8 transition-all duration-300 shadow-[0_8px_30px_rgba(0,0,0,0.12)] hover:shadow-2xl"
              >
                Order Your Kit Now
              </Button>
            </div>

            <div className="flex items-center gap-6 text-sm font-medium text-white/80">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#00FF66]" /> CLIA-Certified
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#00FF66]" /> Fast Results
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2 relative cm-reveal cm-delay-2">
            <div className="relative z-10 bg-white p-4 rounded-sm shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
              <img 
                src="/__mockup/images/bot-kit-direct.png" 
                alt="Brain Omega Test Kit" 
                className="w-full h-auto object-cover rounded-sm"
              />
            </div>
            
            {/* Social Proof floating element */}
            <div className="absolute -bottom-10 -left-10 z-20 bg-white text-[#1A1A1A] p-6 rounded-sm shadow-2xl border border-black/5 max-w-sm hidden md:block">
              <div className="flex gap-1 text-yellow-400 mb-3 text-lg">★★★★★</div>
              <p className="text-sm font-light italic mb-3">"I thought my diet was perfect. This test proved I wasn't absorbing enough DHA. Incredible clarity."</p>
              <div className="text-xs tracking-widest uppercase font-bold text-[#1A1A1A]/50">— Sarah M., 44</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 md:px-12 border-t border-black/5 bg-[#FAF9F6] text-[#1A1A1A]/40 text-xs font-light">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div className="tracking-[0.2em] uppercase font-bold text-[#1A1A1A]">
            Brain Omega Test
          </div>
          <div className="flex gap-8 tracking-widest uppercase font-bold">
            <a href="#" className="hover:text-[#1A1A1A] transition-colors">Science</a>
            <a href="#" className="hover:text-[#1A1A1A] transition-colors">Methodology</a>
            <a href="#" className="hover:text-[#1A1A1A] transition-colors">Privacy</a>
            <a href="#" className="hover:text-[#1A1A1A] transition-colors">Terms</a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto text-center md:text-left leading-relaxed max-w-4xl">
          *These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease. The Brain Omega Test provides personalized information regarding your Omega-3 levels to help you make lifestyle decisions. Always consult your physician before beginning any new diet or supplement regimen.
          <br /><br />
          © {new Date().getFullYear()} Brain Omega Test. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
