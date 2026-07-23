import React from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { FileText, ArrowRight } from 'lucide-react';

export default function About() {
  return (
    <div className="w-full bg-[var(--dash-bg)] text-[var(--dash-text)] min-h-[calc(100vh-[72px])]">
      {/* Hero */}
      <section className="py-24 border-b border-[#E2E8F0] bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#F0F4F8] -skew-x-12 translate-x-1/2" />
        
        <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--dash-bg)] text-[var(--bot-navy)] font-bold text-[10px] tracking-[0.2em] uppercase mb-8 border border-[#E2E8F0] rounded-sm shadow-sm">
              <FileText className="w-3 h-3 text-[#FDBA16]" />
              Clinical Evidence
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-wider mb-8 uppercase text-[var(--bot-navy)] leading-[0.95]">
              You deserve to know what's in your brain.
            </h1>
            <p className="text-lg md:text-xl text-[var(--dash-muted)] leading-relaxed font-medium max-w-2xl">
              The supplement industry relies on guesswork. We rely on objective blood data and clinical trials.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 relative">
        <div className="container px-4 md:px-8 mx-auto max-w-4xl">
          <div className="bg-white rounded-2xl shadow-sm border border-[#E2E8F0] p-8 md:p-16">
            
            <div className="prose prose-lg max-w-none text-[#475467] prose-headings:font-display prose-headings:font-bold prose-headings:text-[var(--bot-navy)] prose-headings:uppercase prose-headings:tracking-wider prose-a:text-[#00AEEF]">
              
              <h2 className="text-4xl border-b border-[#E2E8F0] pb-6 mb-10">The Methodology</h2>
              
              <p className="font-medium leading-relaxed">
                The brain health market is flooded with "proprietary blends," pixie-dusting, and aggressive marketing masking ineffective products. When it comes to cognitive longevity, the stakes are too high for guesswork.
              </p>
              
              <p className="font-medium leading-relaxed">
                We founded Brain Omega Test because we were frustrated by the lack of transparency in cognitive supplements. We wanted a clinical approach that didn't just feel good for an hour, but actually supported long-term neuroplasticity and brain structure based on real literature.
              </p>
              
              <h3 className="text-3xl mt-16 mb-6">Test, Don't Guess</h3>
              
              <p className="font-medium leading-relaxed">
                That's why our flagship product isn't a pill—it's a test. We want you to measure your baseline, see your objective data, and then optimize based on those results. If our protocols don't move your numbers in the right direction, you shouldn't buy them. It's that simple.
              </p>

              <div className="bg-[var(--bot-navy)] p-8 md:p-10 my-16 rounded-2xl relative overflow-hidden shadow-lg">
                <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-[#E61E26] via-[#FDBA16] to-[#00AEEF]" />
                <h4 className="font-display text-xl text-white uppercase tracking-wider mb-6 mt-0">The Framingham Finding</h4>
                <p className="text-xl md:text-2xl text-white/90 mb-0 italic font-medium leading-relaxed">
                  "In the Framingham Offspring Cohort, participants with the highest red blood cell DHA levels had a 47% lower risk of developing Alzheimer's dementia."
                </p>
                <div className="border-t border-[#334155] mt-8 pt-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#00AEEF] mb-0">
                    — Framingham Offspring Cohort, Nutrients 2022
                  </p>
                </div>
              </div>
              
              <p className="font-medium leading-relaxed">
                Your Omega 3 Index is a powerful, modifiable risk factor. By moving your index from suboptimal (&lt;4%) to optimal (8%+), you are actively changing the structural composition of your cell membranes.
              </p>
              
              <div className="border border-[#E2E8F0] bg-[var(--dash-bg)] p-8 rounded-xl my-16">
                <p className="text-xl text-[var(--bot-navy)] font-display font-bold uppercase tracking-wider leading-snug m-0 text-center">
                  "We're not here to sell you magic pills. We're here to give you the clinical data and the compounds you need to build a better brain."
                </p>
              </div>
            </div>
            
            <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-6 pt-12 border-t border-[#E2E8F0]">
              <Button size="lg" className="w-full sm:w-auto h-14 px-10 text-sm uppercase tracking-[0.15em] font-display font-bold bg-[#00AEEF] hover:bg-[#0098D4] text-white rounded-lg shadow-md transition-all hover:-translate-y-0.5" asChild>
                <Link href="/brain-omega-test">Get Your Baseline</Link>
              </Button>
              <Button variant="outline" size="lg" className="w-full sm:w-auto h-14 px-10 text-sm uppercase tracking-[0.15em] font-display font-bold border-[#E2E8F0] text-[var(--bot-navy)] hover:bg-[var(--dash-bg)] rounded-lg transition-all" asChild>
                <Link href="/products">Explore Protocols</Link>
              </Button>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
