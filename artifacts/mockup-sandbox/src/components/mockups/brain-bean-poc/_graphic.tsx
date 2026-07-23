import type { CSSProperties, ReactNode } from "react";

const BLUE = "#1CB7F1";
const RED = "#E61D24";
const YELLOW = "#FBB52B";
const INK = "#0F1419";
const MUTED = "#5C6671";
const BG = "#FAFAF7";
const RULE = "#1CB7F1";

const headFont = "'TT Wellingtons Black', 'Inter', system-ui, sans-serif";
const bodyFont = "'Inter', system-ui, sans-serif";
const monoFont = "'IBM Plex Mono', 'Geist Mono', monospace";

const ASSET_BASE = `${import.meta.env.BASE_URL.replace(/\/$/, "")}/brain-bean`;

function FontFace() {
  return (
    <style>{`
      @font-face {
        font-family: 'TT Wellingtons Black';
        src: url('${ASSET_BASE}/TTWellingtons-Black.ttf') format('truetype');
        font-weight: 900;
        font-style: normal;
        font-display: block;
      }
    `}</style>
  );
}

function CoffeeBean({ size = 360 }: { size?: number }) {
  const w = size;
  const h = size * 1.18;
  return (
    <svg width={w} height={h} viewBox="0 0 360 425" style={{ display: "block" }}>
      <defs>
        <radialGradient id="bb-bean-body" cx="42%" cy="38%" r="68%">
          <stop offset="0%" stopColor="#A0552A" />
          <stop offset="55%" stopColor="#5E2D14" />
          <stop offset="100%" stopColor="#2A1207" />
        </radialGradient>
        <radialGradient id="bb-bean-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(0,0,0,0.35)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0)" />
        </radialGradient>
        <linearGradient id="bb-bean-crease" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1A0A04" stopOpacity="0.0" />
          <stop offset="50%" stopColor="#1A0A04" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#1A0A04" stopOpacity="0.0" />
        </linearGradient>
      </defs>
      {/* ground shadow */}
      <ellipse cx="180" cy="405" rx="120" ry="14" fill="url(#bb-bean-shadow)" />
      {/* bean body */}
      <ellipse cx="180" cy="200" rx="128" ry="180" fill="url(#bb-bean-body)" />
      {/* central crease */}
      <path
        d="M180 30 C 168 110, 168 290, 180 370 C 192 290, 192 110, 180 30 Z"
        fill="url(#bb-bean-crease)"
      />
      <path
        d="M180 40 C 174 120, 174 280, 180 360"
        stroke="#000"
        strokeOpacity="0.55"
        strokeWidth="2"
        fill="none"
      />
      {/* highlight */}
      <ellipse
        cx="138"
        cy="120"
        rx="28"
        ry="46"
        fill="#FFFFFF"
        fillOpacity="0.18"
      />
      <ellipse
        cx="128"
        cy="100"
        rx="10"
        ry="14"
        fill="#FFFFFF"
        fillOpacity="0.35"
      />
    </svg>
  );
}

