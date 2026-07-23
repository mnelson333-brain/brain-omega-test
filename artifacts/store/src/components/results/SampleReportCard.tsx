import React from "react";
import botFavicon from "@/assets/brand/brand-bot-favicon.svg";
import { tierFor, tierColor, type TestResult } from "@/data/sampleResults";

interface Props {
  result: TestResult;
  title?: string;
  patientId?: string;
}

export function SampleReportCard({ result, title = "Sample Test Results", patientId = "DEMO-8492" }: Props) {
  const tier = tierFor(result.score);
  const color = tierColor(result.score);

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-[#E2E8F0] overflow-hidden">
      <div className="bg-[var(--bot-navy)] px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img src={botFavicon} alt="" className="w-6 h-6" />
          <span className="font-display font-bold text-sm uppercase tracking-widest text-white">{title}</span>
        </div>
        <div className="px-2 py-1 bg-white/10 rounded text-[10px] font-bold text-white uppercase tracking-widest">ID: {patientId}</div>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#E2E8F0]">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-[#64748B]">{result.date} · Primary Metric</div>
            <div className="font-display font-bold text-lg uppercase tracking-wider text-[var(--bot-navy)]">Brain Omega Index</div>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-display font-bold text-4xl text-[var(--bot-navy)] leading-none">
              {result.score}
              <span className="text-lg text-[#94A3B8]">/100</span>
            </span>
            <span
              className="text-[10px] font-bold uppercase tracking-widest text-white px-2.5 py-1 rounded-full"
              style={{ backgroundColor: color }}
            >
              {tier}
            </span>
          </div>
        </div>

        <div className="space-y-4">
          {result.analytes.map((a) => (
            <div key={a.name}>
              <div className="flex justify-between items-end mb-1.5">
                <span className="font-bold uppercase text-[11px] text-[#64748B] tracking-wider">{a.name}</span>
                <span className="flex items-center gap-2">
                  <span className="font-display text-base font-bold text-[var(--bot-navy)]">{a.value}</span>
                  <span
                    className="text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full"
                    style={{ color: a.color, backgroundColor: `${a.color}1A` }}
                  >
                    {a.band}
                  </span>
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-gradient-to-r from-[#E61E26] via-[#FDBA16] to-[#00AEEF] relative">
                <div
                  className="absolute -top-[3px] h-3 w-3 rounded-full bg-white border-2 border-[var(--bot-navy)] shadow transition-all duration-700"
                  style={{ left: `${a.pos}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
