import { useEffect, useState } from "react";

export const copyDefaults: Record<string, string> = {
  "score.headline": "Good Start — Meaningful Room to Improve",
  "score.summary":
    "A single 0–100 measure that combines six fatty-acid markers into one picture of how well your profile supports your brain. You're on the right track, but significant gaps remain — focus on your lowest-scoring components, then retest in 3–4 months.",
  "synthesis.quote":
    "\"Your brain omega health is currently in the suboptimal range.\"",
  "synthesis.body":
    "Your overall omega-3 levels (specifically EPA and DHA) are below the cardioprotective and neuroprotective optimal range. This slight deficiency is contributing to an elevated inflammatory ratio (AA/EPA). While your Oleic Acid levels are adequate, focusing on increasing direct sources of EPA and DHA will help lower systemic inflammation and support long-term cognitive health.",
  "marker.boi.desc":
    "Composite 0–100 score combining all six fatty-acid biomarkers, weighted by brain impact.",
  "marker.boi.interp":
    "Fair — up 25 points since your first test, but below the optimal range of 80+.",
  "marker.boi.tip":
    "Improve your lowest-scoring components (Omega-3 Index, AA:EPA) to lift the overall score.",
  "marker.dha.desc": "Primary structural component of the brain and retina.",
  "marker.dha.interp":
    "Adequate baseline, but missing protective benefits of >4.5%.",
  "marker.dha.tip": "Obtain from marine sources; plant ALA converts poorly.",
  "marker.epa.desc":
    "Crucial for reducing inflammation and mood regulation.",
  "marker.epa.interp":
    "Adequate. Pushing >1.5% provides robust mood support.",
  "marker.epa.tip": "Responds rapidly to EPA-dominant omega-3 supplements.",
  "marker.o3index.desc":
    "Share of EPA + DHA in red blood cell membranes; the core status metric.",
  "marker.o3index.interp":
    "Below the 8% neuro- and cardioprotective target — the primary gap to close.",
  "marker.o3index.tip":
    "Raise combined EPA + DHA intake; RBC membranes turn over ~120 days before retest.",
  "marker.aaepa.desc":
    "Balance of pro-inflammatory vs anti-inflammatory.",
  "marker.aaepa.interp":
    "Moderate silent cellular inflammation; favors pro-inflammatory pathways.",
  "marker.aaepa.tip":
    "Decrease grain-fed meat/seed oils, increase marine EPA.",
  "marker.o6o3.desc": "Overall balance between Omega-6 and Omega-3.",
  "marker.o6o3.interp":
    "Nearly six times more Omega-6 than Omega-3, promoting inflammation.",
  "marker.o6o3.tip":
    "Severely limit ultra-processed foods and industrial seed oils.",
  "marker.oleic.desc":
    "Omega-9 fatty acid promoting cardiovascular health.",
  "marker.oleic.interp":
    "Perfect adequate/optimal range for monounsaturated fats.",
  "marker.oleic.tip":
    "Maintain via extra virgin olive oil, avocados, macadamia nuts.",
  "action.diet":
    "Consume cold-water fatty fish (salmon, sardines, herring) 3–4 times per week. Dramatically reduce intake of industrial seed oils (soybean, corn) commonly found in packaged foods to improve your ratios.",
  "action.supplement":
    "Consider taking a high-quality, third-party tested Omega-3 supplement providing a combined total of at least 2,000mg (2g) of EPA + DHA daily, taken with a fat-containing meal for absorption.",
  "action.retest":
    "Red blood cell membranes take approximately 120 days to fully turn over. Implement these changes consistently and retest in 4 months (August 2026) to verify improvement.",
};

export const copyLabels: Record<string, string> = {
  "score.headline": "Score card — headline",
  "score.summary": "Score card — summary paragraph",
  "synthesis.quote": "Clinical synthesis — quote",
  "synthesis.body": "Clinical synthesis — paragraph",
  "marker.boi.desc": "Brain Omega Index — description",
  "marker.boi.interp": "Brain Omega Index — interpretation",
  "marker.boi.tip": "Brain Omega Index — tip",
  "marker.dha.desc": "DHA — description",
  "marker.dha.interp": "DHA — interpretation",
  "marker.dha.tip": "DHA — tip",
  "marker.epa.desc": "EPA — description",
  "marker.epa.interp": "EPA — interpretation",
  "marker.epa.tip": "EPA — tip",
  "marker.o3index.desc": "Omega-3 Index — description",
  "marker.o3index.interp": "Omega-3 Index — interpretation",
  "marker.o3index.tip": "Omega-3 Index — tip",
  "marker.aaepa.desc": "AA:EPA — description",
  "marker.aaepa.interp": "AA:EPA — interpretation",
  "marker.aaepa.tip": "AA:EPA — tip",
  "marker.o6o3.desc": "Omega-6 / Omega-3 — description",
  "marker.o6o3.interp": "Omega-6 / Omega-3 — interpretation",
  "marker.o6o3.tip": "Omega-6 / Omega-3 — tip",
  "marker.oleic.desc": "Oleic acid — description",
  "marker.oleic.interp": "Oleic acid — interpretation",
  "marker.oleic.tip": "Oleic acid — tip",
  "action.diet": "Action plan 01 — Dietary Shifts",
  "action.supplement": "Action plan 02 — Supplementation",
  "action.retest": "Action plan 03 — Retest Timeline",
};

export function useReportCopy(): Record<string, string> {
  const [copy, setCopy] = useState<Record<string, string>>(copyDefaults);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/report-copy")
      .then((r) => (r.ok ? r.json() : []))
      .then((rows: { key: string; value: string }[]) => {
        if (cancelled || !Array.isArray(rows) || rows.length === 0) return;
        const overrides: Record<string, string> = {};
        for (const row of rows) overrides[row.key] = row.value;
        setCopy({ ...copyDefaults, ...overrides });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  return copy;
}
