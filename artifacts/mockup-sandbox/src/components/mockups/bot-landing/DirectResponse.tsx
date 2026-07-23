import React, { useEffect, useRef, useState } from "react";
import "./DirectResponse.css";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CheckCircle2, ArrowRight, ShieldCheck, Zap, Brain, Activity, Clock } from "lucide-react";

function useIntersectionObserver() {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIntersecting(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return { ref, isIntersecting };
}

export function DirectResponse() {
  const ctaClick = () => alert("Redirect to checkout!");

  return (
    <div className="bot-dr-page bg-white min-h-screen text-slate-900 overflow-x-hidden selection:bg-[#FF3366] selection:text-white">
      
      {/* Announcement Bar */}
      <div className="bg-[#0F172A] text-white text-center py-2.5 px-4 text-sm font-semibold tracking-wide flex items-center justify-center gap-2">
        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
        KITS IN STOCK AND READY TO SHIP. HSA/FSA ELIGIBLE.
      </div>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Brain className="w-6 h-6 text-[#FF3366]" />
            <span className="font-display font-bold text-xl tracking-tight">Brain Omega Test</span>
          </div>
          <Button 
            onClick={ctaClick}
            className="bg-[#FF3366] hover:bg-[#E62E5C] text-white font-bold rounded-full px-6 shadow-[0_4px_14px_rgba(255,51,102,0.3)] transition-transform hover:scale-105"
          >
            ORDER NOW
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 px-4 overflow-hidden">
        <div className="absolute top-0 right-0 -mr-40 -mt-40 w-[600px] h-[600px] bg-[#FF3366] opacity-5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-[600px] h-[600px] bg-[#06B6D4] opacity-5 rounded-full blur-3xl"></div>
        
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="reveal">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 text-slate-800 text-sm font-bold mb-6 border border-slate-200">
              <span className="flex text-yellow-500 text-lg">★★★★★</span>
              <span>Trusted by 10,000+ health optimizers</span>
            </div>
            
            <h1 className="font-display text-5xl md:text-7xl leading-[1.05] font-bold text-[#0F172A] mb-6">
              YOUR BRAIN NEEDS <span className="text-gradient">OMEGA-3</span>. ARE YOU GETTING ENOUGH?
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 mb-8 font-medium leading-relaxed">
              Don't guess with your cognitive health. The Brain Omega Test is a clinical-grade at-home blood test that measures the exact levels of DHA and EPA in your red blood cell membranes.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button 
                onClick={ctaClick}
                className="bg-[#FF3366] hover:bg-[#E62E5C] text-white font-display text-lg py-7 px-8 rounded-full shadow-[0_8px_24px_rgba(255,51,102,0.4)] transition-all hover:-translate-y-1 w-full sm:w-auto"
              >
                GET YOUR TEST KIT <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <div className="flex items-center justify-center gap-2 text-sm font-bold text-slate-500">
                <ShieldCheck className="w-5 h-5 text-green-500" />
                CLIA-Certified Lab
              </div>
            </div>
          </div>
          
          <div className="relative reveal reveal-delay-2 flex justify-center">
            <div className="absolute inset-0 bg-gradient-to-tr from-slate-100 to-white rounded-3xl transform rotate-3 scale-105 border border-slate-200"></div>
            <img 
              src="/__mockup/images/bot-kit-direct.png" 
              alt="Brain Omega Test Kit" 
              className="relative z-10 w-full max-w-md rounded-2xl shadow-2xl animate-float border border-slate-100"
            />
            
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl border border-slate-100 z-20 flex items-center gap-3">
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-bold text-xl">
                98
              </div>
              <div>
                <div className="text-xs font-bold text-slate-400 uppercase">Your Result</div>
                <div className="font-bold text-[#0F172A]">Optimal Range</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Science Urgency */}
      <section className="py-20 bg-[#0F172A] text-white px-4 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <Zap className="w-12 h-12 text-[#FF3366] mx-auto mb-6" />
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-8">
            THE SCIENCE IS CLEAR. DHA LEVELS MATTER.
          </h2>
          
          <blockquote className="text-xl md:text-2xl font-light italic leading-relaxed text-slate-300 border-l-4 border-[#FF3366] pl-6 md:pl-8 text-left max-w-3xl mx-auto bg-slate-800/30 p-8 rounded-r-2xl">
            "Risk for incident AD in the highest RBC DHA quintile (Q5) was 49% lower compared with the lowest quintile (Q1)."
            <footer className="mt-4 text-sm font-bold text-slate-400 uppercase tracking-widest not-italic">
              — Sala-Vila et al., Nutrients 2022
            </footer>
          </blockquote>
          
          <div className="mt-12 bg-slate-800/50 rounded-2xl p-6 md:p-8 border border-slate-700 max-w-2xl mx-auto flex flex-col sm:flex-row items-center gap-6 text-left">
            <div className="flex-1">
              <h3 className="font-bold text-xl mb-2 text-white">Stop taking supplements blindly.</h3>
              <p className="text-slate-400">If you don't measure your baseline, you have no idea if your Omega-3 protocol is actually reaching your cells.</p>
            </div>
            <Button onClick={ctaClick} className="bg-white text-[#0F172A] hover:bg-slate-200 font-bold whitespace-nowrap rounded-full">
              FIND OUT NOW
            </Button>
          </div>
        </div>
      </section>

      {/* What We Measure */}
      <section className="py-24 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">
              5 CLINICAL BIOMARKERS IN 1 TEST
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              A standard blood panel ignores these critical fatty acids. We give you the complete picture of your cellular health.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "DHA", desc: "The primary structural component of the human brain. Critical for cognitive function." },
              { name: "EPA", desc: "Essential for modulating cellular inflammation and supporting mood." },
              { name: "Omega-3 Index", desc: "Total combined EPA and DHA in your red blood cell membranes." },
              { name: "AA:EPA Ratio", desc: "The balance between pro-inflammatory and anti-inflammatory fatty acids." },
              { name: "Omega-6:Omega-3", desc: "Overall dietary balance reflecting your inflammatory status." },
            ].map((marker, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-[#FF3366] font-bold mb-4">
                  0{i + 1}
                </div>
                <h3 className="font-bold text-xl text-[#0F172A] mb-2">{marker.name}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{marker.desc}</p>
              </div>
            ))}
            
            {/* The Index Card */}
            <div className="bg-[#FF3366] rounded-2xl p-6 shadow-lg text-white flex flex-col justify-center">
              <h3 className="font-display font-bold text-2xl mb-2 leading-tight">THE BRAIN OMEGA INDEX™</h3>
              <p className="text-white/90 text-sm mb-4">We synthesize your results into a single, actionable score from 0-100.</p>
              <div className="space-y-2 mt-auto">
                <div className="flex justify-between items-center text-sm font-bold bg-black/20 px-3 py-1.5 rounded">
                  <span>OPTIMAL</span><span>80 - 100</span>
                </div>
                <div className="flex justify-between items-center text-sm font-bold bg-black/10 px-3 py-1.5 rounded">
                  <span>FAIR</span><span>45 - 79</span>
                </div>
                <div className="flex justify-between items-center text-sm font-bold bg-black/5 px-3 py-1.5 rounded">
                  <span>NEEDS WORK</span><span>0 - 44</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works / Social Proof Split */}
      <section className="py-24 px-4 bg-white border-y border-slate-100">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <h2 className="font-display text-4xl font-bold text-[#0F172A] mb-8">
              3 STEPS TO CLARITY
            </h2>
            <div className="space-y-8">
              {[
                { title: "Order Your Kit", desc: "Shipped fast to your door in discreet packaging.", icon: <Clock className="w-6 h-6 text-[#FF3366]" /> },
                { title: "Quick Finger-Prick", desc: "Just a few drops of blood. Painless and takes 5 minutes.", icon: <Activity className="w-6 h-6 text-[#FF3366]" /> },
                { title: "Get Your Insights", desc: "Mail it back (postage included). See your digital dashboard in 2 weeks.", icon: <Brain className="w-6 h-6 text-[#FF3366]" /> },
              ].map((step, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-pink-50 flex items-center justify-center border border-pink-100">
                    {step.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-[#0F172A] mb-1">{step.title}</h3>
                    <p className="text-slate-600">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="/__mockup/images/bot-adult-direct.png" 
              alt="Healthy adult running" 
              className="rounded-3xl shadow-xl w-full h-[500px] object-cover"
            />
            <div className="absolute -left-8 top-12 bg-white p-4 rounded-xl shadow-lg border border-slate-100 max-w-xs animate-float" style={{ animationDelay: '1s' }}>
              <div className="flex gap-1 text-yellow-500 mb-2">★★★★★</div>
              <p className="text-sm font-medium text-slate-800 italic">"I thought I was healthy, but my score was only 42. Changing my diet and supplementing based on this test gave me a clear path forward."</p>
              <div className="mt-2 text-xs font-bold text-slate-500 uppercase">— Mark T., 52</div>
            </div>
          </div>
          
        </div>
      </section>

      {/* FAQs & Objection Handling */}
      <section className="py-24 px-4 bg-slate-50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl font-bold text-[#0F172A] mb-4">
              NO MORE GUESSWORK
            </h2>
          </div>
          
          <Accordion type="single" collapsible className="w-full bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <AccordionItem value="item-1" className="border-b-slate-200 px-6">
              <AccordionTrigger className="font-bold text-lg hover:no-underline hover:text-[#FF3366]">Does it hurt?</AccordionTrigger>
              <AccordionContent className="text-slate-600 text-base leading-relaxed">
                It's a simple, nearly painless finger-prick. The lancet is spring-loaded and designed for maximum comfort. Most users say they barely feel it.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="border-b-slate-200 px-6">
              <AccordionTrigger className="font-bold text-lg hover:no-underline hover:text-[#FF3366]">How long do results take?</AccordionTrigger>
              <AccordionContent className="text-slate-600 text-base leading-relaxed">
                Once our CLIA-certified lab receives your sample, results are securely uploaded to your digital dashboard within 7-10 business days.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="border-b-slate-200 px-6">
              <AccordionTrigger className="font-bold text-lg hover:no-underline hover:text-[#FF3366]">Is this covered by insurance?</AccordionTrigger>
              <AccordionContent className="text-slate-600 text-base leading-relaxed">
                While we do not directly bill insurance, the Brain Omega Test is HSA/FSA eligible. You can use your card at checkout or submit your receipt for reimbursement.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4" className="border-none px-6">
              <AccordionTrigger className="font-bold text-lg hover:no-underline hover:text-[#FF3366]">Why not just take a supplement?</AccordionTrigger>
              <AccordionContent className="text-slate-600 text-base leading-relaxed">
                Absorption rates vary wildly between individuals. Taking a supplement without testing is like driving blind. You need to know if your cells are actually absorbing the EPA and DHA.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-4 bg-[#FF3366] text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-5xl md:text-6xl font-bold mb-6">
            YOUR BRAIN HEALTH CAN'T WAIT.
          </h2>
          <p className="text-xl md:text-2xl text-white/90 font-medium mb-10 max-w-2xl mx-auto">
            Take control of your cognitive future today with precise, actionable data.
          </p>
          <Button 
            onClick={ctaClick}
            className="bg-white text-[#FF3366] hover:bg-slate-100 font-display text-2xl py-8 px-12 rounded-full shadow-2xl transition-all hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.2)]"
          >
            ORDER YOUR KIT FOR $149
          </Button>
          <p className="mt-6 text-sm font-bold text-white/70 uppercase tracking-widest flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> Free Shipping <CheckCircle2 className="w-4 h-4 ml-4" /> Secure Checkout
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0F172A] text-slate-400 py-12 px-4 border-t border-slate-800 text-sm text-center">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 text-white font-display font-bold text-xl">
            <Brain className="w-5 h-5 text-[#FF3366]" /> Brain Omega Test
          </div>
          <div className="flex gap-6 font-medium">
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-8 text-xs text-slate-500 max-w-3xl leading-relaxed text-left md:text-center">
          *These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease. The Brain Omega Test provides personalized information regarding your Omega-3 levels to help you make lifestyle decisions. Always consult your physician before beginning any new diet or supplement regimen.
        </div>
      </footer>

    </div>
  );
}
