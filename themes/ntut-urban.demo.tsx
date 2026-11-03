import { type Page, Step, Steps, useSlidePageNumber } from '@open-slide/core';
import type { CSSProperties, ReactNode } from 'react';

// ntut-urban theme demo — extracted from slides/week08 (index.tsx + assets/deck.css).
// Self-contained preview: inline styles + one inline <style> for the zh/en switch and step reveal.

const C = {
  ink: '#171b24',
  inkSoft: '#596273',
  inkMute: '#8a93a3',
  paper: '#ffffff',
  paper2: '#f5f7fa',
  line: '#dfe4ea',
  blue: '#2878df',
  blueDark: '#1f5fae',
  cyan: '#35b9b1',
  orange: '#f05a47',
  night: '#0b1220',
  night2: '#111a2c',
  nightLine: 'rgba(255, 255, 255, 0.10)',
  nightFg: '#e8edf5',
  nightDim: '#9aa6ba',
  river: '#4fc3f7',
  signal: '#f5a524',
  contour: '#c9d3df',
};
const F = {
  mono: '"IBM Plex Mono", ui-monospace, monospace',
  sans: '"Noto Sans TC", -apple-system, BlinkMacSystemFont, sans-serif',
  serif: '"Noto Serif TC", "Noto Sans TC", serif',
};

const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Source+Sans+3:wght@400;500;600;700;800&family=Noto+Sans+TC:wght@400;500;700;800&family=Noto+Serif+TC:wght@700;900&display=swap';

// Global rules that inline styles cannot express: zh/en switch, EN sans headings, Step reveal.
const ThemeStyle = () => (
  <style>{`
@import url('${FONT_HREF}');
html:not([data-lang="en"]) .nu .en, html[data-lang="en"] .nu .zh { display: none !important; }
html[data-lang="en"] .nu { --nu-sans: "Source Sans 3", "Noto Sans TC", -apple-system, sans-serif; }
html[data-lang="en"] .nu .nu-serif { font-family: "Source Sans 3", "Noto Sans TC", sans-serif !important; letter-spacing: -.01em; }
.nu [data-osd-step] { display: contents !important; }
.nu [data-osd-step="revealed"] > * { animation: nu-in .45s cubic-bezier(.2,.7,.2,1); }
@keyframes nu-in { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
.nu .is-dimmed { opacity: .28; filter: grayscale(.8); transition: opacity .5s ease, filter .5s ease; }
@media (prefers-reduced-motion: reduce) { .nu [data-osd-step="revealed"] > * { animation: none; } }
`}</style>
);

// zh/en pair: every visible string gets both spans
const Bi = ({ zh, en }: { zh: ReactNode; en: ReactNode }) => (
  <>
    <span className="zh">{zh}</span>
    <span className="en">{en}</span>
  </>
);

// Page frame: 1920×1080, padding 128 / 96 / 60, body 40px; light paper with faint contours, or night
const Frame = ({
  night,
  col,
  bare,
  children,
}: {
  night?: boolean;
  col?: boolean;
  bare?: boolean;
  children: ReactNode;
}) => (
  <div
    className="nu"
    style={{
      position: 'relative',
      width: '100%',
      height: '100%',
      overflow: 'hidden',
      boxSizing: 'border-box',
      padding: bare ? 0 : '128px 96px 60px',
      display: col ? 'flex' : 'block',
      flexDirection: 'column',
      fontFamily: F.sans,
      fontSize: 40,
      lineHeight: 1.45,
      color: night ? C.nightFg : C.ink,
      background: night ? `radial-gradient(1200px 800px at 75% 30%, ${C.night2}, ${C.night}), ${C.night}` : C.paper,
    }}
  >
    {!night && <Contours />}
    {children}
  </div>
);

// Stand-in for week08's assets/contours.svg (topographic lines, stroke #c9d3df, opacity .5)
const Contours = () => (
  <svg
    viewBox="0 0 1920 1080"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.5, pointerEvents: 'none' }}
    fill="none"
    stroke={C.contour}
    strokeWidth={1.5}
  >
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <ellipse key={i} cx={1640} cy={220} rx={90 + i * 70} ry={50 + i * 46} transform="rotate(-12 1640 220)" />
    ))}
    {[0, 1, 2, 3].map((i) => (
      <ellipse key={`b${i}`} cx={240} cy={980} rx={120 + i * 80} ry={60 + i * 50} transform="rotate(8 240 980)" />
    ))}
  </svg>
);

