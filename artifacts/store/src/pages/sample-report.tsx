import React from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { FullReport } from "@/components/report/FullReport";

export default function SampleReport() {
  return (
    <div className="bg-[var(--bot-bg)] min-h-screen">
      {/* Intro banner */}
      <section className="bg-[var(--bot-navy)] text-white border-b border-[#334155] print:hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <div className="text-[#00AEEF] text-sm font-bold uppercase tracking-widest mb-2">Sample Report</div>
              <h1 className="font-display text-3xl md:text-4xl font-bold">This is the exact report you'll receive.</h1>
              <p className="text-white/70 mt-2 max-w-2xl leading-relaxed">
                A real example from a customer's second year of testing — one clear score, every biomarker explained, progress over time, and a personalized action plan.
              </p>
            </div>
            <Link href="/brain-omega-test" className="shrink-0 inline-flex items-center gap-2 bg-[#00AEEF] hover:bg-[#00AEEF]/90 text-white font-display font-bold uppercase tracking-widest text-sm px-6 py-3.5 rounded-full transition-colors">
              Order Your Kit <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* The full sample report */}
      <FullReport />

      {/* Closing CTA */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-16 print:hidden">
        <div className="bg-[var(--bot-navy)] rounded-2xl p-8 md:p-12 text-center">
          <h2 className="font-display text-3xl font-bold text-white mb-3">Ready to see your own numbers?</h2>
          <p className="text-white/70 mb-6 max-w-xl mx-auto">Order your kit, prick, mail, and get this exact report — with your data — in about a week.</p>
          <Link href="/brain-omega-test" className="inline-flex items-center gap-2 bg-[#00AEEF] hover:bg-[#00AEEF]/90 text-white font-display font-bold uppercase tracking-widest text-sm px-8 py-4 rounded-full transition-colors">
            Order Your Kit <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
