import React from "react";
import { ArrowRight, Beaker } from "lucide-react";
import "./_group.css";

const timeline = ["Aug '24", "Jan '25", "Aug '25", "Apr '26"];

const markers = [
  {
    id: "o3index",
    name: "Omega-3 Index",
    desc: "Primary cardiovascular risk marker",
    values: [3.8, 4.6, 5.0, 5.2],
    min: 0,
    max: 12,
    unit: "%",
    zones: [
      { label: "Optimal (>8%)", min: 8, max: 12, color: "var(--bot-cyan)" },
      { label: "Intermediate (4-8%)", min: 4, max: 8, color: "var(--bot-gold)" },
      { label: "High Risk (<4%)", min: 0, max: 4, color: "var(--bot-red)" },
    ],
    deltaLabel: "+1.4% Since Baseline",
    projectionTo: 8,
    interpretation:
      "You climbed out of high-risk into intermediate. You're consistently progressing—next milestone is breaking 8%.",
  },
  {
    id: "aaepa",
    name: "AA / EPA Ratio",
    desc: "Balance of pro- vs anti-inflammatory markers",
    values: [14.2, 11.5, 9.6, 8.4],
    min: 0,
    max: 25,
    unit: "",
    zones: [
      { label: "Optimal (<3)", min: 0, max: 3, color: "var(--bot-cyan)" },
      { label: "Moderate (3-15)", min: 3, max: 15, color: "var(--bot-gold)" },
      { label: "High (>15)", min: 15, max: 25, color: "var(--bot-red)" },
    ],
    deltaLabel: "−5.8 Since Baseline",
    interpretation:
      "Cut nearly in half (−5.8). Phenomenal reduction in silent inflammation.",
  },
  {
    id: "dha",
    name: "DHA",
    desc: "Primary structural component of the brain",
    values: [2.4, 2.9, 3.0, 3.1],
    min: 0,
    max: 8,
    unit: "%",
    zones: [
      { label: "Optimal (4.5-8%)", min: 4.5, max: 8, color: "var(--bot-cyan)" },
      { label: "Adequate (2.7-4.5%)", min: 2.7, max: 4.5, color: "var(--bot-gold)" },
      { label: "Low (<2.7%)", min: 0, max: 2.7, color: "var(--bot-red)" },
    ],
    deltaLabel: "+0.7% Since Baseline",
    interpretation:
      "DHA improved significantly after baseline and stabilized in the adequate zone.",
  },
  {
    id: "epa",
    name: "EPA",
    desc: "Reduces cellular inflammation",
    values: [0.6, 0.9, 1.0, 1.1],
    min: 0,
    max: 3,
    unit: "%",
    zones: [
      { label: "Optimal (1.5-3%)", min: 1.5, max: 3, color: "var(--bot-cyan)" },
      { label: "Adequate (0.5-1.5%)", min: 0.5, max: 1.5, color: "var(--bot-gold)" },
      { label: "Low (<0.5%)", min: 0, max: 0.5, color: "var(--bot-red)" },
    ],
    deltaLabel: "+0.5% Since Baseline",
    interpretation: "Excellent steady progress; reflects daily adherence.",
  },
  {
    id: "o3o6",
    name: "Omega-3 / Omega-6",
    desc: "Overall balance between O3 and O6",
    values: [0.13, 0.16, 0.16, 0.17],
    displayValues: ["1:7.7", "1:6.2", "1:6.2", "1:5.9"],
    min: 0,
    max: 0.5,
    unit: "",
    zones: [
      { label: "Optimal (>0.25)", min: 0.25, max: 0.5, color: "var(--bot-cyan)" },
      { label: "Acceptable (0.20-0.25)", min: 0.2, max: 0.25, color: "var(--bot-gold)" },
      { label: "Poor (<0.20)", min: 0, max: 0.2, color: "var(--bot-red)" },
    ],
    deltaLabel: "1:7.7 → 1:5.9",
    interpretation: "Slow but steady as seed oils are displaced.",
  },
  {
    id: "oleic",
    name: "Oleic Acid",
    desc: "Promotes cardiovascular health",
    values: [19.5, 21.2, 23.0, 22.0],
    min: 0,
    max: 35,
    unit: "%",
    zones: [
      { label: "High (25-35%)", min: 25, max: 35, color: "var(--bot-cyan)" },
      { label: "Adequate (15-25%)", min: 15, max: 25, color: "var(--bot-gold)" },
      { label: "Low (<15%)", min: 0, max: 15, color: "var(--bot-red)" },
    ],
    deltaLabel: "+2.5% Since Baseline",
    interpretation: "Healthy fluctuation within the protective range.",
  },
];

