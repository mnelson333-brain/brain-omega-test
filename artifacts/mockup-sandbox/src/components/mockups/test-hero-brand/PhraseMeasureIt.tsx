import { PhraseGaugeBase } from './PhraseGaugeBase';

export function PhraseMeasureIt() {
  return (
    <PhraseGaugeBase
      phrase={<>You can't improve what you've <span className="text-[var(--bot-gold)]">never measured.</span></>}
      accent="Most people guess at their omega-3 levels. You don't have to."
    />
  );
}
