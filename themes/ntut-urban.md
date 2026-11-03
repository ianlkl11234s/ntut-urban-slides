---
name: NTUT Urban
description: 北科大都市動態資料視覺化課程風格：白紙等高線概念頁 + 深夜藍地圖頁，襯線中文標題、等寬 kicker、藍橘雙強調，中英成對。
mode: light
---

# NTUT Urban

萃取自 `slides/week08/index.tsx` + `slides/week08/assets/deck.css`（所有值取自原始碼）。Light 是預設（概念頁），`is-night` 深色頁用於地圖、錄影、展示。

## Palette

Light paper（`.ntut` 自訂屬性）

| Role       | Value     | Notes                                                      |
| ---------- | --------- | ---------------------------------------------------------- |
| bg         | `#ffffff` | `--paper`，概念頁底色                                        |
| bg-2       | `#f5f7fa` | `--paper-2`，tour 亮起項目底、次要面                           |
| text       | `#171b24` | `--ink`，主文字、h1/h2                                       |
| ink-soft   | `#596273` | `--ink-soft`，lead、icard `.d`、說明                         |
| muted      | `#8a93a3` | `--ink-mute`，頁碼、未到的 Spine 站、`示意` 標籤              |
| line       | `#dfe4ea` | `--line`，卡片框、Spine 軌道、tour 未亮左線                   |
| accent     | `#2878df` | `--blue`，kicker、icard `.k`、Spine 已過站、tour 亮起左線      |
| blue-dark  | `#1f5fae` | `--blue-dark`，深藍輔色                                      |
| cyan       | `#35b9b1` | `--cyan`，圖解第三色                                         |
| highlight  | `#f05a47` | `--orange`，焦點：`.hl`、`is-focus`、takeaway 左條、Spine 目前站 |
| contour    | `#c9d3df` | `contours.svg` 等高線筆色，白頁背景 50% 透明                   |

Night（`.is-night`）

| Role       | Value                   | Notes                                                  |
| ---------- | ----------------------- | ------------------------------------------------------ |
| bg         | `#0b1220`               | `--night`；實際背景 `radial-gradient(1200px 800px at 75% 30%, #111a2c, #0b1220)` |
| bg-2       | `#111a2c`               | `--night-2`，漸層亮部、tour 亮起項目底                   |
| line       | `rgba(255,255,255,.10)` | `--night-line`，卡片框、Spine 軌道                       |
| text       | `#e8edf5`               | `--night-fg`                                           |
| muted      | `#9aa6ba`               | `--night-dim`，lead、`.d`、meta                        |
| accent     | `#4fc3f7`               | `--river`，kicker、Spine 已過站、地圖說明框左條          |
| highlight  | `#f5a524`               | `--signal`，深色頁的 orange 替身（`.hl`、takeaway、目前站） |

規則：深色頁上 blue→river、orange→signal；不要在深色頁用 `#2878df`／`#f05a47` 當文字色。

## Typography

- Display（zh）：`"Noto Serif TC", "Noto Sans TC", serif` — h1 900、h2 700。
- Body（zh）：`"Noto Sans TC", -apple-system, BlinkMacSystemFont, sans-serif` — 400–800。
- EN：`html[data-lang="en"]` 時 `--sans` 換成 `"Source Sans 3"`，h1/h2／section question／statement **改用 sans**（英文不用襯線）。
- Mono：`"IBM Plex Mono", ui-monospace, monospace` — kicker、icard `.k`、Spine、頁碼、tag、meta。
- Webfont：`https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Source+Sans+3:wght@400;500;600;700;800&family=Noto+Sans+TC:wght@400;500;700;800&family=Noto+Serif+TC:wght@700;900&display=swap`（week08 以 `<link id="osd-webfont-<id>">` 注入；demo 用 `@import`）。
- Type scale（1920×1080）：
  - Cover h1：132px / 900 / lh 1.12 / ls -.01em（一般 h1 104px）
  - h2：72px / 700 / lh 1.18 / mb 32px；地圖說明框 h2 60px
  - Section question：88px serif 700；大號數字 300px mono 描邊
  - Kicker：26px mono、uppercase、ls .12em、blue（夜頁 river）
  - Body：40px / lh 1.45（`.slide` 預設）；lead 44px ink-soft；`.small` 32px＝**內文下限 32px**
  - Icard：`.k` 24px mono blue ls .06em／`.t` 40px 800（grid-4 44、grid-5.is-big 52）／`.d` 30px ink-soft（grid-4 32、is-big 34）
  - Takeaway：42px / 800 / lh 1.3
  - Tour：`.pt-item .k` 24 mono／`.t` 36 700／`.d` 28
  - Caption 類：tag 24px mono、`示意` fig-tag 20px、Spine 21px、頁碼 20px

