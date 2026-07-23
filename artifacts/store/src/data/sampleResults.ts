export type Tier = "Needs Work" | "Fair" | "Optimal";

export interface AnalyteResult {
  name: string;
  value: string;
  band: string;
  color: string;
  pos: number;
}

export interface TestResult {
  date: string;
  score: number;
  analytes: AnalyteResult[];
}

export interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  age: number;
  initials: string;
  accent: string;
  history: TestResult[];
}

export const CYAN = "#00AEEF";
export const AMBER = "#FDBA16";
export const RED = "#E61E26";

export function tierFor(score: number): Tier {
  if (score >= 80) return "Optimal";
  if (score >= 45) return "Fair";
  return "Needs Work";
}

export function tierColor(score: number): string {
  if (score >= 80) return CYAN;
  if (score >= 45) return AMBER;
  return RED;
}

export const ANALYTE_NAMES = [
  "DHA",
  "EPA",
  "Omega 3 Index",
  "AA/EPA",
  "Omega 6/Omega 3",
  "Oleic Acid",
  "Brain Omega Index",
] as const;

function analytes(
  score: number,
  dha: number,
  epa: number,
  o3: number,
  aaepa: string,
  o6o3: string,
  oleic: number,
  positions: [number, number, number, number, number, number],
): AnalyteResult[] {
  const bandFor = (pos: number) =>
    pos >= 80 ? "Optimal" : pos >= 45 ? "Fair" : "Needs Work";
  const colorFor = (pos: number) =>
    pos >= 80 ? CYAN : pos >= 45 ? AMBER : RED;
  const vals = [`${dha.toFixed(1)}%`, `${epa.toFixed(1)}%`, `${o3.toFixed(1)}%`, aaepa, o6o3, `${oleic.toFixed(1)}%`, `${score}`];
  const allPositions = [...positions, score];
  return ANALYTE_NAMES.map((name, i) => ({
    name,
    value: vals[i],
    band: bandFor(allPositions[i]),
    color: colorFor(allPositions[i]),
    pos: allPositions[i],
  }));
}

export const FAMILY: FamilyMember[] = [
  {
    id: "you",
    name: "Jordan M.",
    relation: "You",
    age: 42,
    initials: "JM",
    accent: CYAN,
    history: [
      { date: "Oct 2025", score: 58, analytes: analytes(58, 3.4, 0.8, 5.1, "14:1", "6.2:1", 17.8, [52, 40, 50, 44, 48, 46]) },
      { date: "Jan 2026", score: 67, analytes: analytes(67, 3.9, 1.0, 5.9, "9:1", "5.1:1", 16.9, [63, 52, 60, 58, 60, 58]) },
      { date: "Apr 2026", score: 76, analytes: analytes(76, 4.4, 1.1, 6.6, "5:1", "4.4:1", 16.1, [74, 60, 70, 72, 68, 70]) },
      { date: "Jul 2026", score: 84, analytes: analytes(84, 4.8, 1.3, 7.4, "3:1", "3.8:1", 15.4, [85, 70, 80, 84, 80, 82]) },
    ],
  },
  {
    id: "partner",
    name: "Sam M.",
    relation: "Partner",
    age: 40,
    initials: "SM",
    accent: AMBER,
    history: [
      { date: "Jan 2026", score: 49, analytes: analytes(49, 3.0, 0.7, 4.5, "16:1", "7.0:1", 18.4, [42, 36, 40, 38, 40, 38]) },
      { date: "Apr 2026", score: 61, analytes: analytes(61, 3.6, 0.9, 5.4, "10:1", "5.6:1", 17.2, [56, 48, 54, 52, 54, 55]) },
      { date: "Jul 2026", score: 70, analytes: analytes(70, 4.1, 1.0, 6.1, "7:1", "4.8:1", 16.4, [66, 55, 63, 64, 62, 64]) },
    ],
  },
  {
    id: "dad",
    name: "Robert M.",
    relation: "Father",
    age: 71,
    initials: "RM",
    accent: RED,
    history: [
      { date: "Apr 2026", score: 38, analytes: analytes(38, 2.6, 0.5, 3.8, "21:1", "8.4:1", 19.1, [30, 24, 28, 26, 30, 28]) },
      { date: "Jul 2026", score: 52, analytes: analytes(52, 3.2, 0.7, 4.8, "13:1", "6.4:1", 17.9, [46, 38, 44, 42, 44, 45]) },
    ],
  },
  {
    id: "teen",
    name: "Riley M.",
    relation: "Daughter",
    age: 17,
    initials: "RiM",
    accent: CYAN,
    history: [
      { date: "Jul 2026", score: 72, analytes: analytes(72, 4.2, 1.0, 6.3, "6:1", "4.6:1", 16.2, [70, 58, 66, 68, 66, 66]) },
    ],
  },
];

export const YOU = FAMILY[0];
export const LATEST = YOU.history[YOU.history.length - 1];
