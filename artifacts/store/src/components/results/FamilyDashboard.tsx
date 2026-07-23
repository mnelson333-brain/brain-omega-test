import React, { useState } from "react";
import { FAMILY, tierFor, tierColor } from "@/data/sampleResults";
import { SampleReportCard } from "./SampleReportCard";
import { TrendChart } from "./TrendChart";
import { TrendingUp, Users, Plus } from "lucide-react";

export function FamilyDashboard() {
  const [selectedId, setSelectedId] = useState(FAMILY[0].id);
  const member = FAMILY.find((m) => m.id === selectedId) ?? FAMILY[0];
  const latest = member.history[member.history.length - 1];
  const first = member.history[0];
  const delta = latest.score - first.score;

  return (
    <div className="space-y-8">
      {/* Member selector */}
      <div className="flex flex-wrap gap-3">
        {FAMILY.map((m) => {
          const mLatest = m.history[m.history.length - 1];
          const active = m.id === selectedId;
          return (
            <button
              key={m.id}
              onClick={() => setSelectedId(m.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all text-left ${
                active
                  ? "bg-[var(--bot-navy)] border-[var(--bot-navy)] text-white shadow-lg"
                  : "bg-white border-[#E2E8F0] text-[var(--bot-navy)] hover:border-[#94A3B8]"
              }`}
            >
              <span
                className="w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-bold text-white shrink-0"
                style={{ backgroundColor: tierColor(mLatest.score) }}
              >
                {mLatest.score}
              </span>
              <span>
                <span className="block text-sm font-display font-bold uppercase tracking-wider leading-tight">{m.name}</span>
                <span className={`block text-[10px] font-bold uppercase tracking-widest ${active ? "text-white/60" : "text-[#64748B]"}`}>
                  {m.relation} · {m.age}
                </span>
              </span>
            </button>
          );
        })}
        <div className="flex items-center gap-2 px-4 py-3 rounded-xl border border-dashed border-[#CBD5E1] text-[#64748B] text-xs font-bold uppercase tracking-widest">
          <Plus className="w-4 h-4" /> Add Member
        </div>
      </div>

      {/* Selected member detail */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <SampleReportCard
          result={latest}
          title={`${member.name} — Latest Result`}
          patientId={`DEMO-${member.initials.toUpperCase()}`}
        />

        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-[var(--bot-navy)]">
                <TrendingUp className="w-5 h-5 text-[#00AEEF]" />
                <span className="font-display font-bold text-sm uppercase tracking-widest">Score Trend</span>
              </div>
              {member.history.length > 1 ? (
                <span
                  className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full text-white"
                  style={{ backgroundColor: tierColor(latest.score) }}
                >
                  {delta >= 0 ? "+" : ""}
                  {delta} since {first.date}
                </span>
              ) : (
                <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#F0F4F8] text-[#64748B]">
                  Baseline
                </span>
              )}
            </div>
            <TrendChart history={member.history} height={220} />
          </div>

          <div className="bg-[var(--bot-navy)] rounded-2xl p-6 text-white flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
              <Users className="w-5 h-5 text-[#00AEEF]" />
            </div>
            <div>
              <div className="font-display font-bold text-sm uppercase tracking-widest mb-1">One household, one dashboard</div>
              <p className="text-sm text-white/70 leading-relaxed font-medium">
                Track every family member's Brain Omega Index side by side, from a first baseline
                ({member.relation === "You" ? "like yours in Oct 2025" : `like ${member.name}'s`}) to retests that show the
                trend. Currently {tierFor(latest.score).toLowerCase() === "optimal" ? "in the optimal range" : `rated ${tierFor(latest.score)}`}.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