function BeanWithCallouts({
  beanSize = 320,
  rightLabelOffset = 18,
}: {
  beanSize?: number;
  rightLabelOffset?: number;
}) {
  // The bean is positioned on the LEFT half of this block, callouts on the right
  const beanW = beanSize;
  const beanH = beanSize * 1.18;
  return (
    <div
      style={{
        position: "relative",
        width: beanW + 230 + rightLabelOffset,
        height: beanH + 20,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 10,
          left: 0,
        }}
      >
        <CoffeeBean size={beanSize} />
      </div>

      {/* Callout: Caffeine */}
      <Callout
        x={beanW * 0.78}
        y={beanH * 0.3}
        endX={beanW + 24}
        endY={beanH * 0.22}
        labelX={beanW + 30 + rightLabelOffset}
        labelY={beanH * 0.18}
        color={RED}
      >
        <div style={{ color: RED, fontFamily: headFont, fontSize: 22, letterSpacing: 0.5 }}>
          CAFFEINE
        </div>
        <div style={{ color: MUTED, fontFamily: monoFont, fontSize: 12, marginTop: 2 }}>
          ~1–2% BY WEIGHT
        </div>
      </Callout>

      {/* Callout: Polyphenols */}
      <Callout
        x={beanW * 0.82}
        y={beanH * 0.5}
        endX={beanW + 24}
        endY={beanH * 0.46}
        labelX={beanW + 30 + rightLabelOffset}
        labelY={beanH * 0.42}
        color={YELLOW}
      >
        <div style={{ color: "#B8800F", fontFamily: headFont, fontSize: 22, letterSpacing: 0.5 }}>
          POLYPHENOLS
        </div>
        <div style={{ color: MUTED, fontFamily: monoFont, fontSize: 12, marginTop: 2 }}>
          CHLOROGENIC ACIDS · 7–10%
        </div>
      </Callout>

      {/* Callout: Melanoidins */}
      <Callout
        x={beanW * 0.78}
        y={beanH * 0.72}
        endX={beanW + 24}
        endY={beanH * 0.74}
        labelX={beanW + 30 + rightLabelOffset}
        labelY={beanH * 0.7}
        color={INK}
      >
        <div style={{ color: INK, fontFamily: headFont, fontSize: 22, letterSpacing: 0.5 }}>
          MELANOIDINS
        </div>
        <div style={{ color: MUTED, fontFamily: monoFont, fontSize: 12, marginTop: 2 }}>
          FORMED BY ROASTING
        </div>
      </Callout>
    </div>
  );
}

function Callout({
  x,
  y,
  endX,
  endY,
  labelX,
  labelY,
  color,
  children,
}: {
  x: number;
  y: number;
  endX: number;
  endY: number;
  labelX: number;
  labelY: number;
  color: string;
  children: ReactNode;
}) {
  return (
    <>
      <svg
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
      >
        <line x1={x} y1={y} x2={endX} y2={endY} stroke={color} strokeWidth={1.5} />
        <circle cx={x} cy={y} r={3} fill={color} />
      </svg>
      <div
        style={{
          position: "absolute",
          left: labelX,
          top: labelY,
          width: 220,
          lineHeight: 1.1,
        }}
      >
        {children}
      </div>
    </>
  );
}

function NumberBadge({ n, color }: { n: number; color: string }) {
  return (
    <div
      style={{
        width: 36,
        height: 36,
        borderRadius: 999,
        background: color,
        color: "#fff",
        fontFamily: headFont,
        fontSize: 18,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flex: "0 0 auto",
        boxShadow: "inset 0 -3px 0 rgba(0,0,0,0.18)",
      }}
    >
      {n}
    </div>
  );
}

function InsightRow({
  n,
  color,
  text,
  highlight = false,
  size = 19,
}: {
  n: number;
  color: string;
  text: ReactNode;
  highlight?: boolean;
  size?: number;
}) {
  return (
    <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
      <NumberBadge n={n} color={color} />
      <div
        style={{
          fontFamily: bodyFont,
          fontSize: size,
          lineHeight: 1.28,
          color: highlight ? color : INK,
          fontWeight: highlight ? 700 : 600,
          paddingTop: 4,
        }}
      >
        {text}
      </div>
    </div>
  );
}

