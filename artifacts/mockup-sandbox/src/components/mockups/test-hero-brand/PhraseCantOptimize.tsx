import { PhraseGaugeBase } from './PhraseGaugeBase';

export function PhraseCantOptimize() {
  return (
    <PhraseGaugeBase
      phrase={<>You can't optimize <span className="text-[var(--bot-red)]">what you don't measure.</span></>}
      accent="Measure, manage, and optimize your brain — starting with one simple test."
    />
  );
}
