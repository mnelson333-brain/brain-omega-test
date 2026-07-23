import React from "react";
import "./report.css";
import botLogo from "@/assets/brand/brand-bot-logo.png";
import botFavicon from "@/assets/brand/brand-bot-favicon.svg";
import { reportCopy as copy } from "./reportCopy";
import {
  MARKERS,
  demoResults,
  boiScore,
  subScore,
  scoreTier,
  markerStatus,
  formatValue,
  mdyDate,
  type MarkerDef,
} from "./resultLogic";

const bosTiers = ["Critical", "Low", "Suboptimal", "Fair", "Good", "Optimal"];

const trendTone: Record<string, string> = { poor: "#dc2626", fair: "#d97706", good: "#16a34a" };

/**
 * Dot position (0-100) matching the equal-width categorical band layout:
 * the dot is centered in whichever band is active, so its color zone
 * always agrees with the computed marker status.
 */
function categoricalPos(ranges: { a?: boolean }[]): number {
  const n = ranges.length;
  const idx = Math.max(0, ranges.findIndex((r) => r.a));
  return Math.round(((idx + 0.5) / n) * 100);
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function FullReport() {
  const results = demoResults;
  const latest = results[results.length - 1];
  const first = results[0];
  const score = boiScore(latest);
  const firstScore = boiScore(first);
  const delta = score - firstScore;
  const tier = scoreTier(score);
  const timeline = results.map((r) => mdyDate(r.collectedAt));

  // Gauge marker position (score → angle on the ring)
  const angle = ((score * 3.6 - 90) * Math.PI) / 180;
  const gx = 100 + 90 * Math.cos(angle);
  const gy = 100 + 90 * Math.sin(angle);

  const trendAnalytes = [
    {
      name: "Brain Omega Index",
      suffix: "",
      ratio: false,
      values: results.map((r) => boiScore(r)),
      higherIsBetter: true,
      range: { min: 0, max: 100, stops: [[0, "poor"], [45, "fair"], [80, "good"], [100, "good"]] as [number, string][] },
    },
    ...MARKERS.map((def) => ({
      name: def.name,
      suffix: def.suffix,
      ratio: !!def.ratio,
      values: results.map((r) => r[def.key]),
      higherIsBetter: def.higherIsBetter,
      range: def.trendRange,
    })),
  ];

  const fmtTrend = (a: { suffix: string; ratio: boolean }, v: number) => {
    const s = Number.isInteger(v) ? String(v) : v.toFixed(1);
    return a.ratio ? `${s}:1` : `${s}${a.suffix}`;
  };

  return (
    <div className="report-spectrum-dashboard pb-12 selection:bg-[var(--bot-cyan)] selection:text-white">
      {/* Report Header */}
      <header className="bg-[var(--bot-navy)] text-white px-6 py-4 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-6">
          <div className="bg-white rounded-lg px-3 py-2 flex items-center">
            <img src={botLogo} alt="Brain Omega Test" className="h-7 object-contain" />
          </div>
          <div className="hidden md:flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--bot-cyan)]">Brain Omega Test Dashboard</span>
            <span className="text-sm font-semibold opacity-90">{latest.patientId} · Test Date {mdyDate(latest.collectedAt)}</span>
          </div>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <div className="text-right hidden sm:block">
            <div className="text-[10px] uppercase tracking-widest text-gray-400">Patient</div>
            <div className="font-bold">{latest.patientName}</div>
          </div>
          <div className="w-10 h-10 rounded-full bg-[var(--bot-slate)] flex items-center justify-center font-bold text-lg border-2 border-[var(--bot-cyan)]">
            {initials(latest.patientName)}
          </div>
          <button
            onClick={() => window.print()}
            className="print:hidden bg-[var(--bot-cyan)] hover:brightness-110 transition text-white font-bold text-xs uppercase tracking-widest px-4 py-2.5 rounded-lg flex items-center gap-2 shadow"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M5 21h14" />
            </svg>
            Download PDF
          </button>
        </div>
      </header>

      {/* KPI Strip */}
      <div className="bg-white border-b border-[var(--dash-border)] shadow-sm px-6 py-3 flex overflow-x-auto gap-3 scrollbar-hide justify-start xl:justify-center">
        <KpiChip name="Brain Omega Score" value={`${score}/100`} color={tier.color} />
        {MARKERS.map((def) => (
          <KpiChip
            key={def.key}
            name={def.name}
            value={formatValue(def, latest[def.key])}
            color={markerStatus(def, latest[def.key]).color}
          />
        ))}
      </div>

      <main className="max-w-7xl mx-auto px-4 md:px-6 py-8 space-y-6">

        {/* ===== Brain Omega Score ===== */}
        <section className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* Score Card */}
            <div className="bg-white rounded-xl shadow-sm border border-[var(--dash-border)] p-6 flex flex-col">
              <div className="text-xs font-bold uppercase tracking-widest text-[var(--dash-muted)] mb-2">Brain Omega Score</div>
              <div className="flex items-end gap-1 mb-4">
                <span className="font-display font-bold text-7xl leading-none text-[var(--bot-cyan)]">{score}</span>
                <span className="font-display font-bold text-2xl text-[var(--dash-muted)] mb-2">/100</span>
              </div>
              <div className="flex flex-wrap items-center gap-2 mt-auto">
                <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full border" style={{ background: tier.bg, color: tier.color, borderColor: tier.color }}>{tier.label}</span>
                {results.length > 1 && (
                  <span className="text-xs font-bold uppercase tracking-wider" style={{ color: delta >= 0 ? "var(--bot-cyan)" : "var(--bot-red)" }}>
                    {delta >= 0 ? "▲" : "▼"} {Math.abs(delta)} pts since first test
                  </span>
                )}
              </div>
            </div>

            {/* Meaning Card */}
            <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-[var(--dash-border)] p-6 flex flex-col">
              <h2 className="font-display font-bold text-2xl md:text-3xl text-[var(--bot-navy)] mb-3">{copy["score.headline"]}</h2>
              <p className="text-[var(--dash-muted)] leading-relaxed text-sm md:text-base mb-6">
                {copy["score.summary"]}
              </p>
              <div className="mt-auto">
                <div className="relative h-3 w-full rounded-full bg-[var(--dash-bg)] overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${score}%`, background: "linear-gradient(90deg, var(--bot-red), var(--bot-gold), var(--bot-cyan))" }} />
                </div>
                <div className="relative h-3">
                  <div className="absolute -translate-x-1/2 w-0.5 h-3 bg-[var(--bot-navy)]" style={{ left: `${score}%` }} />
                </div>
                <div className="flex justify-between text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-[var(--dash-muted)]">
                  {bosTiers.map((t) => (
                    <span key={t} className={t === "Fair" && tier.label === "Fair" ? "text-[var(--bot-gold)]" : ""}>{t}</span>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* Weighted Breakdown */}
          <div className="bg-white rounded-xl shadow-sm border border-[var(--dash-border)] p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[var(--bot-cyan)] mb-1">Six Biomarkers</div>
                <h2 className="font-display font-bold text-2xl uppercase tracking-wider text-[var(--bot-navy)]">Brain Omega Score</h2>
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-[var(--dash-muted)]">Weighted contribution to your score</span>
            </div>

            {/* Brain Omega Score — dominant */}
            <div className="rounded-lg border-2 border-[var(--bot-cyan)] bg-[var(--dash-bg)] p-5 mb-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="font-display font-bold text-2xl md:text-3xl text-[var(--bot-navy)] uppercase">Brain Omega Score</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-[var(--bot-cyan)] text-white">Overall</span>
                </div>
                <div className="flex items-baseline gap-3 text-right">
                  <span className="font-display font-bold text-3xl text-[var(--bot-cyan)]">{score}<span className="text-lg text-[var(--dash-muted)]">/100</span></span>
                  <span className="text-sm font-bold uppercase tracking-wider" style={{ color: tier.color }}>{tier.label}</span>
                </div>
              </div>
              <RangeBar score={score} height="h-3" />
            </div>

            {/* All six biomarkers */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
              {MARKERS.map((def) => {
                const s = subScore(def, latest[def.key]);
                return (
                  <div key={def.key} className="flex items-center gap-4 border-b border-[var(--dash-border)] pb-3">
                    <div className="w-40 shrink-0">
                      <div className="font-display font-bold text-sm text-[var(--bot-navy)] uppercase leading-tight">{def.name}</div>
                      <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--dash-muted)]">Weight {Math.round(def.weight * 100)}%</div>
                    </div>
                    <div className="flex-1">
                      <RangeBar score={s} height="h-2" />
                    </div>
                    <div className="w-14 text-right font-display font-bold text-lg text-[var(--bot-cyan)]">{formatValue(def, latest[def.key])}</div>
                    <div className="w-10 text-right text-sm font-bold text-[var(--dash-muted)]">{s}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Top Section: Gauge & Synthesis */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Main Gauge Card */}
          <div className="bg-white rounded-xl shadow-sm border border-[var(--dash-border)] p-6 flex flex-col items-center justify-center relative">
            <div className="absolute top-4 left-4">
              <div className="text-xs font-bold uppercase tracking-widest text-[var(--dash-muted)]">Primary Metric</div>
              <h2 className="font-display font-bold text-2xl">Brain Omega Index</h2>
            </div>

            <div className="absolute top-4 right-4 text-right">
              <div className="font-display font-bold text-2xl text-[var(--bot-navy)]">{score}<span className="text-base text-[var(--dash-muted)]">/100</span></div>
              <div className="text-[10px] font-bold uppercase tracking-widest" style={{ color: tier.color }}>{tier.label}</div>
            </div>

            <div className="mt-16 relative w-full max-w-[280px] aspect-square flex items-center justify-center">
               <svg viewBox="0 0 200 200" className="w-full h-full transform -rotate-90">
                 <circle cx="100" cy="100" r="90" fill="none" stroke="var(--dash-bg)" strokeWidth="16" />
                 {/* Needs Work: 0-45 */}
                 <circle cx="100" cy="100" r="90" fill="none" stroke="var(--bot-red)" strokeWidth="16" strokeDasharray="248 317" strokeDashoffset="-3" />
                 {/* Fair: 45-79 */}
                 <circle cx="100" cy="100" r="90" fill="none" stroke="var(--bot-gold)" strokeWidth="16" strokeDasharray="186 379" strokeDashoffset="-257" />
                 {/* Optimal: 80+ */}
                 <circle cx="100" cy="100" r="90" fill="none" stroke="var(--bot-cyan)" strokeWidth="16" strokeDasharray="113 452" strokeDashoffset="-449" />
               </svg>
               {/* Score marker — positioned from the live score */}
               <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full">
                 <circle cx={gx.toFixed(1)} cy={gy.toFixed(1)} r="12" fill="white" stroke="var(--bot-navy)" strokeWidth="4" />
                 <circle cx={gx.toFixed(1)} cy={gy.toFixed(1)} r="3.5" fill="var(--bot-navy)" />
               </svg>
               <div className="absolute inset-0 flex flex-col items-center justify-center pt-2">
                 <span className="font-display font-bold text-6xl text-[var(--bot-navy)]">{score}<span className="text-3xl text-[var(--dash-muted)]">/100</span></span>
                 <span className="text-sm font-bold uppercase tracking-widest mt-1" style={{ color: tier.color }}>{tier.label}</span>
               </div>
            </div>

            {/* Range legend */}
            <div className="mt-5 w-full grid grid-cols-3 gap-2 text-center">
              <div className={`rounded-lg px-2 py-2 ${tier.label === "Needs Work" ? "border-2 border-[var(--bot-red)] bg-[#FEE2E2]" : "border border-[var(--dash-border)]"}`}>
                <div className="flex items-center justify-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[var(--bot-red)]"><span className="w-2 h-2 rounded-full bg-[var(--bot-red)]"></span>Needs Work</div>
                <div className="text-xs font-bold text-[var(--bot-navy)] mt-0.5">0 – 44{tier.label === "Needs Work" ? ` · You: ${score}` : ""}</div>
              </div>
              <div className={`rounded-lg px-2 py-2 ${tier.label === "Fair" ? "border-2 border-[var(--bot-gold)] bg-[#FEF3C7]" : "border border-[var(--dash-border)]"}`}>
                <div className="flex items-center justify-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[var(--bot-gold)]"><span className="w-2 h-2 rounded-full bg-[var(--bot-gold)]"></span>Fair</div>
                <div className="text-xs font-bold text-[var(--bot-navy)] mt-0.5">45 – 79{tier.label === "Fair" ? ` · You: ${score}` : ""}</div>
              </div>
              <div className={`rounded-lg px-2 py-2 ${tier.label === "Optimal" ? "border-2 border-[var(--bot-cyan)] bg-[#CFFAFE]" : "border border-[var(--dash-border)]"}`}>
                <div className="flex items-center justify-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[var(--bot-cyan)]"><span className="w-2 h-2 rounded-full bg-[var(--bot-cyan)]"></span>Optimal</div>
                <div className="text-xs font-bold text-[var(--bot-navy)] mt-0.5">80 – 100{tier.label === "Optimal" ? ` · You: ${score}` : ""}</div>
              </div>
            </div>
          </div>

          {/* Synthesis Card */}
          <div className="lg:col-span-2 bg-[var(--bot-navy)] text-white rounded-xl shadow-lg border border-[var(--bot-navy)] p-8 relative overflow-hidden flex flex-col justify-center">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--bot-cyan)] opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>

            <div className="relative z-10">
              <div className="mb-6">
                <div className="inline-flex flex-col">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-[var(--bot-red)] shadow-[0_0_10px_var(--bot-red)]"></span>
                    <h2 className="font-display font-bold text-3xl md:text-4xl uppercase tracking-wide">
                      <span className="text-white">Your </span>
                      <span className="text-[var(--bot-red)]">Brain</span>
                      <span className="text-[var(--bot-gold)]"> Omega Test</span>
                      <span className="text-[var(--bot-cyan)]"> Summary</span>
                    </h2>
                  </div>
                  <div className="mt-2 h-1 w-full rounded-full" style={{ background: "linear-gradient(90deg, var(--bot-red), var(--bot-gold), var(--bot-cyan))" }}></div>
                </div>
              </div>

              <h3 className="font-display text-2xl md:text-4xl leading-tight font-bold text-[var(--bot-cyan)] mb-6">
                {copy["synthesis.quote"]}
              </h3>

              <p className="text-lg text-gray-300 leading-relaxed max-w-3xl">
                {copy["synthesis.body"]}
              </p>
            </div>
          </div>

        </div>

        {/* Detailed Markers Grid */}
        <div>
          <div className="flex items-center justify-between mb-4 mt-8">
            <div>
              <h2 className="font-display font-bold text-2xl uppercase tracking-wider text-[var(--bot-navy)]">Brain Omega Test Results</h2>
              <div className="text-xs font-bold uppercase tracking-widest text-[var(--dash-muted)] mt-1">Test Date: {mdyDate(latest.collectedAt)}</div>
            </div>
            <div className="flex gap-4 text-xs font-bold uppercase tracking-widest">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[var(--bot-red)]"></span> Attention</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[var(--bot-gold)]"></span> Moderate</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[var(--bot-cyan)]"></span> Optimal</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(() => {
              const boiRanges = [
                { l: "<45", c: "red", a: tier.label === "Needs Work" },
                { l: "45-79", c: "gold", a: tier.label === "Fair" },
                { l: "80+", c: "cyan", a: tier.label === "Optimal" },
              ];
              return (
                <MarkerTile
                  name="Brain Omega Index" value={`${score}/100`} pos={categoricalPos(boiRanges)} status={tier.label} color={tier.color}
                  desc={copy["marker.boi.desc"]}
                  interp={copy["marker.boi.interp"]}
                  tip={copy["marker.boi.tip"]}
                  ranges={boiRanges}
                />
              );
            })()}
            {MARKERS.map((def) => {
              const value = latest[def.key];
              const status = markerStatus(def, value);
              const ranges = def.rangeLabels.map((r) => ({ ...r, a: isActiveRange(def, value, r) }));
              return (
                <MarkerTile
                  key={def.key}
                  name={def.name}
                  value={formatValue(def, value)}
                  pos={categoricalPos(ranges)}
                  status={status.label}
                  color={status.color}
                  desc={copy[`marker.${def.copyKey}.desc`]}
                  interp={copy[`marker.${def.copyKey}.interp`]}
                  tip={copy[`marker.${def.copyKey}.tip`]}
                  ranges={ranges}
                />
              );
            })}
          </div>
        </div>

        {/* ===== Results Over Time ===== */}
        {results.length > 1 && (
        <div className="mt-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[var(--bot-cyan)] mb-1">Results Over Time</div>
              <h2 className="font-display font-bold text-2xl uppercase tracking-wider text-[var(--bot-navy)]">{progressLabel(first.collectedAt, latest.collectedAt)}</h2>
            </div>
            <div className="flex flex-col items-start md:items-end gap-3">
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[var(--dash-muted)]">
                {timeline.map((t, i) => (
                  <span key={`${t}-${i}`} className={`px-2 py-1 rounded ${i === timeline.length - 1 ? "bg-[var(--bot-cyan)] text-white" : "bg-[var(--dash-bg)]"}`}>{t}</span>
                ))}
              </div>
              <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-[var(--dash-muted)]">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full" style={{ background: trendTone.poor }}></span>Needs work</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full" style={{ background: trendTone.fair }}></span>Fair</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full" style={{ background: trendTone.good }}></span>Optimal</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trendAnalytes.map((a) => {
              const firstV = a.values[0];
              const lastV = a.values[a.values.length - 1];
              const diff = lastV - firstV;
              const magnitude = Math.abs(diff) % 1 === 0 ? String(Math.abs(diff)) : Math.abs(diff).toFixed(1);
              const improved = a.higherIsBetter ? diff >= 0 : diff <= 0;
              return (
                <div key={a.name} className="bg-white rounded-xl shadow-sm border border-[var(--dash-border)] p-6 flex flex-col relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-[var(--bot-cyan)]"></div>
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-display font-bold text-lg text-[var(--bot-navy)] uppercase pr-3 leading-tight">{a.name}</h3>
                    <div className="font-display font-bold text-3xl leading-none text-[var(--bot-cyan)] whitespace-nowrap">{fmtTrend(a, lastV)}</div>
                  </div>
                  <DashTrendSparkline values={a.values} range={a.range} idKey={a.name} />
                  <div className="flex justify-between text-[9px] font-bold tracking-wider text-[var(--dash-muted)] mt-1">
                    {timeline.map((t, i) => (
                      <span key={`${t}-${i}`} className={i === timeline.length - 1 ? "text-[var(--bot-cyan)]" : ""}>{t}</span>
                    ))}
                  </div>
                  <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-[var(--dash-muted)] mt-3">
                    <span>{fmtTrend(a, firstV)} · {timeline[0]}</span>
                    <span style={{ color: improved ? "#16A34A" : "#dc2626" }}>{diff >= 0 ? "▲" : "▼"} {magnitude} {improved ? "improvement" : "decline"}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        )}

        {/* Action Plan */}
        <div className="mt-12 bg-white rounded-xl shadow-sm border border-[var(--dash-border)] overflow-hidden">
          <div className="bg-[var(--dash-bg)] px-6 py-4 border-b border-[var(--dash-border)]">
            <h2 className="font-display font-bold text-2xl uppercase tracking-wider text-[var(--bot-navy)]">Action Plan Matrix</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--dash-border)]">
            <ActionCard
              num="01" title="Dietary Shifts" color="var(--bot-red)"
              text={copy["action.diet"]}
            />
            <ActionCard
              num="02" title="Supplementation" color="var(--bot-gold)"
              text={copy["action.supplement"]}
            />
            <ActionCard
              num="03" title="Retest Timeline" color="var(--bot-cyan)"
              text={copy["action.retest"]}
            />
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 py-6 border-t border-[var(--dash-border)] flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold uppercase tracking-widest text-[var(--dash-muted)]">
          <div className="flex items-center gap-3">
            <div className="bg-white rounded-lg px-3 py-2 flex items-center border border-[var(--dash-border)]">
              <img src={botLogo} alt="Brain Omega Test" className="h-6 object-contain" />
            </div>
            <div className="flex flex-col normal-case tracking-normal">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--bot-cyan)]">Brain Omega Test Dashboard</span>
              <span className="text-sm font-semibold text-[var(--bot-navy)]">{latest.patientId}</span>
            </div>
          </div>
          <div className="flex gap-6">
            <button onClick={() => window.print()} className="hover:text-[var(--bot-navy)] transition-colors">Download PDF</button>
          </div>
        </footer>

      </main>
    </div>
  );
}

