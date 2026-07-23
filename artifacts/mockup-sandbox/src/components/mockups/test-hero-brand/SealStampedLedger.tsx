import './_group.css';
import { Check, Info } from 'lucide-react';
import botFavicon from './assets/brand-bot-favicon.svg';
import kitImg from './assets/kit-box-closed.png';

// Guilloche pattern for certificate feel
const GuillochePattern = () => (
  <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.03]" viewBox="0 0 100 100" preserveAspectRatio="none">
    <defs>
      <pattern id="guilloche" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="scale(2.5)">
        <path d="M0,20 Q10,5 20,20 T40,20 Q30,35 20,20 T0,20" fill="none" stroke="currentColor" strokeWidth="0.5" />
        <path d="M20,0 Q35,10 20,20 T20,40 Q5,30 20,20 T20,0" fill="none" stroke="currentColor" strokeWidth="0.5" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#guilloche)" />
  </svg>
);

const PerforatedEdge = ({ position }: { position: 'left' | 'right' }) => (
  <div className={`absolute top-0 bottom-0 w-4 ${position === 'left' ? '-left-2' : '-right-2'} flex flex-col justify-between overflow-hidden z-20`}>
    {Array.from({ length: 30 }).map((_, i) => (
      <div key={i} className="w-4 h-4 rounded-full bg-[#F8FAFC] shadow-[inset_1px_0_2px_rgba(0,0,0,0.1)]"></div>
    ))}
  </div>
);

