import './_group.css';
import { FlaskConical, Check } from 'lucide-react';
import botFavicon from './assets/brand-bot-favicon.svg';
import kitImg from './assets/kit-box-closed.png';

export function LayeredPanels() {
  return (
    <div className="thb-root bg-[var(--bot-bg)] min-h-screen relative overflow-hidden font-sans">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#E61E26] opacity-[0.03] blur-[100px] rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#00AEEF] opacity-[0.03] blur-[100px] rounded-full -translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <section className="pt-20 pb-24 relative z-10">
        <div className="container px-4 md:px-8 mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            <div className="lg:col-span-7 relative pt-4">
              
              {/* Elevated Brand Lockup Layer */}
              <div className="relative z-20 bg-white p-8 md:p-10 rounded-2xl shadow-[0_20px_40px_-15px_rgba(29,41,57,0.1),0_0_0_1px_rgba(226,232,240,0.8)] mb-[-2rem] ml-0 lg:ml-[-1rem]">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-[var(--bot-bg)] border border-[#E2E8F0] text-[var(--dash-muted)] font-bold text-[10px] tracking-[0.2em] mb-6 shadow-sm">
                  <FlaskConical className="w-3.5 h-3.5 text-[#E61E26]" />
                  Clinical RBC Panel
                </div>

                <div className="flex items-start gap-5">
                  <img src={botFavicon} alt="" className="w-14 h-14 md:w-20 md:h-20 flex-shrink-0 mt-3 drop-shadow-md" />
                  <h1 className="text-6xl md:text-[5rem] lg:text-[6.5rem] leading-[0.9] tracking-tight text-[#E61E26]">
                    <span className="font-brand block mb-1">Brain</span>
                    <span className="font-brand-light block">
                      Omega<br/>Test<sup className="text-3xl md:text-5xl align-super ml-2">&trade;</sup>
                    </span>
                  </h1>
                </div>
              </div>

              {/* Recessed Copy Layer */}
              <div className="relative z-10 bg-[#FAFAFA] border-2 border-[#E2E8F0] rounded-2xl p-8 md:p-10 pt-16 md:pt-16 shadow-inner ml-4 lg:ml-8">
                <p className="text-xl md:text-2xl font-display font-bold text-[var(--bot-navy)] mb-6 leading-tight border-l-4 border-[#E61E26] pl-4">
                  Test, don&apos;t guess when it comes to your brain health.
                </p>

                <p className="text-base md:text-lg text-[var(--dash-muted)] mb-8 leading-relaxed font-medium">
                  The Brain Omega Test is a simple, accurate at-home blood test. Collect your sample at home, send it into our lab, and results are posted to your personal dashboard within 7 days after the lab receives your sample. Results provide clear, actionable assessment of key biomarkers linked to brain health, metabolic health, inflammation tone, and cellular fluidity. Our patent-pending Brain Omega Index score gives you comprehensive insight into your overall Brain Omega Test results. Repeat testing tracks your progress over time, and adding family members to your dashboard extends that insight to the people who matter most &mdash; starting with their brain health.
                </p>

                <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-sm mb-8">
                  <ul className="space-y-4">
                    {["Pain-free at-home finger prick collection", "CLIA-certified independent lab analysis", "Personalized cognitive report & targeted protocol"].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm font-bold text-[var(--bot-navy)]">
                        <div className="w-6 h-6 rounded-full bg-[#FEF2F2] border border-[#FCA5A5] flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm">
                          <Check className="w-3.5 h-3.5 text-[#E61E26]" />
                        </div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row gap-6 items-center">
                  <button className="w-full sm:w-auto h-14 px-10 text-sm tracking-[0.15em] font-display font-bold bg-[#E61E26] hover:bg-[#CC1A22] text-white rounded-xl shadow-[0_10px_20px_-10px_rgba(230,30,38,0.5)] transition-all hover:-translate-y-0.5">
                    Order Kit - $199
                  </button>
                  <div className="text-xs text-[var(--dash-muted)] font-bold tracking-widest flex flex-col items-center sm:items-start gap-1">
                    <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-[#00AEEF]"></span>Free Shipping Both Ways</span>
                    <span className="text-[10px] text-[var(--bot-navy)] bg-[#E2E8F0] px-2 py-0.5 rounded-sm">HSA/FSA Eligible</span>
                  </div>
                </div>
              </div>

            </div>

            <div className="lg:col-span-5 relative mt-12 lg:mt-0">
              <div className="sticky top-24">
                <div className="relative rounded-[2rem] p-8 md:p-12 flex items-center justify-center before:absolute before:inset-0 before:bg-gradient-to-br before:from-white before:to-[#F0F4F8] before:rounded-[2rem] before:border-2 before:border-white before:shadow-[0_30px_60px_-20px_rgba(29,41,57,0.15)] before:transform before:rotate-2">
                  <img
                    src={kitImg}
                    alt="Brain Omega Test Kit"
                    className="w-full max-w-md mx-auto drop-shadow-[0_20px_40px_rgba(29,41,57,0.2)] relative z-10 transition-transform duration-1000 hover:scale-105 hover:rotate-[-2deg]"
                  />
                  
                  {/* Small decorative elements */}
                  <div className="absolute top-10 right-10 w-24 h-24 bg-[#FDBA16] opacity-10 rounded-full blur-2xl"></div>
                  <div className="absolute bottom-10 left-10 w-32 h-32 bg-[#E61E26] opacity-10 rounded-full blur-2xl"></div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
