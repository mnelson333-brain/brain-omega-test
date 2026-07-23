import React, { useEffect } from "react";
import "./BoldLuxe.css";
import { ArrowRight, ChevronRight, Activity, Brain, Shield, Clock, Plus } from "lucide-react";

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

    document.querySelectorAll(".bl-fade-up").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export function BoldLuxe() {
  useScrollReveal();

  const handleOrder = () => alert("Redirecting to secure checkout...");

  return (
    <div className="bl-root">
      <div className="bl-texture"></div>

      {/* Announcement Bar */}
      <div className="bg-[#1F1F1F] text-[#F5F5F0] text-center py-2 text-xs tracking-[0.15em] uppercase font-medium border-b border-[#262626]">
        <span className="text-[#D4AF37] mr-2">✦</span>
        Clinical-grade testing. FSA/HSA Eligible.
      </div>

      {/* Navbar */}
      <nav className="fixed top-10 left-0 right-0 z-50 px-6 md:px-12 py-4 flex justify-between items-center transition-all duration-500 backdrop-blur-lg bg-[#0A0A0A]/80 border-b border-[#262626]">
        <div className="flex items-center gap-3 text-lg font-serif tracking-wide font-semibold text-[#F5F5F0]">
          <Brain className="w-6 h-6 text-[#D4AF37]" />
          Brain Omega Test
        </div>
        <div className="hidden md:flex items-center space-x-8 text-xs tracking-[0.1em] uppercase text-[#A3A3A3]">
          <a href="#science" className="hover:text-[#F5F5F0] transition-colors">The Science</a>
          <a href="#biomarkers" className="hover:text-[#F5F5F0] transition-colors">Biomarkers</a>
          <a href="#faq" className="hover:text-[#F5F5F0] transition-colors">FAQ</a>
        </div>
        <button 
          onClick={handleOrder}
          className="bl-btn px-6 py-2.5 text-xs rounded-none"
        >
          Order Kit
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-transparent to-[#0A0A0A] z-10"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/80 to-transparent z-10 w-full md:w-2/3"></div>
          <img 
            src="/__mockup/images/bot-premium-hero.png" 
            alt="Premium wellness" 
            className="w-full h-full object-cover opacity-60 object-right"
          />
        </div>

        <div className="relative z-20 max-w-4xl mt-12">
          <div className="bl-fade-up inline-flex items-center gap-2 px-3 py-1 bg-[#1F1F1F] border border-[#262626] text-[#D4AF37] text-xs tracking-widest uppercase mb-8">
            <Shield className="w-3.5 h-3.5" />
            CLIA-Certified Diagnostic
          </div>
          
          <h1 className="bl-fade-up bl-delay-1 font-serif text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.05] mb-8 font-semibold text-[#F5F5F0]">
            Don't guess with your <br/>
            <span className="italic font-light text-[#D4AF37]">cognitive longevity.</span>
          </h1>
          
          <p className="bl-fade-up bl-delay-2 text-lg md:text-xl text-[#A3A3A3] max-w-2xl font-light leading-relaxed mb-12">
            The definitive at-home blood test measuring omega-3 fatty acids in your red blood cell membranes. Serious diagnostic clarity, delivered to your door.
          </p>
          
          <div className="bl-fade-up bl-delay-3 flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <button onClick={handleOrder} className="bl-btn px-10 py-5 text-sm flex items-center justify-center gap-3 w-full sm:w-auto">
              <span>Secure Your Test Kit</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <div className="text-sm tracking-widest uppercase text-[#A3A3A3] font-medium flex flex-col gap-1">
              <span>$149 Complete Panel</span>
              <span className="text-[10px] text-[#A3A3A3]/70">FSA/HSA Eligible</span>
            </div>
          </div>

          <div className="bl-fade-up bl-delay-4 mt-16 grid grid-cols-3 gap-8 border-t border-[#262626] pt-8 max-w-2xl">
            <div>
              <div className="text-[#D4AF37] font-serif text-2xl font-bold mb-1">5</div>
              <div className="text-xs tracking-wider text-[#A3A3A3] uppercase">Key Biomarkers</div>
            </div>
            <div>
              <div className="text-[#D4AF37] font-serif text-2xl font-bold mb-1">100</div>
              <div className="text-xs tracking-wider text-[#A3A3A3] uppercase">Point Index Score</div>
            </div>
            <div>
              <div className="text-[#D4AF37] font-serif text-2xl font-bold mb-1">2</div>
              <div className="text-xs tracking-wider text-[#A3A3A3] uppercase">Weeks to Results</div>
            </div>
          </div>
        </div>
      </section>

      {/* The Science Urgency */}
      <section id="science" className="py-24 md:py-32 px-6 md:px-12 bg-[#141414] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37] rounded-full blur-[150px] opacity-[0.03]"></div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="aspect-square md:aspect-[4/3] bg-[#1F1F1F] p-8 md:p-12 relative overflow-hidden border border-[#262626]">
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#A3A3A3 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
              <div className="relative z-10 flex flex-col h-full justify-between">
                <Brain className="w-12 h-12 text-[#D4AF37]" />
                <div>
                  <h3 className="text-sm tracking-[0.2em] uppercase text-[#A3A3A3] mb-4">Clinical Finding</h3>
                  <blockquote className="font-serif text-2xl md:text-4xl leading-tight text-[#F5F5F0]">
                    "Risk for incident AD in the highest RBC DHA quintile (Q5) was <span className="text-[#D4AF37] italic">49% lower</span> compared with the lowest quintile (Q1)."
                  </blockquote>
                  <p className="mt-6 text-sm tracking-widest uppercase text-[#A3A3A3] font-medium border-l-2 border-[#D4AF37] pl-4">
                    — Sala-Vila et al., Nutrients 2022
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="order-1 lg:order-2 bl-fade-up">
            <h2 className="text-[#D4AF37] text-sm tracking-[0.2em] uppercase font-bold mb-6 flex items-center gap-2">
              <span className="w-8 h-px bg-[#D4AF37]"></span> The Science
            </h2>
            <h3 className="font-serif text-4xl md:text-5xl font-semibold mb-8 leading-tight">
              Stop supplementing blindly. Start measuring precisely.
            </h3>
            <p className="text-lg text-[#A3A3A3] font-light leading-relaxed mb-8">
              Absorption rates of omega-3s vary wildly between individuals. Taking a supplement without establishing a baseline is mere guesswork.
            </p>
            <p className="text-lg text-[#A3A3A3] font-light leading-relaxed mb-10">
              The Brain Omega Test bypasses generic metrics to measure exactly what matters: the levels of DHA and EPA incorporated directly into your red blood cell membranes. This provides a definitive window into your long-term cellular architecture.
            </p>
            <button onClick={handleOrder} className="bl-btn-outline px-8 py-4 text-sm inline-flex items-center gap-3">
              Order Your Baseline Test
            </button>
          </div>
        </div>
      </section>

      {/* Biomarkers & The Index */}
      <section id="biomarkers" className="py-24 md:py-32 px-6 md:px-12 bg-[#0A0A0A] border-y border-[#262626]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20 bl-fade-up">
            <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-6">5 Clinical Biomarkers. <br/><span className="italic font-light text-[#A3A3A3]">1 Actionable Score.</span></h2>
            <p className="text-lg text-[#A3A3A3] font-light">We distill complex cellular data into the Brain Omega Index—a single metric from 0-100 that tells you exactly where you stand.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* The Index Card */}
            <div className="lg:col-span-5 bg-[#141414] border border-[#262626] p-8 md:p-12 bl-fade-up">
              <div className="text-xs tracking-[0.2em] uppercase text-[#A3A3A3] mb-12">The Brain Omega Index</div>
              
              <div className="mb-16">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="font-serif text-7xl md:text-8xl font-light text-[#D4AF37]">82</span>
                  <span className="text-xl text-[#A3A3A3]">/ 100</span>
                </div>
                <div className="inline-block px-3 py-1 bg-[#D4AF37]/10 text-[#D4AF37] text-xs tracking-widest uppercase border border-[#D4AF37]/30">
                  Optimal Tier
                </div>
              </div>

              <div className="space-y-6">
                <div className="border-t border-[#262626] pt-4">
                  <div className="flex justify-between text-xs tracking-widest uppercase mb-3">
                    <span className="text-[#F5F5F0]">Needs Work</span>
                    <span className="text-[#A3A3A3]">0–44</span>
                  </div>
                </div>
                <div className="border-t border-[#262626] pt-4">
                  <div className="flex justify-between text-xs tracking-widest uppercase mb-3">
                    <span className="text-[#F5F5F0]">Fair</span>
                    <span className="text-[#A3A3A3]">45–79</span>
                  </div>
                </div>
                <div className="border-t border-[#D4AF37]/30 pt-4">
                  <div className="flex justify-between text-xs tracking-widest uppercase mb-3">
                    <span className="text-[#D4AF37]">Optimal</span>
                    <span className="text-[#D4AF37]">80–100</span>
                  </div>
                  <div className="w-full h-1 bg-[#1F1F1F]">
                    <div className="h-full bg-[#D4AF37] w-[10%]"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* The Analytes */}
            <div className="lg:col-span-7 bg-[#141414] border border-[#262626] p-8 md:p-12 bl-fade-up bl-delay-2">
              <div className="text-xs tracking-[0.2em] uppercase text-[#A3A3A3] mb-10">Measured Analytes</div>
              
              <div className="space-y-0">
                {[
                  { name: "DHA", desc: "The primary structural component of the human brain, critical for cognitive function." },
                  { name: "EPA", desc: "Essential for modulating cellular inflammation and supporting mood." },
                  { name: "Omega-3 Index", desc: "Total combined EPA and DHA in your red blood cell membranes." },
                  { name: "AA:EPA Ratio", desc: "The balance between pro-inflammatory and anti-inflammatory fatty acids." },
                  { name: "Omega-6:Omega-3", desc: "Overall dietary balance reflecting your inflammatory status." },
                ].map((marker, i) => (
                  <div key={i} className="flex flex-col sm:flex-row sm:items-start py-6 border-b border-[#262626] last:border-0 last:pb-0 gap-2 sm:gap-6 group">
                    <div className="sm:w-1/3 text-sm tracking-[0.1em] uppercase font-semibold text-[#F5F5F0] group-hover:text-[#D4AF37] transition-colors mt-1">
                      {marker.name}
                    </div>
                    <div className="sm:w-2/3 text-[#A3A3A3] font-light leading-relaxed">
                      {marker.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works / Social Proof */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <div className="bl-fade-up">
            <h2 className="text-[#D4AF37] text-sm tracking-[0.2em] uppercase font-bold mb-6 flex items-center gap-2">
              <span className="w-8 h-px bg-[#D4AF37]"></span> Methodology
            </h2>
            <h3 className="font-serif text-4xl md:text-5xl font-semibold mb-12 leading-tight">
              Clinical precision, <br/>from your home.
            </h3>
            
            <div className="space-y-10">
              {[
                { title: "Order Kit", desc: "Shipped in discreet, climate-stable packaging directly to your door.", icon: <Clock className="w-5 h-5" /> },
                { title: "Collect Sample", desc: "A simple, nearly painless finger-prick. Collect just a few drops of blood.", icon: <Activity className="w-5 h-5" /> },
                { title: "Receive Insights", desc: "Mail back via pre-paid envelope. Access your dashboard in 7-10 business days.", icon: <Brain className="w-5 h-5" /> },
              ].map((step, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full border border-[#262626] bg-[#141414] flex items-center justify-center text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-[#0A0A0A] transition-all">
                    {step.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg text-[#F5F5F0] mb-2">{step.title}</h4>
                    <p className="text-[#A3A3A3] font-light leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bl-fade-up bl-delay-2 relative">
            <div className="absolute inset-0 bg-[#D4AF37] blur-[100px] opacity-10 rounded-full"></div>
            <img 
              src="/__mockup/images/bot-adult-direct.png" 
              alt="Healthy adult" 
              className="relative z-10 w-full h-[600px] object-cover border border-[#262626]"
            />
            <div className="absolute -left-4 md:-left-12 bottom-12 bg-[#141414] border border-[#262626] p-6 max-w-sm z-20 shadow-2xl">
              <div className="flex gap-1 text-[#D4AF37] mb-4 text-xs">★★★★★</div>
              <p className="font-serif text-lg leading-relaxed text-[#F5F5F0] italic mb-4">
                "I thought my diet was dialed in, but my initial score was a 42. Having this precise data completely changed my approach to supplementation."
              </p>
              <div className="text-xs tracking-widest uppercase text-[#A3A3A3]">
                — Dr. Marcus T., 52
              </div>
            </div>
          </div>
          
        </div>
      </section>

      {/* Product CTA */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-[#141414] border-t border-[#262626]">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-12 md:gap-24 items-center">
          <div className="w-full md:w-1/2 bl-fade-up">
            <img 
              src="/__mockup/images/bot-premium-kit.png" 
              alt="Brain Omega Test Kit" 
              className="w-full max-w-md mx-auto aspect-square object-contain filter drop-shadow-2xl"
            />
          </div>
          <div className="w-full md:w-1/2 bl-fade-up bl-delay-2">
            <div className="text-xs tracking-[0.2em] uppercase text-[#D4AF37] mb-4">The Kit</div>
            <h2 className="font-serif text-4xl mb-6">Brain Omega Test</h2>
            <div className="text-3xl font-light text-[#A3A3A3] mb-8">$149.00</div>
            <p className="text-[#A3A3A3] font-light leading-relaxed mb-8">
              Includes collection materials, pre-paid return shipping, lab processing, and lifetime access to your digital results dashboard.
            </p>
            <ul className="space-y-3 mb-10 text-sm font-light text-[#F5F5F0]">
              <li className="flex items-center gap-3"><span className="text-[#D4AF37]">✦</span> CLIA-Certified Lab Analysis</li>
              <li className="flex items-center gap-3"><span className="text-[#D4AF37]">✦</span> 5 Critical Biomarkers</li>
              <li className="flex items-center gap-3"><span className="text-[#D4AF37]">✦</span> FSA/HSA Eligible</li>
            </ul>
            <button onClick={handleOrder} className="bl-btn w-full py-5 text-sm">
              Secure Your Kit
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0A0A0A] pt-20 pb-10 px-6 md:px-12 border-t border-[#262626]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2 text-lg font-serif font-semibold text-[#F5F5F0] mb-6">
              <Brain className="w-5 h-5 text-[#D4AF37]" />
              Brain Omega Test
            </div>
            <p className="text-[#A3A3A3] text-sm font-light max-w-sm leading-relaxed">
              Diagnostic clarity for the long term. Measure your cellular omega-3 levels with clinical precision.
            </p>
          </div>
          <div className="md:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8 text-sm">
            <div>
              <div className="text-[#F5F5F0] font-semibold mb-4 uppercase tracking-wider text-xs">Product</div>
              <ul className="space-y-3 text-[#A3A3A3] font-light">
                <li><a href="#" className="hover:text-[#D4AF37]">The Test</a></li>
                <li><a href="#" className="hover:text-[#D4AF37]">Methodology</a></li>
                <li><a href="#" className="hover:text-[#D4AF37]">Sample Report</a></li>
              </ul>
            </div>
            <div>
              <div className="text-[#F5F5F0] font-semibold mb-4 uppercase tracking-wider text-xs">Company</div>
              <ul className="space-y-3 text-[#A3A3A3] font-light">
                <li><a href="#" className="hover:text-[#D4AF37]">Science</a></li>
                <li><a href="#" className="hover:text-[#D4AF37]">About Us</a></li>
                <li><a href="#" className="hover:text-[#D4AF37]">Contact</a></li>
              </ul>
            </div>
            <div>
              <div className="text-[#F5F5F0] font-semibold mb-4 uppercase tracking-wider text-xs">Legal</div>
              <ul className="space-y-3 text-[#A3A3A3] font-light">
                <li><a href="#" className="hover:text-[#D4AF37]">Terms</a></li>
                <li><a href="#" className="hover:text-[#D4AF37]">Privacy</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-[#262626] pt-8">
          <p className="text-[10px] text-[#A3A3A3]/60 leading-relaxed max-w-4xl text-justify">
            *These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease. The Brain Omega Test provides personalized information regarding your Omega-3 levels to help you make lifestyle decisions. Always consult your physician before beginning any new diet or supplement regimen.
          </p>
          <div className="mt-8 text-xs text-[#A3A3A3] uppercase tracking-widest">
            © {new Date().getFullYear()} Brain Omega Test
          </div>
        </div>
      </footer>
    </div>
  );
}
