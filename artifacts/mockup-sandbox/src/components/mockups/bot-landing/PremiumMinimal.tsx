import React, { useEffect, useRef } from "react";
import "./PremiumMinimal.css";
import { ArrowRight, ChevronRight, Droplet, Brain, Activity } from "lucide-react";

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

    document.querySelectorAll(".pm-fade-up").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export function PremiumMinimal() {
  useScrollReveal();

  return (
    <div className="pm-root min-h-screen text-base antialiased selection:bg-[var(--pm-accent-light)] selection:text-[var(--pm-text)]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-8 py-6 flex justify-between items-center bg-[var(--pm-bg)]/80 backdrop-blur-md border-b border-[var(--pm-border)]/50 transition-all duration-500">
        <div className="text-sm tracking-[0.2em] uppercase font-medium text-[var(--pm-text)]">
          Brain Omega Test
        </div>
        <div className="hidden md:flex items-center space-x-12 text-sm tracking-widest uppercase text-[var(--pm-muted)]">
          <a href="#science" className="hover:text-[var(--pm-text)] transition-colors">Science</a>
          <a href="#biomarkers" className="hover:text-[var(--pm-text)] transition-colors">Biomarkers</a>
          <a href="#order" className="hover:text-[var(--pm-text)] transition-colors">Order</a>
        </div>
        <button className="text-sm tracking-widest uppercase font-medium border-b border-[var(--pm-text)] pb-1 hover:text-[var(--pm-accent)] hover:border-[var(--pm-accent)] transition-all">
          Order Kit
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col justify-center px-8 md:px-16 pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/__mockup/images/bot-premium-hero.png" 
            alt="Abstract wellness" 
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--pm-bg)] via-transparent to-[var(--pm-bg)]/50"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--pm-bg)] to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl">
          <p className="pm-fade-up text-sm tracking-[0.3em] uppercase text-[var(--pm-accent)] mb-8 font-medium">
            Diagnostic Clarity for Longevity
          </p>
          <h1 className="pm-fade-up pm-delay-1 pm-serif text-5xl md:text-7xl lg:text-8xl font-light leading-[1.1] mb-10 text-[var(--pm-text)]">
            Know your mind.<br />
            <span className="italic text-[var(--pm-muted)]">Protect your future.</span>
          </h1>
          <p className="pm-fade-up pm-delay-2 text-lg md:text-xl text-[var(--pm-muted)] max-w-xl font-light leading-relaxed mb-12">
            A clinical-grade, at-home blood test measuring omega-3 fatty acids in your red blood cells. The definitive biomarker for cognitive longevity.
          </p>
          <div className="pm-fade-up pm-delay-3 flex items-center space-x-6">
            <button className="bg-[var(--pm-text)] text-[var(--pm-bg)] px-10 py-5 text-sm tracking-[0.2em] uppercase font-medium hover:bg-[var(--pm-accent)] transition-colors duration-500 flex items-center space-x-3">
              <span>Order the Test</span>
              <ArrowRight size={16} strokeWidth={1.5} />
            </button>
            <span className="text-sm tracking-widest uppercase text-[var(--pm-muted)]">$149 USD</span>
          </div>
        </div>
      </section>

      {/* Quote / Science Section */}
      <section id="science" className="py-32 px-8 md:px-16 bg-[var(--pm-surface)] flex justify-center text-center">
        <div className="max-w-4xl">
          <div className="pm-fade-up mx-auto w-px h-16 bg-[var(--pm-border)] mb-12"></div>
          <h2 className="pm-fade-up pm-delay-1 pm-serif text-3xl md:text-5xl font-light leading-snug mb-12 text-[var(--pm-text)]">
            "Risk for incident AD in the highest RBC DHA quintile (Q5) was 49% lower compared with the lowest quintile (Q1)."
          </h2>
          <p className="pm-fade-up pm-delay-2 text-sm tracking-[0.2em] uppercase text-[var(--pm-muted)] font-medium">
            — Sala-Vila et al., Nutrients 2022
          </p>
        </div>
      </section>

      {/* The Report & Index */}
      <section className="py-32 px-8 md:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="order-2 lg:order-1 pm-fade-up">
            <div className="aspect-[4/5] bg-[var(--pm-surface)] p-12 flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--pm-accent-light)] rounded-full blur-[100px] -mr-10 -mt-10 opacity-60"></div>
              
              <div className="relative z-10">
                <p className="text-xs tracking-[0.2em] uppercase text-[var(--pm-muted)] mb-16">
                  Sample Report
                </p>
                <div className="mb-4">
                  <span className="pm-serif text-8xl font-light text-[var(--pm-text)]">82</span>
                  <span className="text-2xl text-[var(--pm-muted)]">/100</span>
                </div>
                <div className="text-sm tracking-[0.2em] uppercase text-[var(--pm-accent)] font-medium mb-12 border border-[var(--pm-accent)]/30 inline-block px-4 py-1.5 rounded-full">
                  Optimal Tier
                </div>
              </div>

              <div className="relative z-10 space-y-6">
                <div className="border-t border-[var(--pm-border)] pt-6">
                  <div className="flex justify-between text-sm mb-2 font-medium">
                    <span className="text-[var(--pm-text)] tracking-wider">Needs Work</span>
                    <span className="text-[var(--pm-muted)]">0 – 44</span>
                  </div>
                  <div className="w-full h-1 bg-[var(--pm-border)] rounded-full overflow-hidden"></div>
                </div>
                <div className="border-t border-[var(--pm-border)] pt-6">
                  <div className="flex justify-between text-sm mb-2 font-medium">
                    <span className="text-[var(--pm-text)] tracking-wider">Fair</span>
                    <span className="text-[var(--pm-muted)]">45 – 79</span>
                  </div>
                  <div className="w-full h-1 bg-[var(--pm-border)] rounded-full overflow-hidden"></div>
                </div>
                <div className="border-t border-[var(--pm-border)] pt-6">
                  <div className="flex justify-between text-sm mb-2 font-medium">
                    <span className="text-[var(--pm-accent)] tracking-wider">Optimal</span>
                    <span className="text-[var(--pm-accent)]">80 – 100</span>
                  </div>
                  <div className="w-full h-1 bg-[var(--pm-accent-light)] rounded-full overflow-hidden">
                    <div className="w-[10%] h-full bg-[var(--pm-accent)]"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="order-1 lg:order-2">
            <p className="pm-fade-up text-sm tracking-[0.3em] uppercase text-[var(--pm-accent)] mb-6 font-medium">
              The Metric
            </p>
            <h2 className="pm-fade-up pm-delay-1 pm-serif text-4xl md:text-5xl font-light leading-tight mb-8">
              The Brain Omega Index.
            </h2>
            <p className="pm-fade-up pm-delay-2 text-lg text-[var(--pm-muted)] font-light leading-relaxed mb-10">
              Not all omega-3s reach the brain. We measure the specific fatty acids—DHA and EPA—incorporated into your red blood cell membranes, providing a precise window into your long-term cellular architecture.
            </p>
            
            <div className="pm-fade-up pm-delay-3 space-y-6">
              {[
                { name: "DHA", desc: "The primary structural lipid of the brain." },
                { name: "EPA", desc: "Crucial for cellular inflammation response." },
                { name: "Omega-3 Index", desc: "Total combined RBC EPA + DHA." },
                { name: "AA:EPA Ratio", desc: "The balance of pro- to anti-inflammatory lipids." },
                { name: "Omega-6:Omega-3", desc: "Your overall essential fatty acid ratio." }
              ].map((analyte, i) => (
                <div key={i} className="flex items-start border-b border-[var(--pm-border)] pb-6">
                  <div className="w-1/3 text-sm tracking-[0.15em] uppercase text-[var(--pm-text)] font-medium mt-1">
                    {analyte.name}
                  </div>
                  <div className="w-2/3 text-[var(--pm-muted)] font-light">
                    {analyte.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Kit / Product Section */}
      <section id="order" className="py-32 px-8 md:px-16 bg-[var(--pm-text)] text-[var(--pm-bg)]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <p className="pm-fade-up text-sm tracking-[0.3em] uppercase text-[var(--pm-accent-light)] mb-6 font-medium">
              Clinical Grade, Delivered
            </p>
            <h2 className="pm-fade-up pm-delay-1 pm-serif text-4xl md:text-5xl font-light leading-tight mb-8">
              Precision testing, without the clinic.
            </h2>
            <p className="pm-fade-up pm-delay-2 text-lg text-[var(--pm-border)] font-light leading-relaxed mb-12">
              Everything required to collect a viable sample from home. Mailed in discreet, climate-stable packaging and processed in our CLIA-certified partner laboratory.
            </p>
            
            <div className="pm-fade-up pm-delay-3 bg-[#262624] p-10 border border-[#333] mb-12">
              <div className="flex justify-between items-end mb-8 border-b border-[#333] pb-8">
                <div>
                  <h3 className="pm-serif text-3xl mb-2">Brain Omega Test</h3>
                  <p className="text-[#A1A09B] font-light">Complete lipid panel & reporting</p>
                </div>
                <div className="text-2xl font-light">$149</div>
              </div>
              <button className="w-full bg-[var(--pm-bg)] text-[var(--pm-text)] py-5 text-sm tracking-[0.2em] uppercase font-medium hover:bg-[var(--pm-accent-light)] transition-colors duration-500">
                Order Diagnostic Kit
              </button>
            </div>
            
            <p className="pm-fade-up text-xs text-[#A1A09B] font-light max-w-md leading-relaxed">
              FSA/HSA eligible. Requires a simple finger prick. Results typically delivered securely via the digital portal within 7-10 business days of lab receipt.
            </p>
          </div>
          
          <div className="pm-fade-up lg:justify-self-end">
            <img 
              src="/__mockup/images/bot-premium-kit.png" 
              alt="Brain Omega Test Kit" 
              className="w-full max-w-md mx-auto aspect-[3/4] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-8 md:px-16 border-t border-[var(--pm-border)] text-sm font-light text-[var(--pm-muted)]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-xs tracking-[0.2em] uppercase font-medium text-[var(--pm-text)]">
            Brain Omega Test
          </div>
          <div className="flex gap-8 text-xs tracking-widest uppercase">
            <a href="#" className="hover:text-[var(--pm-text)]">Science</a>
            <a href="#" className="hover:text-[var(--pm-text)]">Methodology</a>
            <a href="#" className="hover:text-[var(--pm-text)]">Privacy</a>
            <a href="#" className="hover:text-[var(--pm-text)]">Terms</a>
          </div>
          <div className="text-xs">
            © {new Date().getFullYear()} Brain Omega Test. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
