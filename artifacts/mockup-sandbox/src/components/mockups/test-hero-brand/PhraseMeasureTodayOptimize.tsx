import { PhraseGaugeBase } from './PhraseGaugeBase';

export function PhraseMeasureTodayOptimize() {
  return (
    <PhraseGaugeBase
      phrase={<>Measure today. <span className="text-[var(--bot-gold)]">Optimize for tomorrow.</span></>}
      accent="Manage your brain health with a number you can actually move."
    />
  );
}
