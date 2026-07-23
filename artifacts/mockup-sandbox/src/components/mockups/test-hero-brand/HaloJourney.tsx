import './_group.css';
import { FlaskConical, Check, ArrowRight } from 'lucide-react';
import botFavicon from './assets/brand-bot-favicon.svg';
import kitImg from './assets/kit-box-closed.png';

export function HaloJourney() {
  return (
    <div className="thb-root">
      <section className="min-h-[100dvh] relative bg-[#0A111F] text-white overflow-hidden flex flex-col items-center pb-24">
        {/* Ambient Glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[var(--bot-red)]/10 rounded-full blur-[120px] mix-blend-screen" />
          <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-[var(--bot-cyan)]/10 rounded-full blur-[120px] mix-blend-screen" />
          <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[var(--bot-gold)]/10 rounded-full blur-[120px] mix-blend-screen" />
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.2) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        </div>

        {/* Header Section */}
        <div className="container mx-auto px-4 pt-16 md:pt-24 z-10 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white font-display font-bold text-sm tracking-wide shadow-sm backdrop-blur-md mb-8">
            <FlaskConical className="w-4 h-4 text-[var(--bot-cyan)]" />
            Clinical RBC Panel
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 mb-8">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-white/10 backdrop-blur-xl rounded-full shadow-[0_0_30px_rgba(230,30,38,0.3)] border border-white/20 flex items-center justify-center p-3 relative z-10 isolate">
              <div className="absolute inset-0 rounded-full border border-white/40 shadow-[inset_0_0_20px_rgba(255,255,255,0.2)]"></div>
              <img src={botFavicon} alt="" className="w-full h-full object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.8)] relative z-10" />
            </div>
            <h1 className="flex flex-col md:flex-row md:items-baseline leading-none text-[var(--bot-red)] drop-shadow-[0_0_30px_rgba(230,30,38,0.4)]">
              <span className="font-brand text-[3.5rem] md:text-[5rem] tracking-tight">Brain</span>
              <span className="font-brand-light text-[3.5rem] md:text-[5rem] tracking-tight text-[var(--bot-red)] brightness-125 md:ml-3">
                Omega Test
                <sup className="text-2xl md:text-3xl mt-2 ml-1 opacity-80">&trade;</sup>
              </span>
            </h1>
          </div>

          <p className="text-2xl md:text-3xl font-display font-bold text-white mb-16 max-w-2xl drop-shadow-md">
            Test, don't guess when it comes to your brain health.
          </p>
        </div>

        {/* The Journey Spine */}
        <div className="container mx-auto px-4 md:px-8 z-10 w-full max-w-6xl relative">
          
          {/* Continuous Glowing Path (Desktop) */}
          <div className="hidden md:block absolute top-[4.5rem] left-[10%] right-[10%] h-1 bg-white/10 rounded-full z-0">
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--bot-red)] via-[var(--bot-gold)] to-[var(--bot-cyan)] opacity-70 animate-[pulse_4s_ease-in-out_infinite]" />
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--bot-red)] via-[var(--bot-gold)] to-[var(--bot-cyan)] blur-[10px] opacity-40" />
          </div>

          {/* Continuous Glowing Path (Mobile) */}
          <div className="md:hidden absolute top-0 bottom-0 left-[31px] w-1 bg-white/10 rounded-full z-0">
            <div className="absolute inset-0 bg-gradient-to-b from-[var(--bot-red)] via-[var(--bot-gold)] to-[var(--bot-cyan)] opacity-70" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 relative z-10">
            
            {/* Step 1 */}
            <div className="flex flex-row md:flex-col gap-6 md:gap-8 relative group">
              <div className="flex-shrink-0 relative">
                <div className="w-16 h-16 rounded-full bg-[#0A111F] border-2 border-[var(--bot-red)] shadow-[0_0_30px_rgba(230,30,38,0.4)] flex items-center justify-center relative z-10 transition-transform duration-500 group-hover:scale-110">
                  <span className="font-display font-bold text-2xl text-[var(--bot-red)]">1</span>
                </div>
                <div className="absolute inset-0 rounded-full bg-[var(--bot-red)] blur-[20px] opacity-30"></div>
              </div>
              <div className="flex flex-col">
                <h3 className="font-display font-bold text-xl md:text-2xl text-white mb-3">Collect At Home</h3>
                <div className="bg-white/5 border border-[var(--bot-red)]/20 rounded-xl p-4 md:p-6 backdrop-blur-md relative overflow-hidden mb-4 transition-all duration-300 group-hover:bg-white/10 group-hover:border-[var(--bot-red)]/40">
                  <div className="absolute top-0 left-0 w-1 h-full bg-[var(--bot-red)] opacity-80" />
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-[var(--bot-red)] flex-shrink-0 mt-0.5" />
                    <p className="text-sm font-bold text-slate-100">Pain-free at-home finger prick collection</p>
                  </div>
                </div>
                <p className="text-slate-300 text-sm md:text-base leading-relaxed font-medium">
                  The Brain Omega Test is a simple, accurate at-home blood test. Collect your sample at home and register it online in minutes.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex flex-row md:flex-col gap-6 md:gap-8 relative group mt-8 md:mt-0">
              <div className="flex-shrink-0 relative md:mx-auto">
                <div className="w-16 h-16 rounded-full bg-[#0A111F] border-2 border-[var(--bot-gold)] shadow-[0_0_30px_rgba(253,186,22,0.4)] flex items-center justify-center relative z-10 transition-transform duration-500 group-hover:scale-110">
                  <span className="font-display font-bold text-2xl text-[var(--bot-gold)]">2</span>
                </div>
                <div className="absolute inset-0 rounded-full bg-[var(--bot-gold)] blur-[20px] opacity-30"></div>
              </div>
              <div className="flex flex-col md:text-center">
                <h3 className="font-display font-bold text-xl md:text-2xl text-white mb-3">Mail To Our Lab</h3>
                <div className="bg-white/5 border border-[var(--bot-gold)]/20 rounded-xl p-4 md:p-6 backdrop-blur-md relative overflow-hidden mb-4 transition-all duration-300 group-hover:bg-white/10 group-hover:border-[var(--bot-gold)]/40">
                  <div className="absolute top-0 left-0 w-1 h-full bg-[var(--bot-gold)] opacity-80" />
                  <div className="flex items-start gap-3 md:text-left">
                    <Check className="w-5 h-5 text-[var(--bot-gold)] flex-shrink-0 mt-0.5" />
                    <p className="text-sm font-bold text-slate-100">CLIA-certified independent lab analysis</p>
                  </div>
                </div>
                <p className="text-slate-300 text-sm md:text-base leading-relaxed font-medium md:text-left">
                  Send it into our lab using the prepaid mailer. Results provide clear, actionable assessment of key biomarkers linked to brain health, metabolic health, inflammation tone, and cellular fluidity.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex flex-row md:flex-col gap-6 md:gap-8 relative group mt-8 md:mt-0">
              <div className="flex-shrink-0 relative md:ml-auto">
                <div className="w-16 h-16 rounded-full bg-[#0A111F] border-2 border-[var(--bot-cyan)] shadow-[0_0_30px_rgba(0,174,239,0.4)] flex items-center justify-center relative z-10 transition-transform duration-500 group-hover:scale-110">
                  <span className="font-display font-bold text-2xl text-[var(--bot-cyan)]">3</span>
                </div>
                <div className="absolute inset-0 rounded-full bg-[var(--bot-cyan)] blur-[20px] opacity-30"></div>
              </div>
              <div className="flex flex-col md:text-right">
                <h3 className="font-display font-bold text-xl md:text-2xl text-white mb-3">Results In 7 Days</h3>
                <div className="bg-white/5 border border-[var(--bot-cyan)]/20 rounded-xl p-4 md:p-6 backdrop-blur-md relative overflow-hidden mb-4 transition-all duration-300 group-hover:bg-white/10 group-hover:border-[var(--bot-cyan)]/40 text-left">
                  <div className="absolute top-0 left-0 w-1 h-full bg-[var(--bot-cyan)] opacity-80" />
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-[var(--bot-cyan)] flex-shrink-0 mt-0.5" />
                    <p className="text-sm font-bold text-slate-100">Personalized cognitive report & targeted protocol</p>
                  </div>
                </div>
                <p className="text-slate-300 text-sm md:text-base leading-relaxed font-medium text-left">
                  Our patent-pending Brain Omega Index score gives you comprehensive insight into your overall test results. Repeat testing tracks your progress over time, and adding family members to your dashboard extends that insight to the people who matter most.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Final CTA / Kit Area */}
        <div className="container mx-auto px-4 mt-20 z-10 flex flex-col md:flex-row items-center justify-center gap-12 max-w-5xl">
          <div className="relative w-64 md:w-80 flex-shrink-0">
            <div className="absolute inset-0 bg-gradient-to-tr from-[var(--bot-red)] via-[var(--bot-gold)] to-[var(--bot-cyan)] blur-[40px] opacity-20 rounded-full"></div>
            <img src={kitImg} alt="Brain Omega Test Kit" className="w-full h-auto drop-shadow-2xl relative z-10" />
          </div>
          
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex flex-col sm:flex-row gap-6 items-center w-full">
              <button className="relative w-full sm:w-auto h-16 px-12 text-lg tracking-wide font-display font-bold bg-[var(--bot-red)] text-white rounded-lg shadow-[0_0_30px_rgba(230,30,38,0.4)] transition-all hover:bg-[#CC1A22] hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(230,30,38,0.6)] group overflow-hidden flex items-center justify-center gap-3">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                Order Kit - $199
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            <div className="flex flex-col items-center md:items-start mt-6 gap-2 text-sm text-slate-300 font-bold tracking-wide">
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[var(--bot-cyan)]" /> Free Shipping Both Ways
              </span>
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[var(--bot-cyan)]" /> HSA/FSA Eligible
              </span>
            </div>
          </div>
        </div>

      </section>
    </div>
  );
}
