import { PhraseGaugeBase } from './PhraseGaugeBase';

export function PhraseMeasureManageMaster() {
  return (
    <PhraseGaugeBase
      phrase={<>Measure it. Manage it. <span className="text-[var(--bot-red)]">Master your brain health.</span></>}
      accent="Your Brain Omega Index is the starting line — retesting shows how far you've come."
    />
  );
}