const Kicker = ({ night, children }: { night?: boolean; children: ReactNode }) => (
  <p
    style={{
      fontFamily: F.mono,
      fontSize: 26,
      letterSpacing: '.12em',
      textTransform: 'uppercase',
      color: night ? C.river : C.blue,
      margin: '0 0 20px',
      position: 'relative',
    }}
  >
    {children}
  </p>
);

// h2: zh in Noto Serif TC 700, EN switches to Source Sans 3 via .nu-serif
const Title = ({ children }: { children: ReactNode }) => (
  <h2
    className="nu-serif"
    style={{
      fontFamily: F.serif,
      fontWeight: 700,
      fontSize: 72,
      lineHeight: 1.18,
      margin: '0 0 32px',
      position: 'relative',
    }}
  >
    {children}
  </h2>
);

// Cover h1: 132px serif 900
const Hero = ({ children }: { children: ReactNode }) => (
  <h1
    className="nu-serif"
    style={{
      fontFamily: F.serif,
      fontWeight: 900,
      fontSize: 132,
      lineHeight: 1.12,
      letterSpacing: '-.01em',
      margin: 0,
      textShadow: '0 2px 40px rgba(11,18,32,.9)',
    }}
  >
    {children}
  </h1>
);

// Section progress bar (week08 Spine). Past = filled blue, now = orange + halo, future = hollow grey.
const SECTIONS: [string, string][] = [
  ['開場', 'Opening'],
  ['系統', 'System'],
  ['問題→資料', 'Q→Data'],
  ['視覺思考', 'Visual'],
  ['洞察', 'Insight'],
  ['收尾', 'Wrap'],
];
const Spine = ({
  now,
  night,
  sections = SECTIONS,
}: {
  now: number;
  night?: boolean;
  sections?: [string, string][];
}) => (
  <nav
    aria-hidden="true"
    style={{
      position: 'absolute',
      top: 44,
      left: 96,
      right: 96,
      height: 40,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontFamily: F.mono,
      fontSize: 21,
      letterSpacing: '.04em',
      zIndex: 5,
      pointerEvents: 'none',
    }}
  >
    <span
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: '50%',
        height: 2,
        background: night ? C.nightLine : C.line,
      }}
    />
    {sections.map(([zh, en], i) => {
      const past = i < now;
      const cur = i === now;
      const color = cur
        ? night
          ? C.signal
          : C.orange
        : past
          ? night
            ? C.river
            : C.blue
          : night
            ? C.nightDim
            : C.inkMute;
      const dot: CSSProperties = {
        width: 12,
        height: 12,
        borderRadius: '50%',
        border: `2px solid ${color}`,
        background: cur || past ? color : night ? C.night : C.paper,
        boxShadow: cur && !night ? '0 0 0 6px rgba(240, 90, 71, .18)' : undefined,
      };
      return (
        <span
          key={i}
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '0 14px',
            background: night ? 'transparent' : C.paper,
            color,
            fontWeight: cur ? 600 : 400,
          }}
        >
          <span style={dot} />
          {i} <Bi zh={zh} en={en} />
        </span>
      );
    })}
  </nav>
);

// Page number, bottom-right. Light on dark pages; omit on the cover.
const Footer = ({ night }: { night?: boolean }) => {
  const { current, total } = useSlidePageNumber();
  return (
    <span
      style={{
        position: 'absolute',
        right: 36,
        bottom: 26,
        zIndex: 5,
        pointerEvents: 'none',
        fontFamily: F.mono,
        fontSize: 20,
        letterSpacing: '.06em',
        color: night ? 'rgba(255,255,255,.7)' : C.inkMute,
        textShadow: night ? '0 1px 6px rgba(0,0,0,.6)' : undefined,
      }}
    >
      {current} / {total}
    </span>
  );
};

