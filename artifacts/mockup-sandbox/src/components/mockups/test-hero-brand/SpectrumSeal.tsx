import './_group.css';
import { FlaskConical, Check, ShieldCheck } from 'lucide-react';
import botFavicon from './assets/brand-bot-favicon.svg';
import kitImg from './assets/kit-box-closed.png';

export function SpectrumSeal() {
  return (
    <div className="thb-root">
      <section className="pt-16 pb-24 overflow-hidden relative bg-[#F8FAFC]">
        {/* Subtle background elements */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-[var(--bot-cyan)]/5 to-transparent rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-[var(--bot-red)]/5 to-transparent rounded-full -translate-x-1/3 translate-y-1/3 pointer-events-none" />

        <div className="container px-4 md:px-8 mx-auto max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            {/* Left Column: The Certificate */}
            <div className="lg:col-span-7 order-2 lg:order-1 flex flex-col justify-center">
              
              {/* Brand Lockup Emblem */}
              <div className="mb-8 relative z-20 flex flex-col items-start">
                <div className="flex items-center gap-5">
                  <div className="w-20 h-20 bg-white rounded-full shadow-lg border-4 border-white flex items-center justify-center p-3 relative z-10">
                    <div className="absolute inset-[-4px] rounded-full border border-[var(--bot-border)]"></div>
                    <img src={botFavicon} alt="" className="w-full h-full object-contain drop-shadow-sm" />
                  </div>
                  <h1 className="flex flex-col leading-[0.95] text-[var(--bot-red)]">
                    <span className="font-brand text-[3.5rem] md:text-[4.5rem] tracking-tight">Brain</span>
                    <span className="font-brand-light text-[3.5rem] md:text-[4.5rem] tracking-tight flex items-start">
                      Omega Test
                      <sup className="text-2xl md:text-3xl mt-2 ml-1 opacity-80">&trade;</sup>
                    </span>
                  </h1>
                </div>
              </div>

              {/* Certificate Body */}
              <div className="relative bg-white rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#E2E8F0] p-8 md:p-10 z-10 overflow-hidden">
                {/* Spectrum Top Border */}
                <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[var(--bot-red)] via-[var(--bot-gold)] to-[var(--bot-cyan)]"></div>
                
                {/* Watermark */}
                <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 opacity-[0.03] pointer-events-none">
                  <ShieldCheck className="w-64 h-64" />
                </div>

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-8">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-[var(--bot-bg)] border border-[var(--bot-border)] text-[var(--bot-navy)] font-bold text-[11px] tracking-[0.2em] shadow-sm">
                      <FlaskConical className="w-4 h-4 text-[var(--bot-cyan)]" />
                      Clinical RBC Panel
                    </div>
                  </div>

                  <p className="text-2xl md:text-3xl font-display font-bold text-[var(--bot-navy)] mb-6 leading-tight">
                    Test, don't guess when it comes to your brain health.
                  </p>

                  <p className="text-lg text-[var(--bot-slate)] mb-10 leading-relaxed font-medium">
                    The Brain Omega Test is a simple, accurate at-home blood test. Collect your sample at home, send it into our lab, and results are posted to your personal dashboard within 7 days after the lab receives your sample. Results provide clear, actionable assessment of key biomarkers linked to brain health, metabolic health, inflammation tone, and cellular fluidity. Our patent-pending Brain Omega Index score gives you comprehensive insight into your overall Brain Omega Test results. Repeat testing tracks your progress over time, and adding family members to your dashboard extends that insight to the people who matter most &mdash; starting with their brain health.
                  </p>

                  <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-6 mb-10 relative">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-[var(--bot-cyan)] rounded-l-lg opacity-50"></div>
                    <ul className="space-y-4">
                      {["Pain-free at-home finger prick collection", "CLIA-certified independent lab analysis", "Personalized cognitive report & targeted protocol"].map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm font-bold text-[var(--bot-navy)]">
                          <div className="w-5 h-5 rounded-full bg-white border border-[#E2E8F0] shadow-sm flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="w-3 h-3 text-[var(--bot-cyan)]" strokeWidth={3} />
                          </div>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-6 items-center pt-6 border-t border-[var(--bot-border)]">
                    <button className="w-full sm:w-auto h-14 px-10 text-[15px] tracking-widest font-display font-bold bg-[var(--bot-red)] hover:bg-[#CC1A22] text-white rounded shadow-md transition-all hover:-translate-y-0.5">
                      Order Kit - $199
                    </button>
                    <div className="text-xs text-[var(--bot-slate)] font-bold tracking-widest flex flex-col items-center sm:items-start gap-1.5">
                      <span>Free Shipping Both Ways</span>
                      <span className="text-[10px] text-[var(--bot-navy)] opacity-70">HSA/FSA Eligible</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Product Image */}
            <div className="lg:col-span-5 order-1 lg:order-2 relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md">
                {/* Decorative background for product */}
                <div className="absolute inset-0 bg-white rounded-2xl shadow-xl border border-[var(--bot-border)] rotate-3 scale-105 transition-transform duration-500 hover:rotate-6"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--bot-bg)] to-white rounded-2xl shadow-lg border border-[var(--bot-border)] -rotate-3 scale-105 transition-transform duration-500 hover:-rotate-1"></div>
                
                <div className="relative aspect-[4/5] rounded-2xl bg-white border border-[#E2E8F0] p-8 flex items-center justify-center shadow-md overflow-hidden z-10 group">
                  {/* Subtle spectrum background blur behind the kit */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[var(--bot-cyan)]/10 blur-[60px] rounded-full"></div>
                  
                  <img
                    src={kitImg}
                    alt="Brain Omega Test Kit"
                    className="w-full h-auto object-contain drop-shadow-2xl relative z-10 group-hover:scale-105 group-hover:-translate-y-2 transition-all duration-700 ease-out"
                  />
                  
                  {/* Small clinical stamp on image */}
                  <div className="absolute bottom-6 right-6 w-16 h-16 bg-white rounded-full shadow-lg border border-[var(--bot-border)] flex items-center justify-center z-20">
                    <img src={botFavicon} alt="" className="w-8 h-8 opacity-80" />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