function progressLabel(a: string, b: string): string {
  const [ya, ma] = a.split("-").map(Number);
  const [yb, mb] = b.split("-").map(Number);
  const months = (yb - ya) * 12 + (mb - ma);
  if (months < 1) return "Your Progress";
  const words = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen", "Twenty", "Twenty-One", "Twenty-Two", "Twenty-Three", "Twenty-Four"];
  const label = words[months] ?? String(months);
  return `${label} ${months === 1 ? "Month" : "Months"} of Progress`;
}

function isActiveRange(def: MarkerDef, value: number, r: { c: string }): boolean {
  const status = markerStatus(def, value);
  const colorName = status.color === "var(--bot-red)" ? "red" : status.color === "var(--bot-gold)" ? "gold" : "cyan";
  return r.c === colorName;
}

function DashTrendSparkline({ values, range, idKey }: { values: number[]; range?: { min: number; max: number; stops: [number, string][] }; idKey?: string }) {
  const w = 240, h = 60, pad = 8;
  const domMin = range ? range.min : Math.min(...values);
  const domMax = range ? range.max : Math.max(...values);
  const span = domMax - domMin || 1;
  const pts = values.map((v, i) => ({
    x: pad + (i / (values.length - 1)) * (w - pad * 2),
    y: h - pad - (Math.min(Math.max(v, domMin), domMax) - domMin) / span * (h - pad * 2),
  }));
  const line = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const stroke = "var(--bot-cyan)";
  const gid = `trendgrad-dash-${(idKey || "x").replace(/[^a-zA-Z0-9]/g, "")}`;
  const orderedStops = range ? [...range.stops].sort((a, b) => b[0] - a[0]) : [];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-16" preserveAspectRatio="none">
      {range && (
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            {orderedStops.map(([v, tone], i) => {
              const start = ((domMax - v) / span) * 100;
              const next = orderedStops[i + 1];
              const end = next ? ((domMax - next[0]) / span) * 100 : 100;
              const bandTone = next ? next[1] : tone;
              return [
                <stop key={`${i}a`} offset={`${start.toFixed(1)}%`} stopColor={trendTone[bandTone]} />,
                <stop key={`${i}b`} offset={`${end.toFixed(1)}%`} stopColor={trendTone[bandTone]} />,
              ];
            })}
          </linearGradient>
        </defs>
      )}
      {range && <rect x={0} y={0} width={w} height={h} fill={`url(#${gid})`} opacity={0.45} />}
      <path d={line} fill="none" stroke={stroke} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      {pts.map((p, i) => {
        const isLast = i === pts.length - 1;
        return <circle key={i} cx={p.x} cy={p.y} r={isLast ? 4 : 2.5} fill={isLast ? stroke : "white"} stroke={stroke} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />;
      })}
    </svg>
  );
}