const Takeaway = ({ night, children }: { night?: boolean; children: ReactNode }) => (
  <div
    style={{
      position: 'relative',
      marginTop: 28,
      padding: '22px 36px',
      borderLeft: `10px solid ${night ? C.signal : C.orange}`,
      background: night ? 'rgba(245,165,36,.08)' : 'rgba(240,90,71,.07)',
      fontSize: 42,
      fontWeight: 800,
      lineHeight: 1.3,
    }}
  >
    {children}
  </div>
);

// Icon card. Top-aligned: a 6% spacer keeps icons / k / t on one line across a row.
const Icard = ({
  k,
  t,
  d,
  icon,
  focus,
  night,
}: {
  k: ReactNode;
  t: ReactNode;
  d?: ReactNode;
  icon?: ReactNode;
  focus?: boolean;
  night?: boolean;
}) => (
  <div
    style={{
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-start',
      gap: 12,
      padding: '28px 28px 30px',
      border: `2px solid ${focus ? C.orange : night ? C.nightLine : C.line}`,
      borderRadius: 8,
      background: night ? 'rgba(255,255,255,.04)' : C.paper,
      minWidth: 0,
    }}
  >
    <span style={{ flex: '0 0 6%', marginBottom: -12 }} />
    {icon && <div style={{ flexShrink: 0 }}>{icon}</div>}
    <span
      style={{
        fontFamily: F.mono,
        fontSize: 24,
        letterSpacing: '.06em',
        color: focus ? (night ? C.signal : C.orange) : night ? C.river : C.blue,
      }}
    >
      {k}
    </span>
    <span style={{ fontSize: 40, fontWeight: 800, lineHeight: 1.2 }}>{t}</span>
    {d && <span style={{ fontSize: 30, lineHeight: 1.35, color: night ? C.nightDim : C.inkSoft }}>{d}</span>}
  </div>
);

// 「示意」 tag for illustrative figures (dashed mono chip, top-right of the figure)
const FigTag = ({ night, children }: { night?: boolean; children: ReactNode }) => (
  <span
    style={{
      position: 'absolute',
      top: 0,
      right: 0,
      fontFamily: F.mono,
      fontSize: 20,
      letterSpacing: '.08em',
      color: night ? C.nightDim : C.inkMute,
      border: `1.5px dashed ${night ? C.nightDim : C.inkMute}`,
      padding: '2px 10px',
      borderRadius: 2,
    }}
  >
    {children}
  </span>
);

// ---- demo icons (simple line drawings) ----
const Ico = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 120 80" width="100%" height={150} fill="none" strokeWidth={4} strokeLinecap="round">
    {children}
  </svg>
);

const Cover: Page = () => (
  <Frame night bare>
    <ThemeStyle />
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background:
          'linear-gradient(to left, rgba(11,18,32,.92) 0%, rgba(11,18,32,.7) 42%, rgba(11,18,32,0) 72%), radial-gradient(900px 600px at 25% 60%, rgba(79,195,247,.18), transparent)',
      }}
    />
    <div
      style={{
        position: 'absolute',
        inset: 0,
        padding: '128px 96px 140px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        alignItems: 'flex-end',
        textAlign: 'right',
      }}
    >
      <Kicker night>NTUT · Urban Dynamic Data Visualization · Week 09</Kicker>
      <Hero>
        Urban Dynamic
        <br />
        Data Visualization
      </Hero>
      <p
        style={{
          marginTop: 28,
          marginBottom: 0,
          fontSize: 48,
          fontWeight: 700,
          color: C.river,
          textShadow: '0 2px 30px rgba(11,18,32,.9)',
        }}
      >
        <Bi zh="從資料的流動，看見城市如何運作" en="Seeing how cities work through the flow of data" />
      </p>
      <div style={{ marginTop: 56, display: 'flex', gap: 48, fontFamily: F.mono, fontSize: 30, color: C.nightDim }}>
        <span>Week 08 · Concepts &amp; Cases</span>
        <span>Week 09 · Practice &amp; Build</span>
      </div>
    </div>
  </Frame>
);