export function Report() {
  return (
    <div className="trend-graph-slope min-h-screen">
      {/* Header */}
      <header className="bg-white border-b border-[var(--bot-border)] px-6 md:px-12 py-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 sticky top-0 z-50">
        <div className="flex items-center gap-6">
          <img
            src="/__mockup/images/brand-bot-logo.png"
            alt="Brain Omega Test"
            className="h-8 md:h-10 object-contain"
          />
          <div className="h-8 w-px bg-[var(--bot-border)] hidden md:block"></div>
          <div className="hidden md:block">
            <h1 className="font-display font-bold uppercase text-[var(--bot-navy)] tracking-wider text-xl leading-none">
              Brain Omega Test
            </h1>
            <div className="text-xs text-[var(--bot-slate)] uppercase tracking-widest font-bold mt-1">
              Sarah Mitchell
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-[var(--bot-slate)]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--bot-cyan)]"></span>
            Optimal
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--bot-gold)]"></span>
            Intermediate
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--bot-red)]"></span>
            High Risk
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 md:px-12 py-12 md:py-20">
        {/* Intro */}
        <div className="mb-16 max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-widest text-[var(--bot-red)] mb-4">
            Progress Report
          </p>
          <h2 className="font-display font-bold text-5xl md:text-7xl text-[var(--bot-navy)] uppercase tracking-tight mb-6">
            18 Months of <br />Upward Trajectory
          </h2>
          <p className="text-xl md:text-2xl text-[var(--bot-slate)] leading-relaxed">
            Your Omega-3 Index has climbed out of the high-risk zone solidly into
            intermediate territory. With a dramatic drop in inflammation (AA/EPA
            ratio down by 5.8), your dietary changes are working. The next
            milestone is breaking 8%.
          </p>
        </div>

        {/* All markers, large, with gradient charts */}
        <div className="mb-16">
          <h3 className="font-display font-bold text-4xl md:text-5xl text-[var(--bot-navy)] uppercase tracking-tight mb-4">
            Every Marker, In Detail
          </h3>
          <p className="text-lg text-[var(--bot-slate)] mb-10 pb-6 border-b border-[var(--bot-border)]">
            The full trajectory of each biomarker across all four tests (Aug '24
            to Apr '26).
          </p>

          <div className="space-y-8">
            {markers.map((m) => (
              <BigMarker key={m.id} {...m} />
            ))}
          </div>
        </div>

        {/* Testing velocity band */}
        <div className="bg-[var(--bot-navy)] text-white rounded-3xl p-8 md:p-10 mb-16 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--bot-gold)] mb-2">
              Testing Velocity
            </div>
            <div className="font-display font-bold text-5xl flex items-end gap-3">
              ~6 <span className="text-2xl mb-1">mo</span>
              <span className="text-sm font-bold text-[#94A3B8] uppercase tracking-wider mb-2">
                Avg between tests
              </span>
            </div>
          </div>
          <p className="text-sm text-[#94A3B8] leading-relaxed max-w-sm">
            Excellent testing cadence. Six months allows red blood cell turnover
            to accurately reflect dietary lipid shifts.
          </p>
        </div>

        {/* Next Steps CTA */}
        <div className="bg-white rounded-3xl p-8 md:p-12 border border-[var(--bot-border)] shadow-sm relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="font-display font-bold text-3xl text-[var(--bot-navy)] uppercase tracking-tight mb-2">
              Keep the momentum
            </h2>
            <p className="text-[var(--bot-slate)]">
              Next recommended test window: Oct 2026
            </p>
          </div>
          <button className="bg-[var(--bot-red)] text-white rounded-xl py-4 px-8 font-bold uppercase tracking-wider hover:bg-[#C51A22] transition-colors flex items-center gap-3 shrink-0">
            Order Retest Kit <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[var(--bot-navy)] text-[#94A3B8] py-12 px-6 md:px-12 mt-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest">
            <Beaker className="w-5 h-5 text-[var(--bot-cyan)]" />
            <span>Analyzed by Helix Lipid Labs via GC-MS</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function BigMarker({
  id,
  name,
  desc,
  values,
  displayValues,
  min,
  max,
  unit,
  zones,
  deltaLabel,
  interpretation,
  projectionTo,
}: any) {
  const lastVal = values[values.length - 1];
  const lastZone =
    zones.find((z: any) => lastVal >= z.min && lastVal <= z.max) || zones[0];
  const color = lastZone.color;
  const statusLabel = lastZone.label.replace(/\s*\(.*\)/, "");
  const bigValue = displayValues
    ? displayValues[displayValues.length - 1]
    : lastVal;

  return (
    <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-[var(--bot-border)]">
      <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">
        <div className="lg:w-1/3">
          <div className="text-xs font-bold uppercase tracking-widest text-[var(--bot-slate)] mb-2">
            {desc}
          </div>
          <h3 className="font-display font-bold text-4xl text-[var(--bot-navy)] uppercase mb-6 leading-none">
            {name}
          </h3>

          <div
            className="text-[5rem] font-display font-bold leading-none mb-5 tracking-tighter"
            style={{ color }}
          >
            {bigValue}
            {unit && <span className="text-4xl ml-1">{unit}</span>}
          </div>

          <div className="flex items-center gap-3 mb-6 flex-wrap">
            <span
              className="flex items-center px-3 py-1.5 font-bold text-sm rounded-lg uppercase tracking-wider border"
              style={{ color, borderColor: color }}
            >
              {deltaLabel}
            </span>
            <span
              className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider"
              style={{ color }}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: color }}
              ></span>
              {statusLabel}
            </span>
          </div>

          <p className="text-[var(--bot-slate)] leading-relaxed font-medium">
            {interpretation}
          </p>
        </div>

        <div className="lg:w-2/3 w-full h-[360px] md:h-[440px]">
          <MarkerChart
            id={id}
            values={values}
            displayValues={displayValues}
            min={min}
            max={max}
            zones={zones}
            unit={unit}
            color={color}
            projectionTo={projectionTo}
          />
        </div>
      </div>
    </div>
  );
}

