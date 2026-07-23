import { useEffect, useState } from "react";

export type LabResult = {
  id: number;
  patientId: string;
  patientName: string;
  collectedAt: string; // YYYY-MM-DD
  dha: number;
  epa: number;
  o3Index: number;
  aaEpa: number;
  o6O3: number;
  oleic: number;
};

export type MarkerKey = "dha" | "epa" | "o3Index" | "aaEpa" | "o6O3" | "oleic";

type Band = { label: string; color: string };

export type MarkerDef = {
  key: MarkerKey;
  name: string;
  copyKey: string;
  weight: number; // contribution to Brain Omega Score
  suffix: string;
  ratio?: boolean; // display as x:1
  higherIsBetter: boolean;
  // Value anchors mapped to sub-scores [0, 45, 80, 100].
  // Ascending for higherIsBetter, descending otherwise.
  anchors: [number, number, number, number];
  bands: { upTo: number | null; band: Band }[]; // evaluated in order vs value
  rangeLabels: { l: string; c: string; a?: boolean }[];
  trendRange: { min: number; max: number; stops: [number, string][] };
};

const RED = "var(--bot-red)";
const GOLD = "var(--bot-gold)";
const CYAN = "var(--bot-cyan)";

export const MARKERS: MarkerDef[] = [
  {
    key: "dha",
    name: "DHA",
    copyKey: "dha",
    weight: 0.56,
    suffix: "%",
    higherIsBetter: true,
    anchors: [1.5, 2.7, 4.5, 5.5],
    bands: [
      { upTo: 2.7, band: { label: "Low", color: RED } },
      { upTo: 4.5, band: { label: "Adequate", color: GOLD } },
      { upTo: null, band: { label: "Optimal", color: CYAN } },
    ],
    rangeLabels: [{ l: "<2.7", c: "red" }, { l: "2.7-4.5", c: "gold" }, { l: ">4.5", c: "cyan" }],
    trendRange: { min: 1.5, max: 5, stops: [[1.5, "poor"], [2.7, "fair"], [4.5, "good"], [5, "good"]] },
  },
  {
    key: "epa",
    name: "EPA",
    copyKey: "epa",
    weight: 0.1,
    suffix: "%",
    higherIsBetter: true,
    anchors: [0.3, 0.5, 1.5, 2.2],
    bands: [
      { upTo: 0.5, band: { label: "Low", color: RED } },
      { upTo: 1.5, band: { label: "Adequate", color: GOLD } },
      { upTo: null, band: { label: "Optimal", color: CYAN } },
    ],
    rangeLabels: [{ l: "<0.5", c: "red" }, { l: "0.5-1.5", c: "gold" }, { l: ">1.5", c: "cyan" }],
    trendRange: { min: 0.4, max: 2, stops: [[0.4, "poor"], [0.5, "fair"], [1.5, "good"], [2, "good"]] },
  },
  {
    key: "o3Index",
    name: "Omega-3 Index",
    copyKey: "o3index",
    weight: 0.1,
    suffix: "%",
    higherIsBetter: true,
    anchors: [2.5, 4, 8, 10],
    bands: [
      { upTo: 4, band: { label: "Low", color: RED } },
      { upTo: 6, band: { label: "Suboptimal", color: RED } },
      { upTo: 8, band: { label: "Moderate", color: GOLD } },
      { upTo: null, band: { label: "Optimal", color: CYAN } },
    ],
    rangeLabels: [{ l: "<4", c: "red" }, { l: "4-8", c: "gold" }, { l: ">8", c: "cyan" }],
    trendRange: { min: 3, max: 9, stops: [[3, "poor"], [4, "fair"], [8, "good"], [9, "good"]] },
  },
  {
    key: "aaEpa",
    name: "AA:EPA",
    copyKey: "aaepa",
    weight: 0.08,
    suffix: "",
    higherIsBetter: false,
    anchors: [25, 15, 3, 1.5],
    bands: [
      { upTo: 3, band: { label: "Optimal", color: CYAN } },
      { upTo: 15, band: { label: "Moderate", color: GOLD } },
      { upTo: null, band: { label: "High", color: RED } },
    ],
    rangeLabels: [{ l: "<3", c: "cyan" }, { l: "3-15", c: "gold" }, { l: ">15", c: "red" }],
    trendRange: { min: 2, max: 15, stops: [[2, "good"], [3, "fair"], [8, "poor"], [15, "poor"]] },
  },
  {
    key: "o6O3",
    name: "Omega-6 / Omega-3",
    copyKey: "o6o3",
    weight: 0.08,
    suffix: ":1",
    ratio: true,
    higherIsBetter: false,
    anchors: [12, 5, 4, 2.5],
    bands: [
      { upTo: 4, band: { label: "Optimal", color: CYAN } },
      { upTo: 5, band: { label: "Fair", color: GOLD } },
      { upTo: null, band: { label: "Suboptimal", color: RED } },
    ],
    rangeLabels: [{ l: ">5:1", c: "red" }, { l: "4:1-5:1", c: "gold" }, { l: "<4:1", c: "cyan" }],
    trendRange: { min: 3, max: 10, stops: [[3, "good"], [4, "fair"], [6, "poor"], [10, "poor"]] },
  },
  {
    key: "oleic",
    name: "Monounsaturated fatty acid – Oleic acid",
    copyKey: "oleic",
    weight: 0.08,
    suffix: "%",
    higherIsBetter: true,
    anchors: [10, 15, 20, 26],
    bands: [
      { upTo: 15, band: { label: "Low", color: RED } },
      { upTo: 25, band: { label: "Optimal", color: CYAN } },
      { upTo: null, band: { label: "High", color: GOLD } },
    ],
    rangeLabels: [{ l: "<15", c: "red" }, { l: "15-25", c: "cyan" }, { l: ">25", c: "gold" }],
    trendRange: { min: 14, max: 26, stops: [[14, "fair"], [15, "good"], [25, "good"], [26, "fair"]] },
  },
];