export function SealStampedLedger() {
  return (
    <div className="thb-root">
      <section className="min-h-[100dvh] pt-16 pb-24 overflow-hidden relative bg-[#F8FAFC] flex items-center">
        {/* Background Spectrum Washes */}
        <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-[radial-gradient(ellipse_at_center,var(--bot-cyan)_0%,transparent_70%)] opacity-10 blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-[radial-gradient(ellipse_at_center,var(--bot-red)_0%,transparent_70%)] opacity-[0.07] blur-3xl pointer-events-none translate-y-1/3 -translate-x-1/4" />

        <div className="container px-4 md:px-8 mx-auto max-w-[1280px] relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            {/* Left Column: The Ledger Document */}
            <div className="lg:col-span-7 order-2 lg:order-1 relative">
              
              {/* Outer Ledger Frame */}
              <div className="relative bg-white rounded shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-[#E2E8F0] p-1 md:p-2 z-10">
                {/* Spectrum Foil Strip */}
                <div className="absolute -left-1 top-12 bottom-12 w-2 rounded-r shadow-sm bg-gradient-to-b from-[var(--bot-red)] via-[var(--bot-gold)] to-[var(--bot-cyan)] z-30"></div>

                {/* Inner Document Area */}
                <div className="relative bg-[#FFFCF8] h-full w-full border border-[#EBE3D5] rounded-sm p-8 md:p-12 overflow-hidden shadow-[inset_0_0_40px_rgba(235,227,213,0.3)]">
                  <GuillochePattern />
                  
                  {/* Wax Seal Badge */}
                  <div className="absolute top-8 right-8 w-24 h-24 rotate-12 z-20 drop-shadow-[0_4px_8px_rgba(230,30,38,0.3)]">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#FF4D55] to-[#B3171D] rounded-[40%_60%_70%_30%/40%_50%_60%_50%] scale-[1.05] shadow-[inset_0_2px_4px_rgba(255,255,255,0.4),0_2px_6px_rgba(0,0,0,0.2)] mix-blend-multiply"></div>
                    <div className="absolute inset-0 bg-[var(--bot-red)] rounded-full shadow-[inset_0_-4px_8px_rgba(0,0,0,0.2),inset_0_2px_4px_rgba(255,255,255,0.4)] flex items-center justify-center border-2 border-[#E61E26]/50 p-4">
                      <div className="absolute inset-2 border border-white/30 rounded-full border-dashed"></div>
                      <img src={botFavicon} alt="" className="w-10 h-10 object-contain drop-shadow-md brightness-0 invert opacity-90" />
                    </div>
                  </div>

                  <div className="relative z-10">
                    <div className="mb-10">
                      {/* Brand Lockup Emblem */}
                      <h1 className="flex flex-col leading-[0.95] text-[var(--bot-red)]">
                        <span className="font-brand text-[3.5rem] md:text-[5rem] tracking-tight text-shadow-[0_2px_1px_rgba(230,30,38,0.1)]">Brain</span>
                        <span className="font-brand-light text-[3.5rem] md:text-[5rem] tracking-tight flex items-start">
                          Omega Test
                          <sup className="text-2xl md:text-3xl mt-2 ml-1 opacity-80">&trade;</sup>
                        </span>
                      </h1>
                    </div>

                    <div className="flex items-center gap-3 mb-6">
                      <div className="px-4 py-1.5 rounded-full bg-white border border-[#EBE3D5] text-[var(--bot-navy)] font-bold text-xs tracking-[0.2em] shadow-sm flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-[var(--bot-cyan)]"></div>
                        Clinical RBC Panel
                      </div>
                    </div>

                    <p className="text-2xl md:text-[2rem] font-display font-bold text-[var(--bot-navy)] mb-8 leading-[1.1]">
                      Test, don't guess when it comes to your brain health.
                    </p>

                    <div className="relative pl-6 py-2 mb-10">
                      <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--bot-red)] via-[var(--bot-gold)] to-[var(--bot-cyan)]"></div>
                      <p className="text-[17px] text-[#5A6372] leading-[1.7] font-medium font-serif">
                        The Brain Omega Test is a simple, accurate at-home blood test. Collect your sample at home, send it into our lab, and results are posted to your personal dashboard within 7 days after the lab receives your sample. Results provide clear, actionable assessment of key biomarkers linked to brain health, metabolic health, inflammation tone, and cellular fluidity. Our patent-pending Brain Omega Index score gives you comprehensive insight into your overall Brain Omega Test results. Repeat testing tracks your progress over time, and adding family members to your dashboard extends that insight to the people who matter most &mdash; starting with their brain health.
                      </p>
                    </div>

                    <div className="bg-white/60 backdrop-blur-sm border border-[#EBE3D5] rounded p-6 mb-10 shadow-sm relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--bot-gold)] opacity-5 blur-[40px] pointer-events-none"></div>
                      <ul className="space-y-5">
                        {["Pain-free at-home finger prick collection", "CLIA-certified independent lab analysis", "Personalized cognitive report & targeted protocol"].map((item, i) => (
                          <li key={i} className="flex items-center gap-4 text-[15px] font-bold text-[var(--bot-navy)]">
                            <div className="w-6 h-6 rounded-full bg-[#F0F4F8] border border-[#E2E8F0] shadow-inner flex items-center justify-center flex-shrink-0 text-[var(--bot-cyan)]">
                              <Check className="w-3.5 h-3.5" strokeWidth={3} />
                            </div>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-8 items-center pt-8 border-t border-[#EBE3D5] border-dashed">
                      <button className="w-full sm:w-auto h-14 px-10 text-[15px] tracking-widest font-display font-bold bg-[var(--bot-red)] hover:bg-[#CC1A22] text-white rounded shadow-[0_4px_14px_rgba(230,30,38,0.3)] transition-all hover:-translate-y-0.5 relative overflow-hidden group">
                        <span className="relative z-10">Order Kit - $199</span>
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>
                      </button>
                      
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-white border border-[#EBE3D5] shadow-sm flex items-center justify-center flex-shrink-0 text-[var(--bot-slate)]">
                          <Info className="w-4 h-4" />
                        </div>
                        <div className="text-[11px] text-[var(--bot-slate)] font-bold tracking-widest flex flex-col gap-1">
                          <span>Free Shipping Both Ways</span>
                          <span className="text-[10px] text-[var(--bot-cyan)]">HSA/FSA Eligible</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Product Image & Additional Graphics */}
            <div className="lg:col-span-5 order-1 lg:order-2 relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md perspective-1000">
                {/* Hovering decorative shapes */}
                <div className="absolute top-1/4 -right-12 w-24 h-24 bg-gradient-to-br from-[var(--bot-gold)] to-orange-400 rounded-full blur-[40px] opacity-30 animate-pulse"></div>
                <div className="absolute bottom-1/4 -left-12 w-32 h-32 bg-[var(--bot-cyan)] rounded-full blur-[50px] opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
                
                <div className="relative aspect-[4/5] bg-transparent flex items-center justify-center group transform-gpu transition-all duration-700 hover:rotate-y-12 hover:rotate-x-12">
                  <div className="absolute inset-4 bg-white/40 rounded-2xl shadow-2xl border border-white/60 backdrop-blur-md transform-gpu transition-all duration-500 group-hover:-translate-z-12 group-hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)]"></div>
                  
                  <img
                    src={kitImg}
                    alt="Brain Omega Test Kit"
                    className="w-[90%] h-auto object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.15)] relative z-10 transform-gpu transition-all duration-700 ease-out group-hover:scale-105 group-hover:-translate-y-4"
                  />
                  
                  {/* Floating abstract graphic elements */}
                  <div className="absolute bottom-12 -left-6 w-16 h-16 bg-white rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.1)] border border-[#E2E8F0] flex items-center justify-center z-20 transform-gpu transition-transform duration-500 group-hover:translate-z-12 group-hover:-translate-x-2">
                    <img src={botFavicon} alt="" className="w-8 h-8 opacity-80" />
                  </div>
                  
                  <div className="absolute top-12 -right-4 px-4 py-2 bg-white rounded-lg shadow-[0_8px_30px_rgba(0,0,0,0.1)] border border-[#E2E8F0] z-20 transform-gpu transition-transform duration-500 group-hover:translate-z-12 group-hover:translate-x-2">
                    <span className="text-[10px] font-bold tracking-widest text-[var(--bot-navy)]">Clinical Certified</span>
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
