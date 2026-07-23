import './_group.css';
import { FlaskConical, Check } from 'lucide-react';
import botFavicon from './assets/brand-bot-favicon.svg';
import kitImg from './assets/kit-box-closed.png';

export function BoldBrandBlock() {
  return (
    <div className="thb-root">
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-28 overflow-hidden bg-[var(--bot-bg)]">
        {/* Background Decorative */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-[var(--bot-cyan)] opacity-20 blur-[120px] rounded-full mix-blend-multiply" />
          <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-[#E61E26] opacity-10 blur-[100px] rounded-full mix-blend-multiply" />
          {/* Subtle grid pattern */}
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(var(--bot-navy) 2px, transparent 2px)', backgroundSize: '32px 32px' }} />
        </div>

        <div className="container px-4 sm:px-6 md:px-8 mx-auto max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column: Brand Lockup & CTA */}
            <div className="lg:col-span-7 flex flex-col">
              
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border-2 border-[var(--bot-navy)] text-[var(--bot-navy)] font-bold text-xs sm:text-sm tracking-[0.2em] mb-8 lg:mb-12 w-fit shadow-[4px_4px_0_0_var(--bot-cyan)] transition-transform hover:-translate-y-0.5">
                <FlaskConical className="w-4 h-4 text-[#E61E26]" />
                Clinical RBC Panel
              </div>

              <h1 className="flex flex-col mb-8 select-none">
                <div className="flex items-center gap-3 sm:gap-4 mb-2">
                  <img src={botFavicon} alt="" className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 flex-shrink-0" />
                  <span className="font-brand text-[4rem] sm:text-[5.5rem] lg:text-[7rem] text-[#E61E26] leading-[0.9] tracking-[-0.02em] drop-shadow-sm">Brain</span>
                </div>
                <span className="font-brand-light text-[4rem] sm:text-[5.5rem] lg:text-[7rem] text-[#E61E26] leading-[0.9] tracking-[-0.02em] drop-shadow-sm">
                  Omega Test<sup className="text-3xl sm:text-4xl lg:text-5xl align-super">&trade;</sup>
                </span>
              </h1>

              <p className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-[var(--bot-navy)] mb-10 lg:mb-16 leading-tight max-w-2xl">
                Test, don't guess when it comes to your brain health.
              </p>

              {/* Desktop CTA (hidden on mobile, shown on sm+) */}
              <div className="hidden sm:flex flex-col xl:flex-row gap-6 items-start xl:items-center mt-auto">
                <button className="h-16 px-10 text-lg tracking-widest font-display font-bold bg-[#E61E26] text-white rounded-xl border-4 border-transparent hover:bg-white hover:text-[#E61E26] hover:border-[#E61E26] shadow-[6px_6px_0_0_var(--bot-navy)] hover:shadow-[2px_2px_0_0_var(--bot-navy)] hover:translate-y-1 hover:translate-x-1 transition-all duration-200">
                  Order Kit - $199
                </button>
                <div className="text-xs sm:text-sm text-[var(--bot-navy)] font-bold tracking-widest flex flex-col gap-2">
                  <span className="flex items-center gap-2">
                    <div className="bg-[var(--bot-cyan)] rounded-full p-0.5"><Check className="w-3 h-3 text-white" strokeWidth={3}/></div>
                    Free Shipping Both Ways
                  </span>
                  <span className="flex items-center gap-2">
                    <div className="bg-[var(--bot-cyan)] rounded-full p-0.5"><Check className="w-3 h-3 text-white" strokeWidth={3}/></div>
                    HSA/FSA Eligible
                  </span>
                </div>
              </div>

            </div>

            {/* Right Column: Visuals & Copy Panel */}
            <div className="lg:col-span-5 flex flex-col gap-8 lg:gap-10">
              
              {/* Product Kit Image */}
              <div className="relative aspect-[4/3] w-full rounded-[2rem] border-4 border-[var(--bot-navy)] bg-white overflow-hidden shadow-[8px_8px_0_0_var(--bot-navy)] group">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--bot-bg)_0%,white_100%)] opacity-50" />
                <img 
                  src={kitImg} 
                  className="absolute inset-0 w-full h-full object-contain p-6 sm:p-10 mix-blend-multiply group-hover:scale-105 transition-transform duration-700" 
                  alt="Brain Omega Test Kit" 
                />
              </div>

              {/* Broken-away Copy Panel */}
              <div className="bg-white border-4 border-[var(--bot-navy)] rounded-[2rem] p-6 sm:p-8 shadow-[8px_8px_0_0_var(--bot-gold)] relative">
                {/* Decorative pin */}
                <div className="absolute -top-3 -right-3 w-6 h-6 bg-[#E61E26] border-2 border-[var(--bot-navy)] rounded-full" />
                
                <p className="text-base sm:text-lg text-[var(--bot-navy)] mb-8 leading-relaxed font-medium">
                  The Brain Omega Test is a simple, accurate at-home blood test. Collect your sample at home, send it into our lab, and results are posted to your personal dashboard within 7 days after the lab receives your sample. Results provide clear, actionable assessment of key biomarkers linked to brain health, metabolic health, inflammation tone, and cellular fluidity. Our patent-pending Brain Omega Index score gives you comprehensive insight into your overall Brain Omega Test results. Repeat testing tracks your progress over time, and adding family members to your dashboard extends that insight to the people who matter most &mdash; starting with their brain health.
                </p>

                <div className="h-px w-full bg-[var(--bot-border)] mb-8" />

                <ul className="space-y-4">
                  {[
                    "Pain-free at-home finger prick collection", 
                    "CLIA-certified independent lab analysis", 
                    "Personalized cognitive report & targeted protocol"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-4 text-sm sm:text-base font-bold text-[var(--bot-navy)]">
                      <div className="w-6 h-6 rounded-full bg-[#E61E26] border-2 border-[#E61E26] text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" strokeWidth={4} />
                      </div>
                      <span className="pt-0.5">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Mobile CTA (shown on below sm, hidden on sm+) */}
              <div className="flex sm:hidden flex-col gap-6 items-center mt-4">
                <button className="w-full h-16 px-10 text-lg tracking-widest font-display font-bold bg-[#E61E26] text-white rounded-xl border-4 border-transparent shadow-[6px_6px_0_0_var(--bot-navy)] active:shadow-[2px_2px_0_0_var(--bot-navy)] active:translate-y-1 active:translate-x-1 transition-all duration-200">
                  Order Kit - $199
                </button>
                <div className="text-xs text-[var(--bot-navy)] font-bold tracking-widest flex flex-col gap-2 w-full">
                  <span className="flex items-center gap-2 justify-center">
                    <div className="bg-[var(--bot-cyan)] rounded-full p-0.5"><Check className="w-3 h-3 text-white" strokeWidth={3}/></div>
                    Free Shipping Both Ways
                  </span>
                  <span className="flex items-center gap-2 justify-center">
                    <div className="bg-[var(--bot-cyan)] rounded-full p-0.5"><Check className="w-3 h-3 text-white" strokeWidth={3}/></div>
                    HSA/FSA Eligible
                  </span>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