function clamp(n: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, n));
}

function lerp(v: number, v0: number, v1: number, s0: number, s1: number): number {
  if (v1 === v0) return s1;
  return s0 + ((v - v0) / (v1 - v0)) * (s1 - s0);
}

/** Map a raw value to a 0-100 sub-score using the marker's anchors. */
export function subScore(def: MarkerDef, value: number): number {
  const [a0, a1, a2, a3] = def.anchors;
  const scores = [0, 45, 80, 100];
  const asc = def.higherIsBetter;
  const inSeg = (v: number, lo: number, hi: number) => (asc ? v <= hi : v >= hi);
  let s: number;
  if (asc ? value <= a0 : value >= a0) s = 0;
  else if (inSeg(value, a0, a1)) s = lerp(value, a0, a1, scores[0], scores[1]);
  else if (inSeg(value, a1, a2)) s = lerp(value, a1, a2, scores[1], scores[2]);
  else if (inSeg(value, a2, a3)) s = lerp(value, a2, a3, scores[2], scores[3]);
  else s = 100;
  return Math.round(clamp(s, 0, 100));
}

export function markerStatus(def: MarkerDef, value: number): Band {
  for (const { upTo, band } of def.bands) {
    if (upTo === null || value < upTo) return band;
  }
  return def.bands[def.bands.length - 1].band;
}

export function boiScore(r: LabResult): number {
  const total = MARKERS.reduce(
    (sum, def) => sum + def.weight * subScore(def, r[def.key]),
    0,
  );
  return Math.round(total);
}

export type Tier = { label: string; color: string; bg: string };

export function scoreTier(score: number): Tier {
  if (score < 45) return { label: "Needs Work", color: RED, bg: "#FEE2E2" };
  if (score < 80) return { label: "Fair", color: GOLD, bg: "#FEF3C7" };
  return { label: "Optimal", color: CYAN, bg: "#CFFAFE" };
}

export function formatValue(def: MarkerDef, value: number): string {
  const v = Number.isInteger(value) ? String(value) : value.toFixed(1);
  return def.ratio ? `${v}:1` : `${v}${def.suffix}`;
}

/** Percent position across the marker tile range bar. */
export function markerPos(def: MarkerDef, value: number): number {
  const { min, max } = def.trendRange;
  const pct = clamp(((value - min) / (max - min)) * 100, 3, 97);
  return Math.round(pct);
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function shortDate(iso: string): string {
  const [y, m] = iso.split("-").map(Number);
  return `${MONTHS[(m ?? 1) - 1]} '${String(y).slice(2)}`;
}

export function mdyDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${m}/${d}/${y}`;
}

export const DEMO_PATIENT_ID = "SM-1001";

export const demoResults: LabResult[] = [
  { id: 1, patientId: DEMO_PATIENT_ID, patientName: "Sarah Mitchell", collectedAt: "2024-08-12", dha: 1.9, epa: 0.6, o3Index: 3.8, aaEpa: 14.2, o6O3: 8.9, oleic: 18.0 },
  { id: 2, patientId: DEMO_PATIENT_ID, patientName: "Sarah Mitchell", collectedAt: "2025-01-20", dha: 2.3, epa: 0.8, o3Index: 4.3, aaEpa: 11.5, o6O3: 7.6, oleic: 19.5 },
  { id: 3, patientId: DEMO_PATIENT_ID, patientName: "Sarah Mitchell", collectedAt: "2025-08-04", dha: 2.7, epa: 0.95, o3Index: 4.8, aaEpa: 9.8, o6O3: 6.6, oleic: 21.0 },
  { id: 4, patientId: DEMO_PATIENT_ID, patientName: "Sarah Mitchell", collectedAt: "2026-04-15", dha: 3.1, epa: 1.1, o3Index: 5.2, aaEpa: 8.4, o6O3: 5.9, oleic: 22.0 },
];

export function useLabResults(patientId: string): {
  results: LabResult[];
  loading: boolean;
  live: boolean;
} {
  const [results, setResults] = useState<LabResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [live, setLive] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/lab-results?patientId=${encodeURIComponent(patientId)}`)
      .then((r) => (r.ok ? r.json() : []))
      .then((rows: LabResult[]) => {
        if (cancelled) return;
        if (Array.isArray(rows) && rows.length > 0) {
          setResults(rows);
          setLive(true);
        } else {
          setResults(demoResults);
        }
      })
      .catch(() => {
        if (!cancelled) setResults(demoResults);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [patientId]);

  return { results, loading, live };
}
