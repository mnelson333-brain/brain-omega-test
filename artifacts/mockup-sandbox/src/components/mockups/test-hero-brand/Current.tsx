import './_group.css';
import { FlaskConical, Check } from 'lucide-react';
import botFavicon from './assets/brand-bot-favicon.svg';
import kitImg from './assets/kit-box-closed.png';

export function Current() {
  return (
    <div className="thb-root">
      <section className="pt-16 pb-24 overflow-hidden border-b border-[#E2E8F0] relative bg-white">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#E61E26] opacity-5 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />

        <div className="container px-4 md:px-8 mx-auto max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-[var(--dash-bg)] border border-[#E2E8F0] text-[var(--dash-muted)] font-bold text-[10px] tracking-[0.2em] uppercase mb-8 w-fit shadow-sm">
                <FlaskConical className="w-3 h-3 text-[#E61E26]" />
                Clinical RBC Panel
              </div>

              <h1 className="flex items-start gap-4 font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] mb-6">
                <img src={botFavicon} alt="" className="w-12 h-12 lg:w-16 lg:h-16 flex-shrink-0 mt-1" />
                <span>
                  <span className="text-[#E61E26]">Brain</span>{' '}
                  <span className="text-[var(--bot-navy)]">Omega Test</span>
                  <sup className="text-lg lg:text-xl text-[var(--bot-navy)] align-super">&reg;</sup>
                </span>
              </h1>

              <p className="text-xl font-display font-bold text-[var(--bot-navy)] mb-4 leading-snug">
                Test, don't guess when it comes to your brain health.
              </p>

              <p className="text-lg text-[var(--dash-muted)] mb-10 leading-relaxed font-medium">
                The Brain Omega Test is a simple, accurate at-home blood test. Collect your sample at home, send it into our lab, and results are posted to your personal dashboard within 7 days after the lab receives your sample. Results provide clear, actionable assessment of key biomarkers linked to brain health, metabolic health, inflammation tone, and cellular fluidity. Our patent-pending Brain Omega Index score gives you comprehensive insight into your overall Brain Omega Test results. Repeat testing tracks your progress over time, and adding family members to your dashboard extends that insight to the people who matter most — starting with their brain health.
              </p>

              <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-sm mb-10">
                <ul className="space-y-4">
                  {["Pain-free at-home finger prick collection", "CLIA-certified independent lab analysis", "Personalized cognitive report & targeted protocol"].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm font-medium text-[var(--bot-navy)]">
                      <div className="w-5 h-5 rounded-full bg-[#FEF2F2] border border-[#FCA5A5] flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-[#E61E26]" />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 items-center">
                <button className="w-full sm:w-auto h-14 px-10 text-sm uppercase tracking-widest font-display font-bold bg-[#E61E26] hover:bg-[#CC1A22] text-white rounded-lg shadow-md transition-all hover:-translate-y-0.5">
                  Order Kit - $199
                </button>
                <div className="text-xs text-[var(--dash-muted)] font-bold uppercase tracking-widest flex flex-col items-center sm:items-start gap-1">
                  <span>Free Shipping Both Ways</span>
                  <span className="text-[10px]">HSA/FSA Eligible</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 relative">
              <div className="aspect-[4/3] rounded-2xl bg-white border border-[#E2E8F0] p-10 flex items-center justify-center shadow-lg relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#F0F4F8] to-white" />
                <img
                  src={kitImg}
                  alt="Brain Omega Test Kit"
                  className="w-full max-w-lg mx-auto drop-shadow-2xl relative z-10 mix-blend-multiply group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