function RangeBar({ score, height }: { score: number; height: string }) {
  const clamped = Math.max(0, Math.min(100, score));
  return (
    <div className="relative w-full">
      <div
        className={`w-full ${height} rounded-full`}
        style={{ background: "linear-gradient(90deg, var(--bot-red), var(--bot-gold), var(--bot-cyan))" }}
      />
      <div
        className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-white border-2 border-[var(--bot-navy)] shadow-md"
        style={{ left: `calc((100% - 0.875rem) * ${clamped / 100})` }}
      />
    </div>
  );
}

function KpiChip({ name, value, color }: { name: string, value: string, color: string }) {
  return (
    <div className="flex-shrink-0 flex items-center gap-3 bg-[var(--dash-bg)] border border-[var(--dash-border)] rounded-lg px-4 py-2 min-w-[160px]">
      <div className="w-2 h-8 rounded-full" style={{ backgroundColor: color }}></div>
      <div>
        <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--dash-muted)]">{name}</div>
        <div className="font-display font-bold text-xl leading-none text-[var(--bot-navy)]">{value}</div>
      </div>
    </div>
  );
}

interface MarkerTileProps {
  name: string;
  value: string;
  subtitle?: string;
  status: string;
  desc: string;
  interp: string;
  tip: string;
  color: string;
  ranges: { l: string; c: string; a?: boolean }[];
  pos?: number;
}

