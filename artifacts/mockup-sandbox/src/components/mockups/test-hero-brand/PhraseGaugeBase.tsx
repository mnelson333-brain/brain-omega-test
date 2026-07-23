import './_group.css';

export function PhraseGaugeBase({ phrase, accent }: { phrase: React.ReactNode; accent?: string }) {
  return (
    <div className="thb-root">
      <section className="min-h-[100dvh] bg-white text-[#1D2939] overflow-hidden relative flex flex-col font-sans">
        <div className="flex-1 relative flex flex-col items-center justify-center p-8 lg:p-12 overflow-hidden bg-white">
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage: 'linear-gradient(#1D2939 1px, transparent 1px), linear-gradient(90deg, #1D2939 1px, transparent 1px)',
              backgroundSize: '40px 40px'
            }}
          />
          <div
            className="absolute left-0 top-0 bottom-0 w-2 pointer-events-none"
            style={{ background: 'linear-gradient(180deg, #00AEEF 0%, #FDBA16 50%, #E61E26 100%)' }}
          />
          <div className="absolute inset-6 border border-slate-200 rounded-2xl pointer-events-none" />
          <div className="absolute top-6 left-6 w-8 h-8 border-t-[3px] border-l-[3px] border-[var(--bot-cyan)] rounded-tl-2xl pointer-events-none" />
          <div className="absolute top-6 right-6 w-8 h-8 border-t-[3px] border-r-[3px] border-[var(--bot-gold)] rounded-tr-2xl pointer-events-none" />
          <div className="absolute bottom-6 left-6 w-8 h-8 border-b-[3px] border-l-[3px] border-[var(--bot-red)] rounded-bl-2xl pointer-events-none" />
          <div className="absolute bottom-6 right-6 w-8 h-8 border-b-[3px] border-r-[3px] border-[#1D2939] rounded-br-2xl pointer-events-none" />

          {/* Phrase above the gauge */}
          <div className="relative z-10 max-w-2xl text-center mt-6 mb-2 px-8">
            <h2 className="font-display font-bold text-4xl lg:text-5xl leading-tight text-[#1D2939]">
              {phrase}
            </h2>
            {accent && (
              <p className="text-sm font-medium text-slate-500 mt-3">{accent}</p>
            )}
          </div>

          {/* Central Gauge UI */}
          <div className="relative z-10 w-full max-w-[520px] aspect-square flex items-center justify-center">
            <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full drop-shadow-sm">
              <defs>
                <linearGradient id="score-gradient-phrase" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#E61E26" />
                  <stop offset="45%" stopColor="#FDBA16" />
                  <stop offset="100%" stopColor="#00AEEF" />
                </linearGradient>
              </defs>
              <circle
                cx="200" cy="200" r="160"
                fill="none"
                stroke="#F1F5F9"
                strokeWidth="20"
                strokeDasharray="753 1005"
                strokeDashoffset="-126"
                transform="rotate(90 200 200)"
                strokeLinecap="round"
              />
              <circle
                cx="200" cy="200" r="160"
                fill="none"
                stroke="url(#score-gradient-phrase)"
                strokeWidth="24"
                strokeDasharray="617 1005"
                strokeDashoffset="-126"
                transform="rotate(90 200 200)"
                strokeLinecap="round"
                style={{ filter: 'saturate(1.25)' }}
              />
              <g opacity="1">
                {[...Array(40)].map((_, i) => {
                  const tickAngle = (i * 6.75) - 225;
                  if (tickAngle > 45) return null;
                  return (
                    <line
                      key={i}
                      x1="200" y1="20" x2="200" y2="30"
                      stroke="#CBD5E1" strokeWidth="2"
                      transform={`rotate(${tickAngle} 200 200)`}
                    />
                  );
                })}
              </g>
            </svg>

            <div className="relative z-10 flex flex-col items-center justify-center text-center bg-white w-56 h-56 rounded-full shadow-[0_8px_40px_rgba(0,174,239,0.2)] border-[3px] border-[var(--bot-cyan)] ring-8 ring-[#00AEEF]/10 mt-8">
              <div className="font-display text-lg text-[var(--bot-red)] font-bold tracking-wide mb-1">
                Brain Omega Index
              </div>
              <div className="font-display text-[5rem] leading-none font-bold text-[var(--bot-cyan)] tracking-tight">
                82
              </div>
              <div className="text-[11px] text-slate-500 mt-2 font-medium max-w-[150px] leading-snug">
                Optimal cellular fluidity and low inflammation tone.
              </div>
            </div>

            <div className="absolute top-[10%] left-[6%] bg-white border-2 border-[var(--bot-cyan)] rounded-xl pl-2 pr-4 py-2 flex items-center gap-3 shadow-[0_2px_10px_rgba(0,174,239,0.2)]">
              <div className="w-8 h-8 rounded-full bg-[var(--bot-cyan)]/15 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[var(--bot-cyan)]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] text-slate-500 font-bold leading-tight">Omega 3 Index</span>
                <span className="text-sm font-display font-bold text-[#1D2939] leading-tight">8.4%</span>
              </div>
            </div>

            <div className="absolute top-[10%] right-[6%] bg-white border-2 border-[#1D2939] rounded-xl pl-2 pr-4 py-2 flex items-center gap-3 shadow-[0_2px_10px_rgba(29,41,57,0.18)]">
              <div className="w-8 h-8 rounded-full bg-[#1D2939]/10 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[#1D2939]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] text-slate-500 font-bold leading-tight">DHA</span>
                <span className="text-sm font-display font-bold text-[#1D2939] leading-tight">5.2%</span>
              </div>
            </div>

            <div className="absolute top-[44%] -left-[4%] bg-white border-2 border-[var(--bot-gold)] rounded-xl pl-2 pr-4 py-2 flex items-center gap-3 shadow-[0_2px_10px_rgba(253,186,22,0.25)]">
              <div className="w-8 h-8 rounded-full bg-[var(--bot-gold)]/15 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[var(--bot-gold)]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] text-slate-500 font-bold leading-tight">AA/EPA Ratio</span>
                <span className="text-sm font-display font-bold text-[#1D2939] leading-tight">12.1</span>
              </div>
            </div>

            <div className="absolute top-[46%] -right-[3%] bg-white border-2 border-[var(--bot-cyan)] rounded-xl pl-2 pr-4 py-2 flex items-center gap-3 shadow-[0_2px_10px_rgba(0,174,239,0.2)]">
              <div className="w-8 h-8 rounded-full bg-[var(--bot-cyan)]/15 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[var(--bot-cyan)]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] text-slate-500 font-bold leading-tight">EPA</span>
                <span className="text-sm font-display font-bold text-[#1D2939] leading-tight">3.2%</span>
              </div>
            </div>

            <div className="absolute bottom-[10%] left-[8%] bg-white border-2 border-[var(--bot-red)] rounded-xl pl-2 pr-4 py-2 flex items-center gap-3 shadow-[0_2px_10px_rgba(230,30,38,0.2)]">
              <div className="w-8 h-8 rounded-full bg-[var(--bot-red)]/15 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[var(--bot-red)]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] text-slate-500 font-bold leading-tight">Omega 6/3 Ratio</span>
                <span className="text-sm font-display font-bold text-[#1D2939] leading-tight">8.5</span>
              </div>
            </div>

            <div className="absolute bottom-[10%] right-[8%] bg-white border-2 border-[#1D2939] rounded-xl pl-2 pr-4 py-2 flex items-center gap-3 shadow-[0_2px_10px_rgba(29,41,57,0.18)]">
              <div className="w-8 h-8 rounded-full bg-[#1D2939]/10 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[#1D2939]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] text-slate-500 font-bold leading-tight">Oleic Acid</span>
                <span className="text-sm font-display font-bold text-[#1D2939] leading-tight">Optimal</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