## Layout

- Canvas 1920 × 1080。`.slide` padding：`--pad-top: 128px`（上方留給 Spine）、`--pad-x: 96px`、`--pad-bottom: 60px`。
- `slide is-col`：flex column；吃剩高度的區塊加 `.grow`（`flex:1 1 auto; min-height:0`）。典型順序：Spine → kicker → h2 → `.grow` 主體 → takeaway。
- Grid：`grid-2`（1fr 1fr）、`grid-3`／`grid-4`（`repeat(n, minmax(0,1fr))`，gap 32）、`grid-5`（gap 24）。一律 `minmax(0,1fr)` 防長字撐爆。
- Icard 上對齊：`justify-content:flex-start`＋`::before{flex:0 0 6%; margin-bottom:-12px}` 統一上留白，`> svg{flex-shrink:0}`，同列圖示／編號／標題落在同一條線，多出高度留在底部。
- `.ptour`（一圖一頁導覽）：`grid-template-columns: 520px 1fr; gap 44px`；左 `.pt-list` 只亮目前項（`.pt-item.is-on`：opacity 1、左線 blue、底 paper-2；其他 opacity .35）；右 `.pt-fig` 大圖（contain、圓角 12、night 底）。4 項以上未亮項隱藏 `.d`。EN 時左欄 620px。
- Takeaway bar：左 10px orange 條 + 7% orange 底；`.is-ask` 變藍。
- 滿版：`l-map` / `l-media`（padding 0），`Clip` 影片 `object-fit:cover` 鋪滿、地圖說明框左下（`rgba(11,18,32,.82)` + blur + 6px river 左條）。這兩種頁隱藏 Spine。
- Cover：`is-night l-cover`，內容靠右下對齊，背景圖 + 由右向左的深色漸層遮罩。
- 白頁背景：`contours.svg` 等高線 50% 透明（深色頁無）。

## Fixed components

Paste-ready，與 `themes/ntut-urban.demo.tsx` 逐字一致。先貼 tokens 與 `ThemeStyle`（inline style 做不到的中英切換、EN 標題換 sans、Step 進場），每頁放一次。需要的 import：

```tsx
import { type Page, Step, Steps, useSlidePageNumber } from '@open-slide/core';
import type { CSSProperties, ReactNode } from 'react';
```

真實 slide 裡 webfont 依 `slide-authoring` 的 `webfonts.md` 用 `<link>` 注入（如 week08），`ThemeStyle` 的 `@import` 行可刪。

### Tokens + ThemeStyle + Bi（中英成對）

```tsx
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
```

### Frame（頁框）

```tsx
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
```

### Title / Eyebrow（Kicker）/ Hero

```tsx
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
```

### Spine（章節進度條）

傳入自己的 `sections`；`now` 是目前章節索引（0 起）。已過＝實心藍、目前＝橘＋光暈、未到＝空心灰；夜頁改 river／signal。

```tsx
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
```

### Footer（頁碼）

右下 `current / total`，mono 20px ink-mute；深色／滿版影片頁傳 `night`；封面不放。

```tsx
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
```

### Takeaway / Icard / FigTag（示意）

```tsx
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
```

## Motion

- Philosophy：**subtle**。只用 `<Steps>`／`<Step>` 逐步揭露，每項 0.45s 上浮 14px 淡入；沒有頁面轉場（week08 未用 `SlideTransition`），沒有裝飾動畫（唯一例外是 `.chain .flow` 虛線流動，代表資料流）。
- `<Step>` 外層 div 設 `display:contents`，子元素直接參與 grid/flex；`A > B` 選擇器要補 `A > [data-osd-step] > B`；SVG 內不能放 Step（拆成疊加 SVG）。
- `data-dim="n"`：第 n 步出現時該元素變 `.is-dimmed`（opacity .28 + grayscale .8，0.5s）。實作靠 week08 `Frame` 裡的 MutationObserver（見下方 Reusing）。
- 進場 keyframe（已含在 ThemeStyle）：

```css
@keyframes nu-in {
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: none; }
}
```

## Aesthetic

