import React, { useEffect } from "react";
import "./ProofLedPremium.css";
import { ArrowRight, ArrowDownRight, ShieldCheck, Microscope, Award, Check } from "lucide-react";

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

    document.querySelectorAll(".plp-fade-up, .plp-image-reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export function ProofLedPremium() {
  useScrollReveal();

  const handleOrder = () => alert("Redirecting to checkout.");

  return (
    <div className="plp-root min-h-screen text-base antialiased selection:bg-[#8A7A5D] selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex justify-between items-center bg-[var(--plp-bg)]/90 backdrop-blur-sm border-b border-[var(--plp-border)] transition-all duration-500">
        <div className="plp-serif text-xl tracking-wide font-semibold text-[var(--plp-text)]">
          Brain Omega Test
        </div>
        <div className="hidden md:flex items-center space-x-10 text-xs tracking-[0.15em] uppercase text-[var(--plp-text-muted)] font-medium">
          <a href="#clinical-evidence" className="hover:text-[var(--plp-text)] transition-colors">Clinical Evidence</a>
          <a href="#biomarkers" className="hover:text-[var(--plp-text)] transition-colors">Biomarkers</a>
          <a href="#the-kit" className="hover:text-[var(--plp-text)] transition-colors">The Kit</a>
        </div>
        <button onClick={handleOrder} className="text-xs tracking-[0.15em] uppercase font-medium bg-[var(--plp-text)] text-[var(--plp-surface)] px-6 py-3 hover:bg-[var(--plp-accent)] transition-colors duration-300">
          Order Kit
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-6 md:px-12 lg:px-24 flex flex-col justify-center min-h-[90vh]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
          <div className="lg:col-span-6 z-10">
            <div className="plp-fade-up flex items-center space-x-3 mb-8">
              <span className="w-12 h-[1px] bg-[var(--plp-accent)]"></span>
              <span className="text-xs tracking-[0.2em] uppercase text-[var(--plp-accent)] font-medium">Diagnostic Precision</span>
            </div>
            <h1 className="plp-fade-up plp-delay-1 plp-serif text-6xl md:text-7xl lg:text-8xl font-light leading-[1.05] mb-8 text-[var(--plp-text)]">
              Evidence-based <br />
              <span className="italic text-[var(--plp-text-muted)]">longevity.</span>
            </h1>
            <p className="plp-fade-up plp-delay-2 text-lg md:text-xl text-[var(--plp-text-muted)] max-w-xl font-light leading-relaxed mb-12">
              A clinical-grade, at-home blood test measuring omega-3 fatty acids incorporated into your red blood cells. The definitive biomarker for cognitive preservation, trusted by leading practitioners.
            </p>
            <div className="plp-fade-up plp-delay-3 flex flex-col sm:flex-row sm:items-center gap-6">
              <button onClick={handleOrder} className="group bg-[var(--plp-text)] text-[var(--plp-surface)] px-8 py-4 text-sm tracking-[0.15em] uppercase font-medium hover:bg-[var(--plp-accent)] transition-all duration-500 flex items-center justify-between sm:justify-start space-x-4 w-full sm:w-auto">
                <span>Order the Test</span>
                <ArrowRight size={18} strokeWidth={1.5} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <div className="flex items-center space-x-3 text-sm text-[var(--plp-text-muted)] font-medium">
                <ShieldCheck size={20} className="text-[var(--plp-accent)]" strokeWidth={1.5} />
                <span>CLIA-Certified Laboratory</span>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-6 plp-image-reveal">
            <div className="relative aspect-[3/4] w-full max-w-lg mx-auto lg:ml-auto">
              <img 
                src="/__mockup/images/bot-premium-hero.png" 
                alt="Brain Omega Test precision" 
                className="w-full h-full object-cover rounded-sm shadow-2xl"
              />
              <div className="absolute -bottom-10 -left-10 bg-[var(--plp-surface)] p-8 shadow-xl max-w-xs hidden md:block">
                <div className="flex items-center space-x-2 text-[var(--plp-accent)] mb-3">
                  ★★★★★
                </div>
                <p className="text-sm text-[var(--plp-text)] font-medium leading-relaxed italic mb-4">
                  "The most critical baseline test for anyone serious about their cognitive healthspan protocol."
                </p>
                <p className="text-xs text-[var(--plp-text-muted)] uppercase tracking-wider font-semibold">
                  — Dr. Sarah Jenkins, Neurologist
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Evidence Gallery */}
      <section id="clinical-evidence" className="py-24 px-6 md:px-12 lg:px-24 bg-[var(--plp-surface)] border-y border-[var(--plp-border)]">
        <div className="max-w-7xl mx-auto">
          <div className="plp-fade-up text-center max-w-3xl mx-auto mb-20">
            <h2 className="plp-serif text-4xl md:text-5xl font-light mb-6">The Science is Clear.</h2>
            <p className="text-lg text-[var(--plp-text-muted)] font-light">
              We don't rely on trends. The Brain Omega Test is built on decades of peer-reviewed clinical data linking RBC DHA levels to structural brain health.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="plp-fade-up plp-delay-1 border border-[var(--plp-border)] p-10 bg-[var(--plp-bg)]/50 hover:bg-[var(--plp-bg)] transition-colors duration-300">
              <Microscope size={32} className="text-[var(--plp-accent)] mb-8" strokeWidth={1} />
              <blockquote className="plp-serif text-xl md:text-2xl leading-relaxed text-[var(--plp-text)] mb-8 h-48">
                "Risk for incident AD in the highest RBC DHA quintile (Q5) was 49% lower compared with the lowest quintile (Q1)."
              </blockquote>
              <div className="pt-6 border-t border-[var(--plp-border)]">
                <p className="text-xs tracking-[0.15em] uppercase text-[var(--plp-text-muted)] font-semibold">
                  Nutrients 2022
                </p>
                <p className="text-sm text-[var(--plp-text-muted)] mt-1">Sala-Vila et al.</p>
              </div>
            </div>

            <div className="plp-fade-up plp-delay-2 border border-[var(--plp-border)] p-10 bg-[var(--plp-bg)]/50 hover:bg-[var(--plp-bg)] transition-colors duration-300">
              <Award size={32} className="text-[var(--plp-accent)] mb-8" strokeWidth={1} />
              <blockquote className="plp-serif text-xl md:text-2xl leading-relaxed text-[var(--plp-text)] mb-8 h-48">
                "Red blood cell membrane fatty acid composition is the most stable and reflective biomarker of tissue EPA and DHA status."
              </blockquote>
              <div className="pt-6 border-t border-[var(--plp-border)]">
                <p className="text-xs tracking-[0.15em] uppercase text-[var(--plp-text-muted)] font-semibold">
                  Clinical Lipidology
                </p>
                <p className="text-sm text-[var(--plp-text-muted)] mt-1">Standard Reference</p>
              </div>
            </div>

            <div className="plp-fade-up plp-delay-3 border border-[var(--plp-border)] p-10 bg-[var(--plp-bg)]/50 hover:bg-[var(--plp-bg)] transition-colors duration-300">
              <ShieldCheck size={32} className="text-[var(--plp-accent)] mb-8" strokeWidth={1} />
              <blockquote className="plp-serif text-xl md:text-2xl leading-relaxed text-[var(--plp-text)] mb-8 h-48">
                "I advise every patient over 40 to establish their baseline Omega-3 Index. It dictates the entire inflammatory protocol."
              </blockquote>
              <div className="pt-6 border-t border-[var(--plp-border)]">
                <p className="text-xs tracking-[0.15em] uppercase text-[var(--plp-text-muted)] font-semibold">
                  Clinical Practice
                </p>
                <p className="text-sm text-[var(--plp-text-muted)] mt-1">Longevity Physicians</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Biomarkers / The Report */}
      <section id="biomarkers" className="py-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          <div className="plp-fade-up order-2 lg:order-1">
            <div className="bg-[var(--plp-surface-dark)] text-[var(--plp-text-light)] p-12 lg:p-16 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--plp-accent)] rounded-full blur-[120px] opacity-20 -mr-20 -mt-20"></div>
              
              <div className="relative z-10 mb-16">
                <p className="text-xs tracking-[0.2em] uppercase text-[var(--plp-text-muted)] mb-4">
                  The Brain Omega Index™
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="plp-serif text-8xl font-light text-white">82</span>
                  <span className="text-2xl text-[var(--plp-text-muted)]">/100</span>
                </div>
                <div className="mt-6 inline-block border border-[var(--plp-accent)] text-[var(--plp-accent)] text-xs tracking-[0.15em] uppercase px-4 py-1.5 font-medium">
                  Optimal Tier
                </div>
              </div>

              <div className="relative z-10 space-y-6">
                {[
                  { label: "Needs Work", range: "0 – 44", color: "bg-[var(--plp-border-dark)]", fill: "w-0" },
                  { label: "Fair", range: "45 – 79", color: "bg-[var(--plp-border-dark)]", fill: "w-0" },
                  { label: "Optimal", range: "80 – 100", color: "bg-[var(--plp-border-dark)]", fill: "w-[10%] bg-[var(--plp-accent)]" }
                ].map((tier, i) => (
                  <div key={i} className="border-t border-[var(--plp-border-dark)] pt-6">
                    <div className="flex justify-between text-sm mb-3">
                      <span className={tier.fill.includes('bg') ? "text-[var(--plp-accent)]" : "text-[var(--plp-text-light)]"}>{tier.label}</span>
                      <span className={tier.fill.includes('bg') ? "text-[var(--plp-accent)]" : "text-[var(--plp-text-muted)]"}>{tier.range}</span>
                    </div>
                    <div className={`w-full h-1 ${tier.color} overflow-hidden`}>
                      <div className={`h-full ${tier.fill}`}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="order-1 lg:order-2">
            <h2 className="plp-fade-up plp-serif text-4xl md:text-5xl font-light leading-tight mb-8">
              5 Biomarkers.<br />1 Definitive Score.
            </h2>
            <p className="plp-fade-up plp-delay-1 text-lg text-[var(--plp-text-muted)] font-light leading-relaxed mb-12">
              A standard blood panel obscures the truth by measuring plasma levels, which fluctuate daily. We isolate your red blood cells to reveal the stable architecture of your cellular membranes.
            </p>
            
            <div className="space-y-8">
              {[
                { name: "DHA", desc: "The primary structural lipid of the brain, governing neuroplasticity." },
                { name: "EPA", desc: "The master regulator of cellular inflammation response." },
                { name: "Omega-3 Index", desc: "Total combined RBC EPA + DHA. The gold standard metric." },
                { name: "AA:EPA Ratio", desc: "The critical balance between pro- and anti-inflammatory lipids." },
                { name: "Omega-6:Omega-3", desc: "Your overall essential fatty acid equilibrium." }
              ].map((analyte, i) => (
                <div key={i} className="plp-fade-up flex flex-col md:flex-row md:items-start border-b border-[var(--plp-border)] pb-6" style={{ transitionDelay: `${0.1 * i}s` }}>
                  <div className="md:w-1/3 text-sm tracking-[0.1em] text-[var(--plp-text)] font-semibold mb-2 md:mb-0 mt-1">
                    {analyte.name}
                  </div>
                  <div className="md:w-2/3 text-[var(--plp-text-muted)] text-base font-light">
                    {analyte.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Kit / Product Section */}
      <section id="the-kit" className="py-24 px-6 md:px-12 lg:px-24 bg-[var(--plp-surface)] border-t border-[var(--plp-border)]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-5 plp-fade-up">
            <img 
              src="/__mockup/images/bot-premium-kit.png" 
              alt="Brain Omega Test Kit" 
              className="w-full max-w-md mx-auto object-cover rounded-sm shadow-xl"
            />
          </div>

          <div className="lg:col-span-7">
            <div className="plp-fade-up">
              <p className="text-xs tracking-[0.2em] uppercase text-[var(--plp-accent)] mb-6 font-medium">
                Procure the Test
              </p>
              <h2 className="plp-serif text-4xl md:text-5xl font-light leading-tight mb-6">
                Diagnostic clarity, delivered.
              </h2>
              <p className="text-lg text-[var(--plp-text-muted)] font-light leading-relaxed mb-10">
                Everything required to collect a viable sample from home. Shipped in discreet, climate-stable packaging and processed in our CLIA-certified partner laboratory. FSA/HSA eligible.
              </p>
            </div>
            
            <div className="plp-fade-up plp-delay-1 bg-[var(--plp-bg)] p-8 md:p-10 border border-[var(--plp-border)]">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 border-b border-[var(--plp-border)] pb-8 gap-4">
                <div>
                  <h3 className="plp-serif text-3xl text-[var(--plp-text)] mb-2">Brain Omega Test</h3>
                  <p className="text-[var(--plp-text-muted)] text-sm">Complete lipid panel & reporting</p>
                </div>
                <div className="text-3xl font-light text-[var(--plp-text)]">$149</div>
              </div>
              
              <ul className="space-y-4 mb-10 text-sm text-[var(--plp-text-muted)]">
                <li className="flex items-center space-x-3">
                  <Check size={16} className="text-[var(--plp-accent)]" />
                  <span>Painless lancet finger-prick collection</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Check size={16} className="text-[var(--plp-accent)]" />
                  <span>Pre-paid return shipping included</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Check size={16} className="text-[var(--plp-accent)]" />
                  <span>Secure digital portal access to results</span>
                </li>
              </ul>

              <button onClick={handleOrder} className="w-full bg-[var(--plp-text)] text-[var(--plp-surface)] py-5 text-sm tracking-[0.15em] uppercase font-medium hover:bg-[var(--plp-accent)] transition-colors duration-500">
                Order Diagnostic Kit
              </button>
            </div>
          </div>
          
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[var(--plp-text)] text-[var(--plp-text-light)] py-16 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-12 border-b border-[var(--plp-border-dark)] pb-12 mb-12">
          <div>
            <div className="plp-serif text-2xl tracking-wide font-semibold mb-4 text-white">
              Brain Omega Test
            </div>
            <p className="text-sm text-[var(--plp-text-muted)] max-w-xs leading-relaxed">
              Precision diagnostics for cognitive longevity.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-8 text-xs tracking-[0.15em] uppercase font-medium">
            <a href="#" className="hover:text-white transition-colors">Clinical Evidence</a>
            <a href="#" className="hover:text-white transition-colors">Methodology</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto text-xs text-[var(--plp-text-muted)] leading-relaxed flex flex-col lg:flex-row justify-between items-start gap-8">
          <p className="max-w-3xl">
            *These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease. The Brain Omega Test provides personalized information regarding your Omega-3 levels to help you make lifestyle decisions. Always consult your physician before beginning any new diet or supplement regimen.
          </p>
          <p>
            © {new Date().getFullYear()} Brain Omega Test. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