function MarkerTile({ name, value, subtitle, status, desc, interp, tip, color, ranges, pos }: MarkerTileProps) {
  const clampedPos = typeof pos === "number" ? Math.max(0, Math.min(100, pos)) : null;
  return (
    <div className="bg-white rounded-xl shadow-sm border border-[var(--dash-border)] p-6 flex flex-col relative overflow-hidden group hover:border-[var(--bot-navy)] transition-colors">
      <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: color }}></div>

      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-display font-bold text-xl text-[var(--bot-navy)] uppercase pr-4">{name}</h3>
          <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-gray-100" style={{ color }}>{status}</span>
        </div>
        <div className="text-right">
          <div className="font-display font-bold text-3xl leading-none" style={{ color }}>{value}</div>
          {subtitle && <div className="text-xs font-bold text-gray-400 mt-1">{subtitle}</div>}
        </div>
      </div>

      <div className="relative mb-2">
        <div className="flex items-center gap-1">
          {ranges.map((r, i) => {
            const bg = r.c === 'red' ? 'var(--bot-red)' : r.c === 'gold' ? 'var(--bot-gold)' : 'var(--bot-cyan)';
            return (
              <div
                key={i}
                className={`flex-1 rounded-full transition-all ${r.a ? 'h-3.5' : 'h-2.5'}`}
                style={{
                  backgroundColor: bg,
                  opacity: r.a ? 1 : 0.85,
                  boxShadow: r.a ? `0 0 0 2px white, 0 0 0 3.5px ${bg}` : 'none',
                }}
              ></div>
            )
          })}
        </div>
        {clampedPos !== null && (
          <div
            className="absolute top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white border-2 border-[var(--bot-navy)] shadow-md flex items-center justify-center overflow-hidden z-10"
            style={{ left: `calc((100% - 1.5rem) * ${clampedPos / 100})` }}
            title={`Your value: ${value}`}
          >
            <img src={botFavicon} alt="" className="w-4 h-4 object-contain" />
          </div>
        )}
      </div>
      <div className="flex justify-between text-[9px] font-bold uppercase tracking-widest text-[var(--dash-muted)] mb-6">
        {ranges.map((r, i) => <div key={i}>{r.l}</div>)}
      </div>

      <div className="space-y-4 mt-auto">
        <div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--dash-muted)] mb-1">Function</div>
          <p className="text-sm text-gray-700 leading-snug">{desc}</p>
        </div>
        <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
          <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--dash-muted)] mb-1">Analysis</div>
          <p className="text-sm text-[var(--bot-navy)] font-medium leading-snug mb-2">{interp}</p>
          <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--dash-muted)] mb-1 mt-3">Protocol</div>
          <p className="text-sm text-gray-700 leading-snug">{tip}</p>
        </div>
      </div>
    </div>
  );
}

function ActionCard({ num, title, text, color }: { num: string; title: string; text: string; color: string }) {
  return (
    <div className="p-6 md:p-8 flex flex-col h-full bg-white relative">
      <div className="absolute top-0 left-0 w-full h-1 md:w-1 md:h-full md:left-0 md:top-0" style={{ backgroundColor: color }}></div>
      <div className="font-display font-bold text-5xl opacity-20 mb-4" style={{ color }}>{num}</div>
      <h3 className="font-display font-bold text-2xl uppercase text-[var(--bot-navy)] mb-3">{title}</h3>
      <p className="text-[var(--dash-muted)] leading-relaxed text-sm">{text}</p>
    </div>
  );
}