都市計畫圖紙 × 夜間儀表板：概念頁是白紙加淡灰藍等高線、深墨襯線標題、藍色等寬 kicker，像一本嚴謹的規劃報告；地圖與展示頁切到深夜藍，讓資料光點（river 藍、signal 橘）自己發光。只用兩個強調色——藍＝結構／已知，橘＝焦點／結論——同一頁只有一個橘色焦點。字大、字少、能畫成圖解就不條列。避免：漸層裝飾、emoji、圓胖卡片陰影、多彩圖示、在白頁上放截圖拼貼。

## Example usage

```tsx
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
    <div style={{ flex: '1 1 auto', minHeight: 0, display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 32 }}>
      <Steps>
        <Icard k="01 · QUESTION" t={<Bi zh="現象是什麼" en="What is happening" />} />
        <Step><Icard k="02 · EVIDENCE" t={<Bi zh="什麼能證明它" en="What would prove it" />} /></Step>
        <Step><Icard focus k="03 · DATA" t={<Bi zh="哪份資料能回答" en="Which data can answer" />} /></Step>
      </Steps>
    </div>
    <Steps>
      <Step>
        <Takeaway><Bi zh="資料是為了回答問題。" en="Data is there to answer a question." /></Takeaway>
      </Step>
    </Steps>
    <Footer />
  </Frame>
);
```

## Conventions（使用者堅持的寫作規則）

- 每段可見文字都成對：`<span className="zh">` + `<span className="en">`，由 `html[data-lang]` 全域切換（week08 按 L 或右下按鈕切換、`?lang=en` 可指定）。英文版等中文全做完再補，但 span 要先成對。
- 示意圖一律標「示意」（`FigTag`／`.fig-tag`，虛線 mono 小標）；推估、模擬結果標「推估，非實測」。
- 內文 ≥32px；投影片只放重點，口述細節寫進 `notes` export（與 default 頁陣列逐頁對齊，增刪頁兩邊一起改）。
- 能畫成圖解就不要條列；概念頁要畫說明圖。
- 概念頁用白紙（light），地圖／展示／錄影頁用 `is-night`。
- 同頁多張截圖或影片 → 拆成一圖一頁的 tour：左清單只亮目前項、其他淡化，右邊放大圖；4 項以上未亮項只留標題。
- 收束句（takeaway）只出現在 tour 最後一頁，用 `<Step>` 出現。
- 投影片上不放時長附註、警告框、免責框。
- 影片只在目前頁掛 `<video>`（`useIsActivePage`），縮圖與 PDF 只顯示 poster。
- PDF 匯出會移除漸層背景：深色頁要有純色 fallback（`background: …, var(--night)`）。

## Reusing week08 code

真的要做 week09 時，最快又最忠實的做法是**複製**而非跨 slide import：把 `slides/week08/assets/deck.css`（以及它用的 `assets/contours.svg`）複製到 `slides/week09/assets/`，再把下列 helper 從 `slides/week08/index.tsx` 複製進新 deck 的 `index.tsx`（改 `SLIDE_ID`、`PARTS`）。上方 inline 元件適合單頁試作或 theme 預覽；整份 deck 用 class 版（`className="slide is-col"`、`kicker`、`icard`…）才會和 week08 完全一致。

| 片段 | 行號（index.tsx） | 用途 |
| --- | --- | --- |
| imports + `FONT_HREF` + 注入 `<link>`/`<style>` + 語言切換（L 鍵、按鈕、`?lang=`） | 1–14, 66–121 | webfont、deck.css（`__CONTOURS__` 置換）、中英切換 |
| `PARTS`, `Stn`, `Spine` | 123–156 | 章節進度條 |
| `LangForce` | 158 | 英文版強制 EN 的 context |
| `Frame` | 160–200 | `.ntut` 外框、`data-dim` 觀察器、頁碼 `.pgno` |
| `PULSE_ORIGIN`, `pulseUrl`, `MapProbe`, `PulseMap` | 202–285 | Mini Taiwan Pulse iframe 地圖（只在目前頁掛、Step 切圖層） |
| `Clip` | 287–296 | 錄影片段（只在目前頁掛 `<video>`） |
| `SPLITS`, `FlightSplit` | 1020–1089 | 影片版一圖一頁 tour |
| `SmapEv`, `SMAP_STYLE`, `SmapNode`, `SmapEdge`, `SMAP_COLS` | 2431–2508 | 系統圖節點／連線 |
| `Pair`, `TourItem`, `ImgTour` | 2792–2869 | 截圖版一圖一頁 tour |
| `RelCard`, `RelGroup` | 3016–3076 | 關係卡片群 |
| `CaseMapFrame` | 7102–7182 | 案例系統圖框 |

行號以 2026-10-28 的 week08 為準，複製前用 `grep -n "^const <Name>"` 再確認。
