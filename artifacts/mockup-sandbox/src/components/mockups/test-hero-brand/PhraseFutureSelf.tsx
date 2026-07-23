import { PhraseGaugeBase } from './PhraseGaugeBase';

export function PhraseFutureSelf() {
  return (
    <PhraseGaugeBase
      phrase={<>The brain you have at 80 <span className="text-[var(--bot-red)]">starts with what you do today.</span></>}
      accent="Know your baseline now — and watch your score improve with every retest."
    />
  );
}