function VizRow({
  title,
  caption,
  arrow,
  side,
  position,
  color,
  verdict,
  verdictColor,
  verdictBg,
  titleColor = INK,
}: {
  title: string;
  caption: string;
  arrow: "up" | "down";
  side: "left" | "right";
  position: number; // 0..1, distance from baseline
  color: string;
  verdict: string;
  verdictColor: string;
  verdictBg: string;
  titleColor?: string;
}) {
  const trackW = 460;
  const baseline = trackW / 2;
  const ballX =
    side === "right"
      ? baseline + position * (trackW / 2 - 24)
      : baseline - position * (trackW / 2 - 24);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "230px 1fr 150px",
        alignItems: "center",
        gap: 14,
        padding: "10px 0",
      }}
    >
      <div style={{ textAlign: "right" }}>
        <div
          style={{
            fontFamily: bodyFont,
            fontWeight: 800,
            fontSize: 17,
            color: titleColor,
          }}
        >
          {title}{" "}
          <span style={{ color }}>{arrow === "up" ? "↑" : "↓"}</span>
        </div>
        <div
          style={{
            fontFamily: monoFont,
            fontSize: 11,
            color: MUTED,
            marginTop: 2,
            letterSpacing: 0.2,
          }}
        >
          {caption}
        </div>
      </div>
      <div style={{ position: "relative", height: 40 }}>
        <svg width={trackW} height={40} style={{ display: "block" }}>
          <defs>
            <linearGradient
              id={`bar-${title.replace(/\W/g, "")}`}
              x1={side === "right" ? "0%" : "100%"}
              y1="0%"
              x2={side === "right" ? "100%" : "0%"}
              y2="0%"
            >
              <stop offset="0%" stopColor={color} stopOpacity="0.0" />
              <stop offset="100%" stopColor={color} stopOpacity="0.95" />
            </linearGradient>
          </defs>
          {/* baseline */}
          <line
            x1={baseline}
            y1={4}
            x2={baseline}
            y2={36}
            stroke={INK}
            strokeWidth={1.5}
          />
          {/* tick marks */}
          {Array.from({ length: 9 }).map((_, i) => (
            <line
              key={i}
              x1={(i / 8) * trackW}
              y1={32}
              x2={(i / 8) * trackW}
              y2={36}
              stroke={MUTED}
              strokeWidth={0.6}
            />
          ))}
          {/* gradient bar from baseline to ball */}
          <rect
            x={Math.min(baseline, ballX)}
            y={16}
            width={Math.abs(ballX - baseline)}
            height={6}
            fill={`url(#bar-${title.replace(/\W/g, "")})`}
            rx={3}
          />
          {/* ball */}
          <circle cx={ballX} cy={19} r={11} fill={color} />
          <circle cx={ballX - 3} cy={16} r={3} fill="#fff" fillOpacity={0.5} />
        </svg>
      </div>
      <div
        style={{
          border: `1.5px solid ${verdictColor}`,
          color: verdictColor,
          background: verdictBg,
          fontFamily: monoFont,
          fontSize: 11,
          letterSpacing: 1,
          padding: "8px 10px",
          textAlign: "center",
          borderRadius: 2,
        }}
      >
        {verdict}
      </div>
    </div>
  );
}

function MoodMindMemory({ size = 13 }: { size?: number }) {
  return (
    <span
      style={{
        fontFamily: monoFont,
        fontSize: size,
        letterSpacing: 2.5,
        fontWeight: 600,
      }}
    >
      <span style={{ color: RED }}>MOOD</span>
      <span style={{ color: MUTED, margin: "0 6px" }}>·</span>
      <span style={{ color: YELLOW }}>MIND</span>
      <span style={{ color: MUTED, margin: "0 6px" }}>·</span>
      <span style={{ color: BLUE }}>MEMORY</span>
    </span>
  );
}

