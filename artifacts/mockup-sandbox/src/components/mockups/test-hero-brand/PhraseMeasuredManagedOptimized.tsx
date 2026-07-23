import { PhraseGaugeBase } from './PhraseGaugeBase';

export function PhraseMeasuredManagedOptimized() {
  return (
    <PhraseGaugeBase
      phrase={<>Your brain, measured. Your health, managed. <span className="text-[var(--bot-cyan)]">Your future, optimized.</span></>}
      accent="Six biomarkers distilled into one clear score."
    />
  );
}