function MarkerChart({
  id,
  values,
  displayValues,
  min,
  max,
  zones,
  unit,
  color,
  projectionTo,
}: any) {
  const width = 800;
  const height = 450;
  const paddingX = 60;
  const paddingY = 44;
  const graphW = width - paddingX * 2;
  const graphH = height - paddingY * 2;
  const hasProjection = projectionTo != null;
  const rightPad = hasProjection ? 120 : 24;

  const getY = (val: number) => {
    const pct = (val - min) / (max - min);
    return paddingY + graphH - pct * graphH;
  };
  const getX = (idx: number) => paddingX + (idx / (values.length - 1)) * graphW;

  const linePath = values
    .map((v: number, i: number) => `${i === 0 ? "M" : "L"} ${getX(i)} ${getY(v)}`)
    .join(" ");
  const areaPath = `${linePath} L ${getX(values.length - 1)} ${getY(
    min
  )} L ${getX(0)} ${getY(min)} Z`;

  const lastVal = values[values.length - 1];
  const lastIdx = values.length - 1;
  const gid = `grad-${id}`;

  const projectedX = paddingX + graphW + 100;
  const projectedY = hasProjection ? getY(projectionTo) : 0;

  const label = (i: number) =>
    displayValues ? displayValues[i] : `${values[i]}${unit}`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-full overflow-visible"
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" style={{ stopColor: color, stopOpacity: 0.35 }} />
          <stop offset="100%" style={{ stopColor: color, stopOpacity: 0 }} />
        </linearGradient>
      </defs>

      {/* Zone bands + labels */}
      {zones.map((z: any, i: number) => {
        const yTop = Math.max(paddingY, getY(z.max));
        const yBot = Math.min(height - paddingY, getY(z.min));
        return (
          <g key={i}>
            <rect
              x={paddingX}
              y={yTop}
              width={graphW + rightPad}
              height={Math.max(0, yBot - yTop)}
              fill={z.color}
              opacity="0.04"
            />
            {z.min > min && (
              <line
                x1={paddingX}
                y1={yBot}
                x2={paddingX + graphW + rightPad}
                y2={yBot}
                stroke={z.color}
                strokeWidth="1"
                opacity="0.3"
              />
            )}
            <text
              x={paddingX + 10}
              y={yTop + 18}
              fill={z.color}
              fontSize="12"
              fontFamily="Archivo Narrow"
              fontWeight="700"
              letterSpacing="0.05em"
              className="uppercase"
            >
              {z.label}
            </text>
          </g>
        );
      })}

      {/* Baseline axis */}
      <line
        x1={paddingX}
        y1={getY(min)}
        x2={paddingX + graphW + rightPad}
        y2={getY(min)}
        stroke="var(--bot-border)"
        strokeWidth="2"
      />

      {/* Projection (hero only) */}
      {hasProjection && (
        <>
          <path
            d={`M ${getX(lastIdx)} ${getY(lastVal)} Q ${getX(lastIdx) + 50} ${getY(
              lastVal
            )}, ${projectedX} ${projectedY}`}
            fill="none"
            stroke="var(--bot-slate)"
            strokeWidth="2"
            strokeDasharray="4 6"
            opacity="0.4"
          />
          <circle
            cx={projectedX}
            cy={projectedY}
            r="4"
            fill="white"
            stroke="var(--bot-slate)"
            strokeWidth="2"
            opacity="0.5"
          />
          <text
            x={projectedX + 8}
            y={projectedY + 4}
            fill="var(--bot-slate)"
            fontSize="12"
            fontFamily="Archivo Narrow"
            fontWeight="700"
            opacity="0.7"
          >
            {projectionTo}
            {unit} TARGET
          </text>
        </>
      )}

      {/* Gradient area */}
      <path d={areaPath} fill={`url(#${gid})`} stroke="none" />

      {/* Main line */}
      <path
        d={linePath}
        fill="none"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Points */}
      {values.map((v: number, i: number) => {
        const isLast = i === lastIdx;
        return (
          <g key={i}>
            <line
              x1={getX(i)}
              y1={getY(min)}
              x2={getX(i)}
              y2={getY(v) + 14}
              stroke="var(--bot-border)"
              strokeWidth="1"
              strokeDasharray="2 4"
            />
            {isLast && (
              <circle
                cx={getX(i)}
                cy={getY(v)}
                r="12"
                fill="none"
                stroke={color}
                strokeWidth="2"
                opacity="0.3"
              />
            )}
            <circle
              cx={getX(i)}
              cy={getY(v)}
              r={isLast ? "8" : "5"}
              fill={isLast ? color : "white"}
              stroke={isLast ? "white" : color}
              strokeWidth="3"
            />
            <text
              x={getX(i)}
              y={getY(v) - (isLast ? 22 : 16)}
              textAnchor="middle"
              fill={isLast ? color : "var(--bot-navy)"}
              fontSize={isLast ? "24" : "16"}
              fontFamily="Archivo Narrow"
              fontWeight="700"
            >
              {label(i)}
            </text>
            <text
              x={getX(i)}
              y={height - 12}
              textAnchor="middle"
              fill="var(--bot-slate)"
              fontSize="14"
              fontFamily="Figtree"
              fontWeight="700"
              className="uppercase tracking-widest"
            >
              {timeline[i]}
            </text>
          </g>
        );
      })}

      {/* Current marker */}
      <text
        x={getX(lastIdx)}
        y={getY(lastVal) + 40}
        textAnchor="middle"
        fill={color}
        fontSize="11"
        fontFamily="Figtree"
        fontWeight="800"
        className="uppercase tracking-widest"
      >
        Current
      </text>
    </svg>
  );
}
