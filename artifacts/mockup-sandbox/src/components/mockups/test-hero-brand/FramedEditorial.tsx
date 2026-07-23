import './_group.css';
import { FlaskConical, Check } from 'lucide-react';
import botFavicon from './assets/brand-bot-favicon.svg';
import kitImg from './assets/kit-box-closed.png';

export function FramedEditorial() {
  return (
    <div className="thb-root bg-[#E2E8F0] min-h-screen py-12 px-4 md:px-8 font-sans flex items-center justify-center">
      <div className="w-full max-w-[1400px] bg-white border-2 border-[var(--bot-navy)] shadow-2xl relative overflow-hidden">
        {/* Top Bar / Header */}
        <div className="border-b-2 border-[var(--bot-navy)] px-6 py-3 flex items-center justify-between bg-white">
          <div className="inline-flex items-center gap-2 font-display text-sm font-black tracking-[0.15em] text-[var(--bot-red)]">
            <FlaskConical className="w-5 h-5" strokeWidth={2.5} />
            Clinical RBC Panel
          </div>
        </div>

        {/* Masthead */}
        <div className="px-6 md:px-12 pt-12 pb-10 bg-white">
          <h1 className="text-[9vw] xl:text-[7rem] leading-[0.9] tracking-tight flex flex-col xl:flex-row xl:items-center">
            <img src={botFavicon} alt="" className="w-20 h-20 xl:w-28 xl:h-28 object-contain shrink-0 mb-4 xl:mb-0 xl:mr-6" />
            <span className="flex flex-wrap items-baseline text-[var(--bot-red)]">
              <span className="font-brand mr-4 xl:mr-6">Brain</span>
              <span className="font-brand-light">Omega Test</span>
              <sup className="text-3xl xl:text-5xl align-top ml-1 font-brand-light">&trade;</sup>
            </span>
          </h1>
        </div>

        <div className="border-t-2 border-[var(--bot-navy)] flex flex-col lg:flex-row">

          {/* Left Column: Abstract & Checklist */}
          <div className="w-full lg:w-[60%] bg-[var(--bot-bg)] border-b-2 lg:border-b-0 lg:border-r-2 border-[var(--bot-navy)] p-8 lg:p-12 xl:p-16 flex flex-col justify-center">

            <h2 className="text-3xl md:text-5xl font-display font-bold leading-[1.1] mb-10 text-[var(--bot-navy)] max-w-2xl">
              Test, don't guess when it comes to your brain health.
            </h2>

            {/* Explicit Requirement 1: Framed Copy */}
            <div className="relative mb-12">
              {/* Decorative Frame */}
              <div className="absolute inset-0 translate-x-3 translate-y-3 bg-[var(--bot-navy)]" />
              <div className="border-2 border-[var(--bot-navy)] bg-white p-6 md:p-10 relative z-10">
                <p className="text-lg md:text-xl leading-relaxed font-medium text-[var(--bot-navy)]">
                  The Brain Omega Test is a simple, accurate at-home blood test. Collect your sample at home, send it into our lab, and results are posted to your personal dashboard within 7 days after the lab receives your sample. Results provide clear, actionable assessment of key biomarkers linked to brain health, metabolic health, inflammation tone, and cellular fluidity. Our patent-pending Brain Omega Index score gives you comprehensive insight into your overall Brain Omega Test results. Repeat testing tracks your progress over time, and adding family members to your dashboard extends that insight to the people who matter most — starting with their brain health.
                </p>
              </div>
            </div>

            <ul className="space-y-4 pt-8 border-t-2 border-[var(--bot-navy)] border-dashed max-w-2xl">
              {["Pain-free at-home finger prick collection", "CLIA-certified independent lab analysis", "Personalized cognitive report & targeted protocol"].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-base md:text-lg font-bold font-display tracking-wide text-[var(--bot-navy)]">
                  <div className="w-8 h-8 rounded-full border-2 border-[var(--bot-navy)] flex items-center justify-center shrink-0 bg-white">
                    <Check className="w-5 h-5 text-[var(--bot-red)]" strokeWidth={3} />
                  </div>
                  <span className="leading-tight">{item}</span>
                </li>
              ))}
            </ul>

          </div>

          {/* Right Column: Figure & CTA */}
          <div className="w-full lg:w-[40%] bg-white flex flex-col">
            <div className="flex-grow p-8 lg:p-12 flex items-center justify-center border-b-2 border-[var(--bot-navy)] relative bg-[radial-gradient(#94A3B8_1px,transparent_1px)] [background-size:24px_24px]">
              <div className="absolute inset-0 bg-gradient-to-b from-white/50 to-transparent" />
              <img
                src={kitImg}
                alt="Brain Omega Test Kit"
                className="w-full max-w-[400px] drop-shadow-[0_20px_30px_rgba(0,0,0,0.15)] relative z-10 hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>

            <div className="p-8 xl:p-12 bg-white flex flex-col gap-6 items-center text-center">
              <button className="w-full max-w-md py-6 px-8 font-display font-bold text-2xl tracking-[0.1em] bg-[var(--bot-red)] text-white border-2 border-[var(--bot-navy)] hover:bg-[var(--bot-navy)] hover:text-white transition-all duration-300 shadow-[6px_6px_0_0_var(--bot-navy)] hover:shadow-[2px_2px_0_0_var(--bot-navy)] hover:translate-x-[4px] hover:translate-y-[4px]">
                Order Kit - $199
              </button>
              <div className="flex flex-col gap-1 font-display font-black tracking-widest text-[var(--dash-muted)] mt-2">
                <span className="text-sm">Free Shipping Both Ways</span>
                <span className="text-xs text-[var(--bot-red)]">HSA/FSA Eligible</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