function PullQuote({
  width,
  compact = false,
}: {
  width: number;
  compact?: boolean;
}) {
  return (
    <div
      style={{
        position: "relative",
        background: "#0B0F14",
        borderRadius: 4,
        overflow: "hidden",
        width,
        padding: compact ? "18px 24px" : "26px 32px",
      }}
    >
      {/* halftone overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${ASSET_BASE}/texture-red.jpg)`,
          backgroundSize: "cover",
          mixBlendMode: "screen",
          opacity: 0.22,
          filter: "saturate(1.2)",
        }}
      />
      <div style={{ position: "relative" }}>
        <div
          style={{
            color: YELLOW,
            fontFamily: monoFont,
            fontSize: compact ? 11 : 12,
            letterSpacing: 3,
            textAlign: "center",
            marginBottom: compact ? 6 : 8,
            fontWeight: 600,
          }}
        >
          62 ADULTS · 5 WEEKS · NAT COMMUN, 2026
        </div>
        <div
          style={{
            color: "#fff",
            fontFamily: bodyFont,
            fontWeight: 700,
            fontSize: compact ? 19 : 22,
            textAlign: "center",
            lineHeight: 1.25,
          }}
        >
          The microbiome shift is real. The mood story is messier.
        </div>
      </div>
    </div>
  );
}

function MetaStrip() {
  return (
    <div
      style={{
        fontFamily: monoFont,
        color: MUTED,
        fontSize: 12,
        letterSpacing: 2.5,
        fontWeight: 600,
      }}
    >
      MICROBIOME RESEARCH <span style={{ margin: "0 8px" }}>·</span> NAT COMMUN, 2026
    </div>
  );
}

function Headline({
  size = 56,
  subSize = 56,
}: {
  size?: number;
  subSize?: number;
}) {
  return (
    <div style={{ marginTop: 8, lineHeight: 1.0 }}>
      <div
        style={{
          fontFamily: headFont,
          fontSize: size,
          color: INK,
          letterSpacing: -0.5,
        }}
      >
        Coffee reshapes your gut.
      </div>
      <div
        style={{
          fontFamily: headFont,
          fontSize: subSize,
          color: RED,
          letterSpacing: -0.5,
          marginTop: 4,
        }}
      >
        Decaf does it too.
      </div>
    </div>
  );
}

function SubMeta() {
  return (
    <div
      style={{
        fontFamily: monoFont,
        color: MUTED,
        fontSize: 13,
        letterSpacing: 1.5,
        marginTop: 14,
      }}
    >
      62 adults <span style={{ margin: "0 8px" }}>·</span> 5-week controlled
      protocol <span style={{ margin: "0 8px" }}>·</span> APC Microbiome Ireland
    </div>
  );
}

function BlueRule({ tight = false }: { tight?: boolean }) {
  return (
    <div
      style={{
        height: 2,
        background: RULE,
        margin: tight ? "10px 0" : "18px 0",
      }}
    />
  );
}

function VizCard({ compact = false }: { compact?: boolean }) {
  return (
    <div
      style={{
        background: "#fff",
        border: "1px solid #E6E4DD",
        borderRadius: 4,
        padding: compact ? "20px 24px 18px" : "22px 28px 22px",
      }}
    >
      <div
        style={{
          fontFamily: bodyFont,
          fontWeight: 800,
          fontSize: 19,
          color: INK,
        }}
      >
        Gut microbiome and metabolite shifts in drinkers
      </div>
      <div
        style={{
          fontFamily: monoFont,
          color: MUTED,
          fontSize: 12,
          letterSpacing: 1.2,
          marginTop: 4,
        }}
      >
        vs. non-drinkers · 31 vs 31 · habitual intake 3–5 cups/day
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "230px 1fr 150px",
          gap: 14,
          marginTop: 14,
          marginBottom: 2,
        }}
      >
        <div />
        <div
          style={{
            fontFamily: monoFont,
            color: MUTED,
            fontSize: 11,
            letterSpacing: 1.5,
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <span>DECREASED IN DRINKERS ←</span>
          <span>→ INCREASED IN DRINKERS</span>
        </div>
        <div />
      </div>

      <VizRow
        title="Gut-brain signalers"
        caption="MAKE INDOLES · TALK TO BRAIN"
        arrow="up"
        side="right"
        position={0.78}
        color={BLUE}
        verdict="LIKELY HELPFUL"
        verdictColor={BLUE}
        verdictBg="rgba(28,183,241,0.06)"
      />
      <VizRow
        title="Polyphenol activators"
        caption="UNLOCK COFFEE POLYPHENOLS"
        arrow="up"
        side="right"
        position={0.55}
        color={YELLOW}
        verdict="MIXED EVIDENCE"
        verdictColor={"#B8800F"}
        verdictBg="rgba(251,181,43,0.08)"
      />
      <VizRow
        title="Gut barrier protector"
        caption="KEEPS YOUR GUT BARRIER SEALED"
        arrow="down"
        side="left"
        position={0.62}
        color={RED}
        verdict="CONCERNING"
        verdictColor={RED}
        verdictBg="rgba(230,29,36,0.06)"
        titleColor={RED}
      />

      <div
        style={{
          fontFamily: monoFont,
          color: MUTED,
          fontSize: 11,
          letterSpacing: 1.5,
          marginTop: 12,
          textAlign: "center",
        }}
      >
        TWO FUNCTIONS UP <span style={{ margin: "0 6px" }}>·</span> BARRIER
        PROTECTOR DOWN <span style={{ margin: "0 6px" }}>·</span> DECAF DID THE
        SAME
      </div>
    </div>
  );
}

function Footer({
  width,
  compact = false,
}: {
  width: number;
  compact?: boolean;
}) {
  return (
    <div style={{ width }}>
      <BlueRule tight={compact} />
      <div
        style={{
          fontFamily: bodyFont,
          fontWeight: 800,
          fontSize: compact ? 18 : 22,
          color: INK,
          lineHeight: 1.2,
        }}
      >
        Caffeine isn&apos;t the only active ingredient.{" "}
        <span style={{ color: RED }}>The gut notices the rest.</span>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: compact ? 10 : 14,
          marginTop: compact ? 8 : 12,
        }}
      >
        <div
          style={{
            border: `1.5px solid ${BLUE}`,
            color: INK,
            background: "rgba(28,183,241,0.07)",
            fontFamily: monoFont,
            fontSize: compact ? 11 : 12,
            letterSpacing: 1.5,
            padding: compact ? "6px 10px" : "8px 14px",
            borderRadius: 2,
            fontWeight: 700,
          }}
        >
          DECAF + CAFFEINATED <span style={{ margin: "0 4px" }}>·</span> BOTH
          SHIFT GUT
        </div>
        <div
          style={{
            fontFamily: bodyFont,
            fontSize: compact ? 13 : 14,
            color: MUTED,
          }}
        >
          Caffeine isn&apos;t the whole story.
        </div>
      </div>
      <div
        style={{
          marginTop: compact ? 14 : 22,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <img
            src={`${ASSET_BASE}/logo-white.jpg`}
            alt="Brain Bean"
            style={{ height: 38, display: "block", borderRadius: 2 }}
          />
          <div style={{ borderLeft: "1px solid #D9D6CC", paddingLeft: 14 }}>
            <MoodMindMemory />
          </div>
        </div>
        <div
          style={{
            fontFamily: monoFont,
            color: MUTED,
            fontSize: 12,
            letterSpacing: 1.2,
          }}
        >
          Boscaini et al., Nat Commun, 2026
        </div>
      </div>
    </div>
  );
}

export function BrainBeanGraphic({
  variant,
}: {
  variant: "portrait" | "square";
}) {
  const isPortrait = variant === "portrait";
  const W = 1080;
  const H = isPortrait ? 1350 : 1080;
  const PAD = isPortrait ? 56 : 44;
  const innerW = W - PAD * 2;

  const containerStyle: CSSProperties = {
    width: W,
    height: H,
    background: BG,
    padding: PAD,
    fontFamily: bodyFont,
    color: INK,
    boxSizing: "border-box",
    overflow: "hidden",
    position: "relative",
  };

  return (
    <div style={containerStyle}>
      <FontFace />
      <MetaStrip />
      <Headline
        size={isPortrait ? 64 : 44}
        subSize={isPortrait ? 64 : 44}
      />
      <SubMeta />
      <BlueRule />

      {/* Insight + bean row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: isPortrait ? "1fr 1fr" : "1fr 0.95fr",
          gap: isPortrait ? 24 : 16,
          alignItems: "start",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: isPortrait ? 14 : 10,
            paddingTop: 4,
          }}
        >
          <InsightRow
            n={1}
            color={BLUE}
            text={"Coffee was assumed to act mainly through caffeine"}
            size={isPortrait ? 19 : 16}
          />
          <InsightRow
            n={2}
            color={BLUE}
            text={"31 daily drinkers vs 31 non-drinkers, 5-week protocol"}
            size={isPortrait ? 19 : 16}
          />
          <InsightRow
            n={3}
            color={"#B8800F"}
            text={"Two gut bacterial functions up. One protective metabolite down."}
            size={isPortrait ? 19 : 16}
          />
          <InsightRow
            n={4}
            color={RED}
            text={"Skip caffeine? Decaf still shifts the gut"}
            highlight
            size={isPortrait ? 19 : 16}
          />
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "flex-start",
          }}
        >
          <div style={{ position: "relative" }}>
            <div
              style={{
                fontFamily: monoFont,
                fontSize: 11,
                letterSpacing: 2,
                color: MUTED,
                textAlign: "center",
                marginBottom: 6,
              }}
            >
              INSIDE ONE COFFEE BEAN
            </div>
            <BeanWithCallouts beanSize={isPortrait ? 240 : 170} />
          </div>
        </div>
      </div>

      <div style={{ height: isPortrait ? 18 : 8 }} />

      <VizCard compact={!isPortrait} />

      <div style={{ height: isPortrait ? 16 : 10 }} />

      <PullQuote width={innerW} compact={!isPortrait} />

      <Footer width={innerW} compact={!isPortrait} />
    </div>
  );
}