const Content: Page = () => (
  <Frame col>
    <ThemeStyle />
    <Spine now={2} />
    <Kicker>
      <Bi zh="問題 → 證據 → 資料" en="Question → Evidence → Data" />
    </Kicker>
    <Title>
      <Bi zh="先問清楚，再找資料" en="Ask clearly first, then find data" />
    </Title>
    <div
      style={{
        flex: '1 1 auto',
        minHeight: 0,
        display: 'grid',
        gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
        gap: 32,
        position: 'relative',
      }}
    >
      <Steps>
        <Icard
          k="01 · QUESTION"
          t={<Bi zh="現象是什麼" en="What is happening" />}
          d={<Bi zh="一句話講出你看到的變化" en="Name the change in one sentence" />}
          icon={
            <Ico>
              <circle cx={60} cy={40} r={26} stroke={C.blue} />
              <path d="M60 26v16M60 52v2" stroke={C.blue} />
            </Ico>
          }
        />
        <Step>
          <Icard
            k="02 · EVIDENCE"
            t={<Bi zh="什麼能證明它" en="What would prove it" />}
            d={<Bi zh="觀察、來源、假說分開放" en="Keep observation, source, hypothesis apart" />}
            icon={
              <Ico>
                <path d="M20 60 L45 30 L65 48 L100 16" stroke={C.cyan} />
                <circle cx={100} cy={16} r={6} stroke={C.cyan} />
              </Ico>
            }
          />
        </Step>
        <Step>
          <Icard
            focus
            k="03 · DATA"
            t={<Bi zh="哪份資料能回答" en="Which data can answer" />}
            d={<Bi zh="來源、範圍、時間點都要寫" en="State source, coverage, timestamp" />}
            icon={
              <Ico>
                <rect x={28} y={14} width={64} height={52} rx={6} stroke={C.orange} />
                <path d="M28 32h64M28 50h64" stroke={C.orange} />
              </Ico>
            }
          />
        </Step>
      </Steps>
    </div>
    <Steps>
      <Step>
        <Takeaway>
          <Bi
            zh="資料是為了回答問題，不是為了畫得漂亮。"
            en="Data is there to answer a question, not to look pretty."
          />
        </Takeaway>
      </Step>
    </Steps>
    <Footer />
  </Frame>
);

const MapPage: Page = () => (
  <Frame night col>
    <ThemeStyle />
    <Spine now={5} night />
    <Kicker night>
      <Bi zh="案例 · 橋梁中斷" en="Case · Bridge closure" />
    </Kicker>
    <Title>
      <Bi zh="斷一座橋，誰多花幾分鐘？" en="Close one bridge: who loses minutes?" />
    </Title>
    <div
      style={{
        flex: '1 1 auto',
        minHeight: 0,
        position: 'relative',
        borderRadius: 8,
        overflow: 'hidden',
        background: C.night2,
        border: `1px solid ${C.nightLine}`,
      }}
    >
      <svg viewBox="0 0 1728 640" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        <path
          d="M0 380 C 300 300, 520 460, 820 360 S 1400 260, 1728 340"
          stroke={C.river}
          strokeWidth={22}
          fill="none"
          opacity={0.55}
        />
        {Array.from({ length: 36 }, (_, i) => {
          const x = 90 + (i % 9) * 190;
          const y = 90 + Math.floor(i / 9) * 150;
          const heat = Math.max(0, 1 - Math.hypot(x - 820, y - 360) / 700);
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={18 + heat * 26}
              fill={heat > 0.45 ? C.signal : C.river}
              opacity={0.25 + heat * 0.7}
            />
          );
        })}
        <rect x={800} y={330} width={40} height={60} fill={C.signal} />
      </svg>
      <FigTag night>
        <Bi zh="示意" en="Illustrative" />
      </FigTag>
      <div
        style={{
          position: 'absolute',
          left: 40,
          bottom: 40,
          maxWidth: 760,
          padding: '28px 36px',
          background: 'rgba(11, 18, 32, .82)',
          borderLeft: `6px solid ${C.river}`,
          borderRadius: 4,
          fontSize: 34,
          color: C.nightDim,
        }}
      >
        <Bi zh="顏色＝額外分鐘數（p90）· 推估，非實測" en="Colour = extra minutes (p90) · estimated, not measured" />
      </div>
    </div>
    <Footer night />
  </Frame>
);

export default [Cover, Content, MapPage] satisfies Page[];
