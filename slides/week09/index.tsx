import { type Page, type SlideMeta, Step, Steps, useIsActivePage, useSlidePageNumber } from '@open-slide/core';
import {
  Children,
  cloneElement,
  createContext,
  isValidElement,
  type ReactElement,
  type ReactNode,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { EN } from './en';
import contours from './assets/contours.svg';
// @ts-expect-error Vite 的 ?raw 匯入；@open-slide/core/env 沒有宣告這個型別
import deckCss from './assets/deck.css?raw';
import imgFormChoro from './assets/shots/form-choropleth.jpg';
import imgDynFlowMain from './assets/shots/dyn-flow.jpg';
import imgTreeHero from './assets/shots/tree-hero.jpg';
import imgFormGrid from './assets/shots/form-grid.jpg';
import imgFormH3 from './assets/shots/form-grid-h3.jpg';
import imgDynChange from './assets/shots/dyn-change.jpg';
import imgDynProp from './assets/shots/dyn-propagation.jpg';
import vHeatPoster from './assets/video/heat.jpg';
import vBusPoster from './assets/video/bus.jpg';
import vLightningPoster from './assets/video/lightning-flights.jpg';
import vWaterPoster from './assets/video/water.jpg';
import vLondonPoster from './assets/video/london.jpg';
import vTokyoPoster from './assets/video/tokyo.jpg';
import vFlightByAirportPoster from './assets/video/flight-by-airport.jpg';
import imgFactoryOverview from './assets/w8/factory-overview.jpg';
import imgFactoryZoom from './assets/w8/factory-zoom-protection.jpg';
import imgFactoryDetails from './assets/w8/factory-details.jpg';
import imgTpWaterlogging from './assets/w8/tp-waterlogging-sewer.jpg';
import imgTpFloodHospital from './assets/w8/tp-floodpotential-hospital.jpg';
import imgTpFireIsochrone from './assets/w8/tp-fire-isochrone.jpg';
import imgPosterShimen from './assets/w8/poster-shimen.jpg';
import imgFlightUkOverview from './assets/w8/flight-uk-overview.jpg';
import imgShotAirspace from './assets/w8/shot-airspace.jpg';
import imgNorthernRail from './assets/w8/northern-taiwan-3d-rail.png';
import imgWeather from './assets/w8/weather.png';
import imgChkClusterGap from './assets/w8/chk-cluster-gap.jpg';
import imgChkRiver from './assets/w8/chk-river.jpg';
import imgChkBoundary from './assets/w8/chk-boundary.jpg';
import imgChkDensity from './assets/w8/chk-density.jpg';
import imgDCountryA from './assets/shots/design-country-A.jpg';
import imgDLayerBoard1 from './assets/shots/design-layerboard-1.jpg';
import imgDTimeline from './assets/shots/design-timeline-1.jpg';
import imgDCapture from './assets/shots/design-capture.jpg';
import imgDLongform1 from './assets/shots/design-longform-1.jpg';
import imgDBridge1 from './assets/shots/design-bridgereview-1.jpg';
import imgCoverAis from './assets/shots/cover-ais.jpg';
import imgRecolorBefore from './assets/shots/recolor-before.jpg';
import imgRecolorAfter from './assets/shots/recolor-after.jpg';
import imgShipTime from './assets/shots/ship-u-time.jpg';
import imgShipLayers from './assets/shots/ship-u-layers.jpg';
import imgShipPopup from './assets/shots/ship-u-popup.jpg';
import imgFormPointCat from './assets/shots/form-point-cat.jpg';
import imgFormPointSize from './assets/shots/form-point-size.jpg';
import imgFormPolyAlert from './assets/shots/form-polygon-alert.jpg';
import imgFormChoroAging from './assets/shots/form-choro-aging.jpg';
import imgFormGridPrice from './assets/shots/form-grid-price.jpg';
import imgForm3dReservoir from './assets/shots/form-3d-reservoir.jpg';
import imgRatReport from './assets/shots/citizen-rat-report.jpg';
const vBus = ''; // 影片未收錄於 repo：./assets/video/bus.mp4
const vHeat = ''; // 影片未收錄於 repo：./assets/video/heat.mp4
const vLightning = ''; // 影片未收錄於 repo：./assets/video/lightning-flights.mp4
const vWind = ''; // 影片未收錄於 repo：./assets/video/wind.mp4
import vWindPoster from './assets/video/wind.jpg';
const vOcean = ''; // 影片未收錄於 repo：./assets/video/ocean.mp4
import vOceanPoster from './assets/video/ocean.jpg';
import imgFormHeatSport from './assets/shots/form-heat-sport.jpg';
import imgFormRadar from './assets/shots/form-radar.jpg';
import imgFormCloud from './assets/shots/form-cloud.jpg';
const vReach = ''; // 影片未收錄於 repo：./assets/video/rail-reach.mp4
import vReachPoster from './assets/video/rail-reach.jpg';
import imgPulseUi from './assets/shots/pulse-ui.jpg';
import imgPulseHero from './assets/shots/pulse-hero.jpg';
import imgPulseStyle from './assets/shots/pulse-op-style.jpg';
import imgStyle3d from './assets/shots/style-3d-buildings.jpg';
import imgPerfRoads from './assets/shots/perf-roads.jpg';
import imgScaleWorld from './assets/shots/scale-world-satellite.jpg';
import imgAvatar from './assets/avatar.jpg';
import imgShareDialog from './assets/shots/share-dialog.jpg';
import imgPulseNotes from './assets/shots/pulse-notes-blog.jpg';
import imgLegendSource from './assets/shots/legend-source.png';
import imgPanelBuildings from './assets/shots/panel-buildings.png';
import imgPanelZoning from './assets/shots/panel-zoning.png';
import imgPanelHeat from './assets/shots/panel-heat.png';
import imgPanelSharedAddr from './assets/shots/panel-shared-addr.png';
import imgPulseBaseDark from './assets/shots/pulse-base-dark.jpg';
import imgPulseBaseBlack from './assets/shots/pulse-base-black.jpg';
import imgPulseBaseLight from './assets/shots/pulse-base-light.jpg';
import imgPulseBaseSat from './assets/shots/pulse-base-satellite.jpg';
import imgFormPoint from './assets/shots/form-point.jpg';
import imgFormSymbol from './assets/shots/form-symbol.jpg';
import imgFormLine from './assets/shots/form-line.jpg';
import imgFormPolygon from './assets/shots/form-polygon.jpg';
import imgFormHex from './assets/shots/form-hexbin.jpg';
import imgFormRaster from './assets/shots/form-raster.jpg';
import imgForm3d from './assets/shots/form-3d.jpg';
import imgS1 from './assets/demo/s1.jpg';
import imgS2Pop from './assets/demo/s2-pop.jpg';
import imgS2Bus from './assets/demo/s2-bus.jpg';
import imgS3Pop from './assets/demo/s3-pop.jpg';
import imgS3PopLight from './assets/demo/s3-pop-light.jpg';
import imgS4Bus from './assets/demo/s4-bus.jpg';
import imgS4BusB from './assets/demo/s4-bus-b.jpg';
import imgS5Pop from './assets/demo/s5-pop.jpg';
import imgS5Bus from './assets/demo/s5-bus.jpg';
import imgS6Pop from './assets/demo/s6-pop.jpg';
import imgS6Bus from './assets/demo/s6-bus.jpg';
import imgDCountryB from './assets/shots/design-country-B-map.jpg';
import imgDCountryC from './assets/shots/design-country-C-map.jpg';
import imgDCountryE from './assets/shots/design-country-E-map.jpg';
import imgDCountryTable from './assets/shots/design-country-table.jpg';
import imgDLayerBoard from './assets/shots/design-layerboard-3.jpg';
import imgDToolbar from './assets/shots/design-toolbar.jpg';
import imgDPopup from './assets/shots/design-popup-1.jpg';
import imgDFlightUx from './assets/shots/design-flightux-1.jpg';
import imgDFlightVis from './assets/shots/design-flightvis-1.jpg';
import imgDLongform from './assets/shots/design-longform-2.jpg';
import imgDBridge from './assets/shots/design-bridgereview-2.jpg';
import imgDLegend from './assets/shots/design-legend-1.jpg';
const vTreesDiff = ''; // 影片未收錄於 repo：./assets/video/trees-diff.mp4
import vTreesDiffPoster from './assets/video/trees-diff.jpg';
const vBusDash = ''; // 影片未收錄於 repo：./assets/video/bus-dashboard.mp4
import vBusDashPoster from './assets/video/bus-dashboard.jpg';
const vMonitor = ''; // 影片未收錄於 repo：./assets/video/monitor.mp4
const vAskMap = ''; // 影片未收錄於 repo：./assets/video/ask-map.mp4
import vAskMapPoster from './assets/video/ask-map.jpg';
import vMonitorPoster from './assets/video/monitor.jpg';
const vFlightEgllArrDep = ''; // 影片未收錄於 repo：./assets/video/flight-egll-arrdep.mp4
import vFlightEgllArrDepPoster from './assets/video/flight-egll-arrdep.jpg';
import imgFlightTrailArt from './assets/w8/flight-trail-art.png';
import imgQrKit from './assets/qr-kit.png';
import imgQrData from './assets/qr-data.svg';
import imgQrGithub from './assets/contact/qr-github.png';
import imgQrThreads from './assets/contact/qr-threads.png';
import imgQrLinkedin from './assets/contact/qr-linkedin.png';
const vTreesChange = ''; // 影片未收錄於 repo：./assets/video/trees-change.mp4
import vTreesChangePoster from './assets/video/trees-change.jpg';
const vAllMoving = ''; // 影片未收錄於 repo：./assets/video/all-moving.mp4
import vAllMovingPoster from './assets/video/all-moving.jpg';
const vFlood = ''; // 影片未收錄於 repo：./assets/video/flood.mp4
import vFloodPoster from './assets/video/flood.jpg';
const vBridgeSim = ''; // 影片未收錄於 repo：./assets/video/bridge-sim.mp4
import vBridgeSimPoster from './assets/video/bridge-sim.jpg';

// Week 09 · Practice & Build（180 min）。風格沿用 week08（themes/ntut-urban.md），元件複製自 week08，不跨 slide import。
// 文字一律用 <Z>：先只寫中文，英文 span 暫放同一段中文，等中文定稿再整份翻譯（使用者 2026-11-01 決定）。
// 講者備註寫在 NOTE（以頁面元件名稱對應），notes 陣列依 default export 的頁序產生：
// 改頁序或增刪頁後跑 `node slides/week09/tools/sync-notes.mjs` 重建 notes。

const SLIDE_ID = 'week09';

const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Source+Sans+3:wght@400;500;600;700;800&family=Noto+Sans+TC:wght@400;500;700;800&family=Noto+Serif+TC:wght@700;900&display=swap';

if (typeof document !== 'undefined') {
  const upsert = (id: string, tag: 'link' | 'style') => {
    let el = document.getElementById(id);
    if (!el) {
      el = document.createElement(tag);
      el.id = id;
      document.head.appendChild(el);
    }
    return el;
  };
  const link = upsert(`osd-webfont-${SLIDE_ID}`, 'link') as HTMLLinkElement;
  link.rel = 'stylesheet';
  if (link.href !== FONT_HREF) link.href = FONT_HREF;
  const css = deckCss.replace('__CONTOURS__', contours);
  const style = upsert(`osd-styles-${SLIDE_ID}`, 'style');
  if (style.textContent !== css) style.textContent = css;

  // 語言：?lang=en 或上次的選擇；按 L 或右下按鈕切換（英文版 slides/week09-en 用 LangForce 強制英文）
  const w = window as unknown as { __ntutLangKey09?: (e: KeyboardEvent) => void };
  const setLang = (l: string) => {
    document.documentElement.dataset.lang = l;
    try {
      localStorage.setItem('deck-lang', l);
    } catch {}
    const b = document.getElementById(`lang-btn-${SLIDE_ID}`);
    if (b) b.innerHTML = l === 'en' ? '中 / <b>EN</b>' : '<b>中</b> / EN';
  };
  const toggle = () => setLang(document.documentElement.dataset.lang === 'en' ? 'zh' : 'en');
  let b = document.getElementById(`lang-btn-${SLIDE_ID}`) as HTMLButtonElement | null;
  if (!b) {
    b = document.createElement('button');
    b.id = `lang-btn-${SLIDE_ID}`;
    b.style.cssText =
      'position:fixed;right:16px;bottom:16px;z-index:2147483000;font:13px "IBM Plex Mono",monospace;color:#e8edf5;background:rgba(11,18,32,.72);border:1px solid rgba(255,255,255,.18);border-radius:4px;padding:6px 10px;cursor:pointer;opacity:.5';
    document.body.appendChild(b);
  }
  b.onclick = toggle;
  let init = 'zh';
  try {
    init = new URLSearchParams(location.search).get('lang') || localStorage.getItem('deck-lang') || 'zh';
  } catch {}
  setLang(init);
  if (w.__ntutLangKey09) window.removeEventListener('keydown', w.__ntutLangKey09);
  w.__ntutLangKey09 = (e: KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const t = e.target as HTMLElement | null;
    if (t && (t.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(t.tagName))) return;
    if (e.key === 'l' || e.key === 'L') toggle();
  };
  window.addEventListener('keydown', w.__ntutLangKey09);
}

/* ============================== kit ============================== */

// 中英成對：英文從 en.ts 的字典查（key＝中文原字串）；查不到時先顯示中文，並記進 window.__enMissing 供檢查
const CJK = /[\u3400-\u9fff\uff00-\uffef\u3000-\u303f]/;
const miss = (k: string) => {
  if (typeof window === 'undefined') return;
  const w = window as unknown as { __enMissing?: Set<string> };
  (w.__enMissing ??= new Set()).add(k);
};
const tr = (n: ReactNode): ReactNode => {
  if (typeof n === 'string') {
    const k = n.trim();
    if (!k || !CJK.test(k)) return n;
    const v = EN[k];
    if (v === undefined) {
      miss(k);
      return n;
    }
    return v;
  }
  if (Array.isArray(n)) return Children.map(n, tr);
  if (isValidElement(n)) {
    const el = n as ReactElement<{ children?: ReactNode }>;
    return el.props.children === undefined ? el : cloneElement(el, undefined, tr(el.props.children));
  }
  return n;
};
const Z = ({ children }: { children: ReactNode }) => (
  <>
    <span className="zh">{children}</span>
    <span className="en">{tr(children)}</span>
  </>
);

const PARTS = ['圖台元素', '實機展示', '細部解析', '和 AI 協作', '六階段 Demo', '學員實作', '延伸'];

const Spine = ({ now }: { now: number }) => (
  <nav className="spine" aria-hidden="true">
    {PARTS.map((p, i) => (
      <span key={p} className={i === now ? 'stn is-now' : i < now ? 'stn is-past' : 'stn'}>
        {i + 1} <Z>{p}</Z>
      </span>
    ))}
  </nav>
);

// 英文版（slides/week09-en）用 LangForce 強制英文；回到中文版時，還原使用者上次的語言選擇
export const LangForce = createContext<'en' | null>(null);

const Frame = ({ cls, children }: { cls: string; children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const force = useContext(LangForce);
  const { current, total } = useSlidePageNumber();
  useLayoutEffect(() => {
    const html = document.documentElement;
    if (force) {
      html.dataset.lang = force;
      html.dataset.langForced = '1';
    } else if (html.dataset.langForced) {
      delete html.dataset.langForced;
      let l = 'zh';
      try {
        l = localStorage.getItem('deck-lang') || 'zh';
      } catch {}
      html.dataset.lang = l;
    }
  }, [force]);
  useEffect(() => {
    const root = ref.current;
    if (!root || !root.querySelector('[data-dim]')) return;
    const sync = () => {
      const n = root.querySelectorAll('[data-osd-step="revealed"]').length;
      for (const el of root.querySelectorAll<HTMLElement | SVGElement>('[data-dim]')) {
        el.classList.toggle('is-dimmed', n >= Number(el.dataset.dim));
      }
    };
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(root, { subtree: true, attributes: true, attributeFilter: ['data-osd-step'] });
    return () => mo.disconnect();
  }, []);
  const cover = cls.includes('l-cover');
  return (
    <div className="ntut" ref={ref}>
      <div className={cls}>{children}</div>
      {!cover && (
        <span className="pgno">
          {current} / {total}
        </span>
      )}
    </div>
  );
};

// 章節頁
const Sec = ({ now, num, q, sub, time }: { now: number; num: string; q: ReactNode; sub: ReactNode; time: string }) => (
  <Frame cls="slide l-section">
    <Spine now={now} />
    <div className="num">{num}</div>
    <div>
      <div className="question">
        <Z>{q}</Z>
      </div>
      <div className="sub">
        <Z>{sub}</Z>
      </div>
      <div className="time">
        <Z>{time}</Z>
      </div>
    </div>
  </Frame>
);

// 第三章結構導引：k 傳數字時，抬頭改顯示「做一個圖台」的七個步驟，亮目前這步
const TRACK = ['底圖與框架', '資料來源', '資料檢查', '量級與格式', '上架', '畫法', '上線'];
const EXT = ['1 Ask the Map', '2 Dashboard', '3 Data Art', '4 System Presentation', '5 Civic Participation'];
const AI3 = ['1 說清楚', '2 一起決定', '3 固化成流程'];
const Track = ({ at, steps = TRACK }: { at: number; steps?: string[] }) => (
  <p className="kicker trk">
    {steps.map((x, i) => (
      <span key={x} style={{ display: 'contents' }}>
        {i > 0 && <em>→</em>}
        <span className={i === at ? 'is-now' : i < at ? 'is-past' : undefined}>
          <Z>{x}</Z>
        </span>
      </span>
    ))}
  </p>
);

// 一般頁抬頭
type HeadK = ReactNode | { ext: number; steps?: string[] };
const isExt = (k: HeadK): k is { ext: number } => typeof k === 'object' && k !== null && 'ext' in k;
const Head = ({ now, k, t }: { now: number; k: HeadK; t: ReactNode }) => (
  <>
    <Spine now={now} />
    {typeof k === 'number' ? (
      <Track at={k} />
    ) : isExt(k) ? (
      <Track at={k.ext} steps={k.steps ?? EXT} />
    ) : (
      <p className="kicker">
        <Z>{k}</Z>
      </p>
    )}
    <h2>
      <Z>{t}</Z>
    </h2>
  </>
);

const Tk = ({ children, ask }: { children: ReactNode; ask?: boolean }) => (
  <div className={ask ? 'takeaway is-ask' : 'takeaway'}>
    <Z>{children}</Z>
  </div>
);

const FigTag = ({ children }: { children: ReactNode }) => (
  <span className="fig-tag">
    <Z>{children}</Z>
  </span>
);

// 製作中佔位：素材或資料還沒到位（NEEDS_SCREENSHOT／NEEDS_VERIFIED_DATA…），正式授課前要換掉
const Need = ({ id, children }: { id: string; children?: ReactNode }) => (
  <div className="need-box">
    <span className="need">{id}</span>
    {children && <Z>{children}</Z>}
  </div>
);

type Card = { k: string; t: ReactNode; d?: ReactNode; svg?: ReactNode; focus?: boolean };
// icard 列：第一張直接出現，其餘每張一步
const Cards = ({
  cols,
  items,
  big,
  step = true,
}: {
  cols: 2 | 3 | 4 | 5;
  items: Card[];
  big?: boolean;
  step?: boolean;
}) => {
  const cards = items.map((c) => (
    <div key={c.k} className={c.focus ? 'icard is-focus' : 'icard'}>
      {c.svg}
      <span className="k">
        <Z>{c.k}</Z>
      </span>
      <span className="t">
        <Z>{c.t}</Z>
      </span>
      {c.d && (
        <span className="d">
          <Z>{c.d}</Z>
        </span>
      )}
    </div>
  ));
  return (
    <div className={`grid-${cols} grow${big ? ' is-big' : ''}`}>
      {step ? (
        <Steps>
          {cards[0]}
          {cards.slice(1).map((c, i) => (
            <Step key={i}>{c}</Step>
          ))}
        </Steps>
      ) : (
        cards
      )}
    </div>
  );
};

// 流程鏈
const Chain = ({
  nodes,
  focus,
  tight,
  style,
}: {
  nodes: string[];
  focus?: number[];
  tight?: boolean;
  style?: object;
}) => (
  <div className={tight ? 'chain is-tight' : 'chain'} style={style}>
    {nodes.map((n, i) => (
      <span key={n} style={{ display: 'contents' }}>
        {i > 0 && <div className="flow" />}
        <div className={focus?.includes(i) ? 'node is-focus' : 'node'}>
          <Z>{n}</Z>
        </div>
      </span>
    ))}
  </div>
);

// 表格：cols 給 grid 欄寬；第一列是表頭
const Tbl = ({ cols, rows, focus }: { cols: string; rows: ReactNode[][]; focus?: number }) => (
  <div className="tbl" style={{ gridTemplateColumns: cols }}>
    {rows.map((r, i) =>
      r.map((c, j) => (
        <div key={`${i}-${j}`} className={i === 0 ? 'th' : `${j === 0 ? 'b' : ''}${i === focus ? ' is-focus' : ''}`}>
          <Z>{c}</Z>
        </div>
      )),
    )}
  </div>
);

// 錄影片段：只有目前這頁才掛 <video>
const Clip = ({ src, poster, tag, cls }: { src: string; poster: string; tag?: ReactNode; cls?: string }) => {
  const active = useIsActivePage();
  return (
    <div className={cls ? `clip ${cls}` : 'clip'} style={{ backgroundImage: `url(${poster})` }}>
      {active && <video src={src} poster={poster} muted loop playsInline autoPlay />}
      {tag && <FigTag>{tag}</FigTag>}
    </div>
  );
};

// 滿版截圖 + 左下說明框
const Shot = ({
  img,
  k,
  t,
  p,
  tag,
  right,
  contain,
}: {
  img: string;
  k?: ReactNode;
  t?: ReactNode;
  p?: ReactNode;
  tag?: ReactNode;
  right?: boolean;
  contain?: boolean;
}) => (
  <Frame cls="slide is-night l-map">
    <div className={contain ? 'shot is-contain' : 'shot'} style={{ backgroundImage: `url(${img})` }}>
      {tag && <FigTag>{tag}</FigTag>}
    </div>
    {(k || t || p) && (
      <div className={right ? 'map-caption is-right' : 'map-caption'}>
        {k && (
          <p className="kicker">
            <Z>{k}</Z>
          </p>
        )}
        {t && (
          <h2>
            <Z>{t}</Z>
          </h2>
        )}
        {p && (
          <p>
            <Z>{p}</Z>
          </p>
        )}
      </div>
    )}
  </Frame>
);

// 一圖一頁導覽：左清單只亮目前項，右邊放大截圖或影片
type TourItem = {
  k: string;
  t: ReactNode;
  d?: ReactNode;
  img?: string;
  video?: string;
  poster?: string;
  ratio?: number;
  tag?: ReactNode;
  need?: string;
  body?: ReactNode;
  fit?: 'contain';
};
const Tour = ({
  now,
  k,
  t,
  items,
  on,
  last,
  night,
  wide,
}: {
  now: number;
  k: HeadK;
  t: ReactNode;
  items: TourItem[];
  on: number;
  last?: ReactNode;
  night?: boolean;
  wide?: boolean;
}) => {
  const cur = items[on];
  return (
    <Frame cls={night ? 'slide is-night is-col' : 'slide is-col'}>
      <Head now={now} k={k} t={t} />
      <div
        className={`ptour grow${cur.video ? ' is-clip' : ''}${items.length > 5 ? ' is-many' : ''}${wide ? ' is-wide' : ''}`}
      >
        <div className="pt-list">
          {items.map((p, i) => (
            <div key={p.k} className={i === on ? 'pt-item is-on' : 'pt-item'}>
              <span className="k">
                <Z>{p.k}</Z>
              </span>
              <span className="t">
                <Z>{p.t}</Z>
              </span>
              {p.d && (items.length < 4 || i === on) && (
                <span className="d">
                  <Z>{p.d}</Z>
                </span>
              )}
            </div>
          ))}
          {last && on === items.length - 1 && (
            <Steps>
              <Step>
                <Tk>{last}</Tk>
              </Step>
            </Steps>
          )}
        </div>
        {cur.body ? (
          <div className="pt-body">{cur.body}</div>
        ) : cur.need ? (
          <Need id={cur.need}>{cur.t}</Need>
        ) : cur.video ? (
          <Clip src={cur.video} poster={cur.poster ?? ''} tag={cur.tag} cls={cur.fit ? 'is-contain' : undefined} />
        ) : (
          <div
            className={`pt-fig fig${(cur.ratio ?? 0) > 2 ? ' is-pano' : ''}`}
            style={{
              backgroundImage: `url(${cur.img})`,
              aspectRatio: cur.ratio ?? 16 / 9,
              ...((cur.ratio ?? 16 / 9) < 1.7
                ? { height: '100%', width: 'auto', maxWidth: '100%', justifySelf: 'center' }
                : {}),
            }}
          >
            {cur.tag && <FigTag>{cur.tag}</FigTag>}
          </div>
        )}
      </div>
    </Frame>
  );
};

// 標註截圖：x、y 為圖片寬高百分比
type Pin = {
  n: string;
  x: number;
  y: number;
  label: ReactNode;
  left?: boolean;
  blue?: boolean;
  w?: number;
  h?: number;
  at?: 'tl' | 'r' | 'l';
};
const Annot = ({ img, ratio, pins, tag }: { img: string; ratio: number; pins: Pin[]; tag?: ReactNode }) => (
  <div className="annot" style={{ backgroundImage: `url(${img})`, aspectRatio: ratio }}>
    {pins.map((p) =>
      p.w ? (
        <span
          key={p.n}
          className={`hbox at-${p.at ?? 'tl'}`}
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${p.w}%`, height: `${p.h}%` }}
        >
          <i>{p.n}</i>
        </span>
      ) : (
        <span
          key={p.n}
          className={`pin${p.left ? ' is-left' : ''}${p.blue ? ' is-blue' : ''}`}
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
        >
          <i>{p.n}</i>
          <b>
            <Z>{p.label}</Z>
          </b>
        </span>
      ),
    )}
    {tag && <FigTag>{tag}</FigTag>}
  </div>
);

const Pill = ({ kind }: { kind: 'live' | 'poc' | 'concept' }) => (
  <span className={`pill is-${kind}`}>{kind === 'live' ? 'LIVE' : kind === 'poc' ? 'POC' : 'CONCEPT'}</span>
);

/* ============================== pages ============================== */

const NOTE: Record<string, string> = {};

// ---------- 1 · 圖台元素（S01–S04） ----------

const S01Cover: Page = () => (
  <Frame cls="slide is-night l-cover">
    <img className="cover-art" src={imgCoverAis} alt="" />
    <p className="kicker">NTUT · Urban Dynamic Data Visualization · Week 09</p>
    <h1>
      From Urban Data
      <br />
      to a Working GIS App
    </h1>
    <p className="lede">
      <Z>See it → Understand it → Build it</Z>
    </p>
    <div className="meta">
      <span>Week 08 · Concepts &amp; Cases</span> <span>Week 09 · Practice &amp; Build</span>
    </div>
  </Frame>
);
NOTE.S01Cover = '';

// 講者介紹（沿用 week08）
const SIntro: Page = () => (
  <Frame cls="slide is-col">
    <div className="intro grow">
      <div className="avatar">
        <img src={imgAvatar} alt="migu" />
      </div>
      <div className="who">
        <p className="kicker">Hello</p>
        <h2>
          <Z>Hi，我是 migu</Z>
        </h2>
        <p className="role">
          <Z>資料科學家</Z>
        </p>
        <Steps>
          <div className="bio">
            <b>
              <Z>大學</Z>
            </b>
            <span>
              <Z>都市計畫</Z>
            </span>
          </div>
          <Step>
            <div className="bio">
              <b>
                <Z>畢業之後</Z>
              </b>
              <span>
                <Z>走資料分析，曾任職線上教育平台、金融業、電商</Z>
              </span>
            </div>
          </Step>
          <Step>
            <div className="bio is-focus">
              <b>
                <Z>這一年</Z>
              </b>
              <span>
                <Z>重新研究都市：Mini Taiwan Pulse、Flight Arc</Z>
              </span>
            </div>
          </Step>
        </Steps>
      </div>
    </div>
  </Frame>
);
NOTE.SIntro = '';

const AGENDA: [string, string, number, string, string?][] = [
  ['01', '圖台元素', 6, '一個 GIS 圖台，由哪些零件組成？'],
  ['02', '實機展示', 10, '先看成品：Mini Taiwan Pulse'],
  ['03', '細部解析', 22, '做一個圖台，要依序決定哪些事？'],
  ['04', '和 AI 協作', 9, '說清楚 → 一起決定 → 固化成流程'],
  ['05', '六階段 Demo', 20, '同一個地圖骨架，兩種資料故事', 'is-case'],
  ['06', '學員實作', 105, '105 分鐘，做出一張會變的地圖', 'is-case'],
  ['07', '延伸', 8, '同一套資料與地圖，還能長成什麼？', 'is-wrap'],
];
const SAgenda: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={0} />
    <p className="kicker">Week 09 · 180 min</p>
    <h2>
      <Z>今天的大綱</Z>
    </h2>
    <div className="agenda is-w09 grow">
      {AGENDA.map(([n, nm, m, q, c]) => (
        <div key={n} className={c ? `row ${c}` : 'row'}>
          <span className="n">
            <Z>{n}</Z>
          </span>
          <span className="nm">
            <Z>{nm}</Z>
          </span>
          <span className="bar" style={{ ['--m' as string]: String(m) }}></span>
          <span className="q">
            <Z>{q}</Z>
          </span>
        </div>
      ))}
    </div>
  </Frame>
);
NOTE.SAgenda = '';

const S02Bridge: Page = () => (
  <Frame cls="slide is-col">
    <Head now={0} k="從第一堂到第二堂" t="從研究，走到產品" />
    <Chain
      nodes={['System', 'Question', 'Evidence', 'Data', 'GIS App', 'Insight', 'Action']}
      focus={[3, 4]}
      tight
      style={{ marginTop: 40 }}
    />
    <div className="grid-2 grow" style={{ marginTop: 48 }}>
      <div className="icard txt">
        <span className="k">
          <Z>WEEK 08 · 方法</Z>
        </span>
        <span className="t">
          <Z>問題 → 證據 → 資料</Z>
        </span>
        <span className="d">
          <Z>四條動態路徑：Change／Flow／Propagation／Scenario</Z>
        </span>
      </div>
      <div className="icard txt is-focus">
        <span className="k">
          <Z>WEEK 09 · 交付</Z>
        </span>
        <span className="t">
          <Z>一個本機可操作的 GIS 網頁</Z>
        </span>
        <span className="d">
          <Z>真實資料 + 地圖 + 會變的狀態 + 驗收紀錄</Z>
        </span>
      </div>
    </div>
    <Steps>
      <Step>
        <Tk>GIS 不只是地圖上的一層，而是把問題、資料、視覺與互動組合起來的系統。</Tk>
      </Step>
    </Steps>
  </Frame>
);
NOTE.S02Bridge = '';

const SEC1: Page = () => (
  <Sec
    now={0}
    num="01"
    q={
      <>
        一個 GIS 圖台，
        <br />
        會由哪些零件組成？
      </>
    }
    sub="先認識部位，不急著講原理"
    time="0–6 min · GIS 圖台元素導覽"
  />
);
NOTE.SEC1 = '';

// ---------- 3 · 細部解析：概念頁 ----------

const SEC3: Page = () => (
  <Sec
    now={2}
    num="03"
    q="做一個圖台，要依序決定哪些事？"
    sub="底圖與框架 → 資料 → 檢查 → 量級 → 上架 → 畫法 → 上線"
    time="16–38 min · 圖台細部解析"
  />
);
NOTE.SEC3 = '';

const ROAD: [string, string][] = [
  ['底圖與框架', '舞台：用哪家地圖、什麼風格'],
  ['資料來源', '演員：資料從誰來、會不會變'],
  ['資料檢查', '位置、時間、數字、筆數對不對'],
  ['量級與格式', '資料有多大、用什麼格式放'],
  ['上架', '把資料接進地圖'],
  ['畫法', '點線面、熱區、動態怎麼畫'],
  ['上線', '架構、費用、讓人找得到'],
];
const Road = ({ at, t }: { at: number; t: ReactNode }) => (
  <Frame cls="slide is-col">
    <Head now={2} k="第三章 · 做一個圖台的順序" t={t} />
    <div className="road grow">
      {ROAD.map(([a, b], i) => (
        <div key={a} className={i === at ? 'rd is-now' : i < at ? 'rd is-past' : 'rd'}>
          <span className="n">{String(i + 1).padStart(2, '0')}</span>
          <span className="a">
            <Z>{a}</Z>
          </span>
          <span className="b">
            <Z>{b}</Z>
          </span>
        </div>
      ))}
    </div>
  </Frame>
);
const S07Road: Page = () => <Road at={0} t="七個步驟，由上而下逐步處理" />;
NOTE.S07Road = '';
const S10Road: Page = () => <Road at={1} t="舞台搭好了，接下來放演員：資料" />;
NOTE.S10Road = '';

const S08Layers: Page = () => (
  <Frame cls="slide is-col">
    <Head now={2} k={0} t="一張 GIS 應用，大概流程是這樣" />
    <div className="arch grow">
      <div className="ab" style={{ gridArea: 'a' }}>
        <span className="k">
          <Z>底圖</Z>
        </span>
        <span className="t">
          <Z>地理資料</Z>
        </span>
        <span className="d">
          <Z>道路、水系、地名</Z>
        </span>
      </div>
      <div className="ar" style={{ gridArea: 'x1' }}>
        →
      </div>
      <div className="ab" style={{ gridArea: 'b' }}>
        <span className="k">
          <Z>底圖</Z>
        </span>
        <span className="t">
          <Z>底圖樣式與圖磚</Z>
        </span>
        <span className="d">
          <Z>把地理資料畫成舞台</Z>
        </span>
      </div>
      <div className="ab is-mine" style={{ gridArea: 'c' }}>
        <span className="k">
          <Z>資料</Z>
        </span>
        <span className="t">
          <Z>你的資料</Z>
        </span>
        <span className="d">
          <Z>點位、路線、範圍、時間</Z>
        </span>
      </div>
      <div className="ar" style={{ gridArea: 'x2' }}>
        →
      </div>
      <div className="ab is-mine" style={{ gridArea: 'd' }}>
        <span className="k">
          <Z>資料</Z>
        </span>
        <span className="t">
          <Z>放在讀得到的地方</Z>
        </span>
        <span className="d">
          <Z>網站資料夾、雲端儲存、API</Z>
        </span>
      </div>
      <div className="ar is-in" style={{ gridArea: 'x3' }}>
        →
      </div>
      <div className="ab is-focus" style={{ gridArea: 'e' }}>
        <span className="k">
          <Z>框架</Z>
        </span>
        <span className="t">
          <Z>渲染框架</Z>
        </span>
        <span className="d">
          <Z>在瀏覽器裡把底圖和資料一起畫出來</Z>
        </span>
        <span className="d">
          <Z>Google Maps · Mapbox · MapLibre · Leaflet</Z>
        </span>
      </div>
      <div className="ar is-in" style={{ gridArea: 'x4' }}>
        →
      </div>
      <div className="ab is-out" style={{ gridArea: 'f' }}>
        <span className="t">
          <Z>使用者看到的地圖</Z>
        </span>
      </div>
    </div>
    <Steps>
      <Step>
        <Tk>上面一排是舞台，下面一排是演員；兩排最後都交給同一個框架來畫。</Tk>
      </Step>
    </Steps>
  </Frame>
);
NOTE.S08Layers = '';

const S11Sources: Page = () => (
  <Frame cls="slide is-col">
    <Head now={2} k={1} t="資料從誰來？是靜態、動態，還是自己再加工？" />
    <div className="grow src-tbl">
      <Tbl
        cols="330px minmax(0,1fr) minmax(0,1.15fr) minmax(0,1fr)"
        rows={[
          ['來源 ＼ 性質', '靜態圖層', '動態（持續收集）', '自己再加工'],
          ['台灣政府', '人口、水庫、水源保護區', '公車、船舶 AIS、急診', '—'],
          ['台灣企業', '—', '台電即時發電', '—'],
          ['國際組織', '每日衛星影像', '全球漁船、地震', '—'],
          ['學術論文', '樹冠高度、全球建物', '—', '—'],
          ['開放資料衍生', '—', '—', '魚塭、樹木增減、熱島'],
          ['自建收集器', '—', '公車、船舶快照累積成歷史', '—'],
          ['公民回報', '田野調查', '見鼠地圖、市民通報', '—'],
        ]}
      />
    </div>
  </Frame>
);
NOTE.S11Sources = '';

type Way = { k: string; t: string; flow: string[]; rows: [string, string][]; focus?: boolean };
const WAYS: Way[] = [
  {
    k: '01',
    t: '直接讀檔',
    flow: ['檔案', '整包讀進瀏覽器'],
    rows: [
      ['什麼時候讀', '打開網頁時'],
      ['資料怎麼更新', '改檔、重新上傳'],
      ['檢查在哪做', '上傳前自己檢查'],
      ['例子', '今天的人口 GeoJSON'],
    ],
  },
  {
    k: '02',
    t: '自動產生檔案',
    flow: ['排程', '產生新檔', '瀏覽器讀最新'],
    rows: [
      ['什麼時候讀', '打開時讀最新一份'],
      ['資料怎麼更新', '收集器定時產生'],
      ['檢查在哪做', '產檔時自動檢查'],
      ['例子', '公車每 2 分鐘快照'],
    ],
  },
  {
    k: '03',
    t: '需要時才讀',
    flow: ['瀏覽器', '只拿看得到的那塊'],
    rows: [
      ['什麼時候讀', '移動、縮放、篩選時'],
      ['資料怎麼更新', '更新圖磚或資料庫'],
      ['檢查在哪做', '進圖磚或資料庫前'],
      ['例子', 'Pulse 全台圖層'],
    ],
    focus: true,
  },
];
const S19Arch: Page = () => (
  <Frame cls="slide is-col">
    <Head now={2} k={6} t="資料怎麼到使用者眼前：三種方式" />
    <div className="ways grow">
      {WAYS.map((w) => (
        <div key={w.k} className={w.focus ? 'way is-focus' : 'way'}>
          <span className="k">
            <Z>{w.k}</Z>
          </span>
          <span className="t">
            <Z>{w.t}</Z>
          </span>
          <div className="wflow">
            {w.flow.map((f, i) => (
              <span key={f} style={{ display: 'contents' }}>
                {i > 0 && <em>→</em>}
                <b>
                  <Z>{f}</Z>
                </b>
              </span>
            ))}
          </div>
          <dl>
            {w.rows.map(([a, b]) => (
              <span key={a} style={{ display: 'contents' }}>
                <dt>
                  <Z>{a}</Z>
                </dt>
                <dd>
                  <Z>{b}</Z>
                </dd>
              </span>
            ))}
          </dl>
        </div>
      ))}
    </div>
  </Frame>
);
NOTE.S19Arch = '';

const S19Deploy: Page = () => (
  <Frame cls="slide is-col">
    <Head now={2} k={6} t="上線：靜態站，還是動態站？" />
    <div className="grid-2 grow">
      <div className="icard txt">
        <span className="k">
          <Z>靜態站 · 只放檔案</Z>
        </span>
        <span className="t">
          <Z>HTML、JS、GeoJSON、圖磚</Z>
        </span>
        <span className="d">
          <Z>放在 Cloudflare Pages、GitHub Pages</Z>
        </span>
        <span className="d">
          <Z>✓ 便宜、快、幾乎不用維運</Z>
        </span>
        <span className="d">
          <Z>✗ 本身不存資料，也沒有受保護的 API</Z>
        </span>
        <span className="d">
          <Z>＋ 需要時另接外部 API、Serverless Functions 或資料庫</Z>
        </span>
        <span className="d">
          <Z>例：這份簡報、課程網站</Z>
        </span>
      </div>
      <div className="icard txt is-focus">
        <span className="k">
          <Z>動態站 · 有後端</Z>
        </span>
        <span className="t">
          <Z>後端程式＋資料庫</Z>
        </span>
        <span className="d">
          <Z>放在雲端主機、容器、Supabase</Z>
        </span>
        <span className="d">
          <Z>✓ 能查詢、登入、收回報、接即時資料</Z>
        </span>
        <span className="d">
          <Z>✗ 主機要錢，要維運、要顧資安</Z>
        </span>
        <span className="d">
          <Z>例：Mini Taiwan Pulse 主站</Z>
        </span>
      </div>
    </div>
    <Steps>
      <Step>
        <Tk>先用靜態站上線；需要存資料或保護金鑰時，再接 Functions 或後端。</Tk>
      </Step>
    </Steps>
  </Frame>
);
NOTE.S19Deploy = '';

const PERF_SRC: [string, string, string, string][] = [
  ['01 · 重畫', '沒變的也在重畫', '只在時間或資料變了才畫', 'Flight Arc 暫停時 CPU 33% → 0.2%'],
  ['02 · 幀數', '背景也跑滿 60fps', '降到 20–30fps；切走分頁就停', 'Terrain 背景約 100fps → 30fps'],
  ['03 · 重複', '每一幀都重算、重建', '先算好、快取，只改有變的', 'Flight Arc 清除篩選 4.4 秒 → 0.4 秒'],
  ['04 · 資料量', '一次把全部載進來', '圖磚、依縮放分級、簡化形狀', '警察等時圈 26,644 片 → 73 片'],
];
const S19Perf: Page = () => (
  <Frame cls="slide is-col">
    <Head now={2} k={6} t="效能也是很重要的，要讓使用者順利播放" />
    <div className="perf grow">
      <div className="pf-h">
        <span />
        <span>
          <Z>症狀</Z>
        </span>
        <span>
          <Z>怎麼改</Z>
        </span>
        <span>
          <Z>實際改前 → 改後</Z>
        </span>
      </div>
      {PERF_SRC.map(([k, a, b, c]) => (
        <div key={k} className="pf-r">
          <b>
            <Z>{k}</Z>
          </b>
          <span>
            <Z>{a}</Z>
          </span>
          <span className="fix">
            <Z>{b}</Z>
          </span>
          <span className="num">
            <Z>{c}</Z>
          </span>
        </div>
      ))}
    </div>
  </Frame>
);
NOTE.S19Perf = '';

const PERF_CASES = [
  {
    k: '船舶 AIS',
    img: imgShipLayers,
    sym: '船、航班、公車、列車：各自開都順，四層一起開就卡',
    why: '時間放在 React，每一幀整個 App 重畫',
    num: '每秒重畫 60 次 → 4 次',
  },
  {
    k: '3D 建物',
    img: imgStyle3d,
    sym: '拖曳鏡頭時一頓一頓',
    why: '不是下載慢：每來一塊地形，就把 300 萬個頂點全部重貼',
    num: '42 次重算 → 只做 9 次',
  },
  {
    k: '路網',
    img: imgPerfRoads,
    sym: '全台 55 萬條線、檔案太大',
    why: '一次載全部；改成圖磚、依縮放分級',
    num: '省道 44MB → 9.3MB',
  },
];
const S19PerfCases: Page = () => (
  <Frame cls="slide is-col">
    <Head now={2} k={6} t="實際遇過的三個卡頓" />
    <div className="pcase grow">
      {PERF_CASES.map((c) => (
        <div key={c.k} className="pc">
          <div className="th" style={c.img ? { backgroundImage: `url(${c.img})` } : undefined}>
            <span>
              <Z>{c.k}</Z>
            </span>
          </div>
          <span className="sym">
            <Z>{c.sym}</Z>
          </span>
          <span className="why">
            <Z>{c.why}</Z>
          </span>
          <span className="num">
            <Z>{c.num}</Z>
          </span>
        </div>
      ))}
    </div>
  </Frame>
);
NOTE.S19PerfCases = '';

const MEASURE_STEPS = [
  '關掉所有圖層',
  '按暫停，不要動地圖',
  '開 DevTools Performance，錄 5 秒',
  '什麼都沒做，畫面還一直在畫 → 有浪費',
];
const S19PerfMeasure: Page = () => (
  <Frame cls="slide is-col">
    <Head now={2} k={6} t="先量，再改：一次關一項，找出真正的瓶頸" />
    <div className="pm grow">
      <div className="pm-l">
        <div className="bars">
          <span className="lbl">
            <Z>Flight Arc · 關掉一項，fps 變多少</Z>
          </span>
          <div className="bar">
            <span>
              <Z>關掉地形</Z>
            </span>
            <i style={{ width: '2%' }} />
            <em>+1</em>
          </div>
          <div className="bar is-hot">
            <span>
              <Z>關掉靜態軌跡</Z>
            </span>
            <i style={{ width: '100%' }} />
            <em>+85</em>
          </div>
        </div>
        <div className="pm-stats">
          <div>
            <b>38 → 57</b>
            <span>
              <Z>fps，瓶頸修完</Z>
            </span>
          </div>
          <div>
            <b>98.7% → 24%</b>
            <span>
              <Z>主執行緒忙碌</Z>
            </span>
          </div>
        </div>
      </div>
      <Steps>
        <Step>
          <div className="pm-r">
            <span className="lbl">
              <Z>學生版 · 5 秒檢查</Z>
            </span>
            {MEASURE_STEPS.map((x, i) => (
              <div key={x} className={i === 3 ? 'pm-s is-focus' : 'pm-s'}>
                <span className="n">{i + 1}</span>
                <span className="t">
                  <Z>{x}</Z>
                </span>
              </div>
            ))}
          </div>
        </Step>
      </Steps>
    </div>
  </Frame>
);
NOTE.S19PerfMeasure = '';

const S19PerfAI: Page = () => (
  <Frame cls="slide is-col">
    <Head now={2} k={6} t="請 AI 優化效能，要這樣說" />
    <div className="grid-2 grow" style={{ gridTemplateColumns: 'minmax(0,1.25fr) minmax(0,1fr)', marginTop: 24 }}>
      <div className="pcard ai-perf">
        <span className="lbl">
          <Z>Prompt 範例</Z>
        </span>
        <Z>
          開著船舶圖層拖時間軸會卡。先不要改，用 Performance 錄 5
          秒，告訴我每一幀在做什麼、哪裡最花時間。修改時不能刪資料、不能改變畫面結果；改完給我改前改後的 fps 與 CPU。
        </Z>
      </div>
      <div className="ai-warn">
        {[
          ['描述症狀', '哪個圖層、做什麼動作時卡'],
          ['先量再改', '沒有數字，不算變快'],
          ['守住結果', '為了快而刪資料，要寫進限制'],
          ['會動的別硬降', '列車加節流，結果停住'],
        ].map(([a, b]) => (
          <div key={a} className="aw">
            <b>
              <Z>{a}</Z>
            </b>
            <span>
              <Z>{b}</Z>
            </span>
          </div>
        ))}
      </div>
    </div>
  </Frame>
);
NOTE.S19PerfAI = '';

const S19Cost: Page = () => (
  <Frame cls="slide is-col">
    <Head now={2} k={6} t="一個 GIS 服務，哪些地方會花錢？" />
    <div className="grow">
      <Tbl
        cols="280px minmax(0,1.15fr) minmax(0,1fr)"
        focus={1}
        rows={[
          ['項目', '怎麼算錢', '要注意'],
          ['資料', '商業資料、高解析衛星影像要買；免費 API 有額度', '授權能不能公開展示'],
          ['底圖服務', 'Mapbox、Google 依地圖載入次數計費', '嵌入別的網頁，每開一次也算'],
          ['網站與檔案', '靜態站多半免費；大檔看儲存與請求', '大檔切圖磚、設好快取'],
          ['資料庫', '方案月費、容量', '只放真的要查詢的資料'],
          ['收集器與排程', '主機開著的時間', '只有要持續收資料才需要'],
          ['網域', '每年續費', '換網址會讓舊連結失效'],
        ]}
      />
    </div>
  </Frame>
);
NOTE.S19Cost = '';

const SEO_ITEMS = [
  ['01 · 標題與描述', '搜尋結果顯示的那兩行', '<title>、meta description'],
  ['02 · 原始 HTML 要有字', '地圖在 canvas 裡，爬蟲看到白紙', '補一個 h1 和「這張圖在回答什麼」'],
  ['03 · robots.txt 與 sitemap', '告訴搜尋引擎哪些頁可以收', '不存在的頁回 404，不要都回首頁'],
  ['04 · 一篇一個網址', '想被引用的結論，要有自己的頁面', '彈窗裡的文字沒有網址，搜不到'],
];
const S20Seo: Page = () => (
  <Frame cls="slide is-col">
    <Head now={2} k={6} t="讓別人找得到：SEO 要設定什麼？" />
    <div className="seo grow">
      <div className="seo-l">
        {SEO_ITEMS.map(([k, t, d], i) => (
          <div key={k} className={i === 3 ? 'seo-i is-focus' : 'seo-i'}>
            <span className="k">
              <Z>{k}</Z>
            </span>
            <span className="t">
              <Z>{t}</Z>
            </span>
            <span className="d">
              <Z>{d}</Z>
            </span>
          </div>
        ))}
      </div>
      <div className="seo-fig fig" style={{ backgroundImage: `url(${imgPulseNotes})` }}>
        <FigTag>Pulse 筆記 · 每篇一個網址</FigTag>
      </div>
    </div>
  </Frame>
);
NOTE.S20Seo = '';

const S20Share: Page = () => (
  <Frame cls="slide is-col">
    <Head now={2} k={6} t="讓別人分享得出去" />
    <div className="seo grow">
      <div className="seo-l">
        <div className="seo-i is-focus">
          <span className="k">
            <Z>01 · 網址記住畫面</Z>
          </span>
          <span className="t">
            <Z>打開連結，就是同一個畫面</Z>
          </span>
          <span className="d">
            <Z>?v=1&amp;lng&amp;lat&amp;z&amp;layers 記住位置、圖層、時間</Z>
          </span>
        </div>
        <div className="seo-i">
          <span className="k">
            <Z>02 · 預覽圖</Z>
          </span>
          <span className="t">
            <Z>貼到 LINE、Threads 有圖卡</Z>
          </span>
          <span className="d">
            <Z>og:image：選一張最有代表性的畫面</Z>
          </span>
        </div>
        <div className="seo-i">
          <span className="k">
            <Z>03 · 嵌入</Z>
          </span>
          <span className="t">
            <Z>放進文章與簡報</Z>
          </span>
          <span className="d">
            <Z>/embed 只開放嵌入頁，主站維持同源</Z>
          </span>
        </div>
      </div>
      <div className="seo-fig fig is-night-fig" style={{ backgroundImage: `url(${imgShareDialog})` }}>
        <FigTag>Pulse · 分享目前畫面</FigTag>
      </div>
    </div>
  </Frame>
);
NOTE.S20Share = '';

// 真實踩坑卡：Problem → Root cause → Fix → Takeaway
const Pit = ({
  id,
  title,
  rows,
  src,
}: {
  id: string;
  title: ReactNode;
  rows: [ReactNode, ReactNode, ReactNode, ReactNode];
  src: string;
}) => (
  <div className="icard txt" style={{ gap: 18 }}>
    <span className="k">{id}</span>
    <span className="t" style={{ fontSize: 46 }}>
      <Z>{title}</Z>
    </span>
    {(['症狀', '原因', '修法', '帶走'] as const).map((h, i) => (
      <span
        key={h}
        className="d"
        style={{
          fontSize: 33,
          lineHeight: 1.4,
          color: i === 3 ? 'var(--ink)' : undefined,
          fontWeight: i === 3 ? 700 : undefined,
        }}
      >
        <b className="mono" style={{ color: i === 3 ? 'var(--orange)' : 'var(--blue)', fontSize: 24, marginRight: 14 }}>
          <Z>{h}</Z>
        </b>
        <Z>{rows[i]}</Z>
      </span>
    ))}
    <span className="mono" style={{ fontSize: 20, color: 'var(--ink-mute)', marginTop: 'auto' }}>
      {src}
    </span>
  </div>
);

const S09Pick: Page = () => (
  <Frame cls="slide is-col">
    <Head now={2} k={0} t="做地圖要選兩件事：用什麼引擎畫，底圖從哪裡來" />
    <div className="grow tbl-nowrap pick-tbl">
      <Tbl
        cols="300px minmax(0,1fr) minmax(0,1fr) minmax(0,1.1fr)"
        focus={3}
        rows={[
          ['引擎（程式庫）', '底圖從哪來', '帳號與費用', '適合'],
          ['Google Maps', '只能用 Google 底圖', '要金鑰與計費帳號', '熟悉的街道圖、地點搜尋'],
          ['Mapbox', '多半搭 Mapbox 樣式', '要金鑰，超過免費額度計費', '精緻底圖、3D'],
          [
            'MapLibre',
            '另外選：免金鑰的開放樣式，或要金鑰的商用圖磚',
            '引擎開源免費；底圖看來源',
            '課堂實作、3D、自己控制成本',
          ],
          ['Leaflet', '另外選：一般點陣圖磚', '引擎開源免費；底圖看來源', '輕量的點位小工具'],
        ]}
      />
    </div>
    <Steps>
      <Step>
        <Tk>今天實作：MapLibre 畫，底圖用免金鑰的 OpenFreeMap；引擎和底圖可以分開換。</Tk>
      </Step>
    </Steps>
  </Frame>
);
NOTE.S09Pick = '';

// S09Pick 的決策版：三個問題選引擎（使用者 2026-11-03 要求多一頁）
const PICK_FLOW: { q: string; a: string; t: string; d: string; ex: string; focus?: boolean }[] = [
  { q: '需要街景或地點搜尋？', a: '是', t: 'Google Maps', d: '大家最熟悉、地點資料最齊', ex: '例：店家據點、找地址' },
  { q: '需要 3D、旋轉傾斜，或上萬筆資料？', a: '否', t: 'Leaflet', d: '最簡單，接一般點陣圖磚', ex: '例：tree-report 行道樹報告' },
  { q: '願意付費換精緻底圖？', a: '是', t: 'Mapbox', d: '樣式最精緻，可視覺化調色', ex: '例：Pulse 主站、Flight Arc' },
  { q: '其他情況', a: '', t: 'MapLibre', d: '開源免費、能做 3D', ex: '例：Pulse 嵌入頁、今天的實作', focus: true },
];
const S09How: Page = () => (
  <Frame cls="slide is-col">
    <Head now={2} k={0} t="那要怎麼選？依序問三個問題" />
    <div className="pick-flow grow">
      <Steps>
        {PICK_FLOW.map((r, i) => (
          <Step key={r.t}>
            <div className={r.focus ? 'pf-row is-focus' : 'pf-row'}>
              <div className="pf-q">
                <span className="n">{r.a ? `Q${i + 1}` : '…'}</span>
                <Z>{r.q}</Z>
              </div>
              <div className="pf-a">{r.a ? <Z>{r.a}</Z> : ''} →</div>
              <div className="pf-r">
                <span className="t">{r.t}</span>
                <span className="d">
                  <Z>{r.d}</Z>
                </span>
                <span className="ex">
                  <Z>{r.ex}</Z>
                </span>
              </div>
            </div>
          </Step>
        ))}
      </Steps>
    </div>
  </Frame>
);
NOTE.S09How = '';

const S10Code: Page = () => (
  <Frame cls="slide is-col">
    <Head now={2} k={0} t="底圖每一層，都能自己改" />
    <div className="grid-2 grow" style={{ alignItems: 'center' }}>
      <div
        className="fig"
        style={{ backgroundImage: `url(${imgRecolorBefore})`, backgroundSize: 'cover', aspectRatio: 16 / 10 }}
      >
        <FigTag>暗底：海和河改成紅色（示意）</FigTag>
      </div>
      <div
        className="fig"
        style={{ backgroundImage: `url(${imgRecolorAfter})`, backgroundSize: 'cover', aspectRatio: 16 / 10 }}
      >
        <FigTag>白底：道路改成橘色（示意）</FigTag>
      </div>
    </div>
    <Steps>
      <Step>
        <Tk>選 MapLibre 或 Mapbox，水、道路、地名的顏色和顯示與否，都能調成你要的樣子。</Tk>
      </Step>
    </Steps>
  </Frame>
);
NOTE.S10Code = '';

const tb = (rows: ReactNode[][], cols = 'minmax(0,1fr) minmax(0,0.8fr) minmax(0,1.3fr)') => (
  <Tbl cols={cols} rows={rows} />
);
const GOV_MORE = [
  '中央氣象署',
  '環境部',
  '水利署',
  '健保署',
  '疾管署',
  '內政部 TGOS',
  '戶政司',
  '農業部',
  '航港局',
  '公路局',
  '國土管理署',
  '核安會',
  '國家災害防救科技中心',
  '港灣海氣象',
  '臺北市政府',
];
const SRC_ITEMS: TourItem[] = [
  {
    k: '01',
    t: '台灣政府',
    d: '申請帳號或金鑰，拿到 API 就能開始探索',
    body: (
      <div className="govwall">
        <div className="gw-main">
          <div className="icard txt is-focus">
            <span className="k">
              <Z>交通 · 要申請帳號</Z>
            </span>
            <span className="t">TDX</span>
            <span className="d">
              <Z>公車、台鐵、高鐵、國道、船舶</Z>
            </span>
          </div>
          <div className="icard txt is-focus">
            <span className="k">
              <Z>總目錄 · 免申請</Z>
            </span>
            <span className="t">data.gov.tw</span>
            <span className="d">
              <Z>七萬多筆資料，從這裡找各機關</Z>
            </span>
          </div>
        </div>
        <div className="gw-more">
          {GOV_MORE.map((x) => (
            <span key={x} className="chip">
              <Z>{x}</Z>
            </span>
          ))}
        </div>
      </div>
    ),
  },
  {
    k: '02',
    t: '台灣企業',
    d: '公司公開的即時資料',
    body: tb(
      [
        ['資料', '來源', '更新'],
        ['即時發電', '台電', '每 10 分鐘'],
        ['落雷', '台電', '持續'],
      ],
      'minmax(0,1fr) minmax(0,1fr) minmax(0,1fr)',
    ),
  },
  {
    k: '03',
    t: '國際組織',
    d: '全球尺度，台灣也在範圍內',
    body: tb([
      ['平台', '申請', '可以做的圖層'],
      ['Global Fishing Watch', '金鑰', '全球漁船活動'],
      ['Copernicus 海洋', '帳號', '海溫、洋流'],
      ['USGS', '免', '全球地震'],
      ['NASA GIBS', '免', '每日衛星影像'],
    ]),
  },
  {
    k: '04',
    t: '學術論文',
    d: '研究團隊公開的資料集，多半是靜態',
    body: tb(
      [
        ['資料', '出處', '要注意'],
        ['樹冠高度（1 公尺）', 'Meta × WRI', '是哪一年的影像'],
        ['全球建物', 'TUM GlobalBuildingAtlas', '模型推估，不是實測'],
      ],
      'minmax(0,1fr) minmax(0,1.1fr) minmax(0,1fr)',
    ),
  },
  {
    k: '05',
    t: '開放資料衍生',
    d: '把現成資料算成新圖層，有三種做法',
    body: tb(
      [
        ['做法', '例子', '怎麼做'],
        ['聚合統計', '房地產單價方格、老化指數', '一筆筆資料加總成格子或行政區'],
        ['衛星影像辨識', '魚塭分布、都市熱島', '從衛星影像判讀或計算'],
        ['資料再處理', '共同登記地址、行道樹增減', '比對、篩選、合併現成資料'],
      ],
      'minmax(0,0.75fr) minmax(0,1.1fr) minmax(0,1.1fr)',
    ),
  },
  {
    k: '06',
    t: '自建收集器',
    d: '政府多半只給「現在」，要歷史就自己存',
    body: (
      <div className="collect">
        <Chain nodes={['政府 API 只有現在', '定時抓', '存成快照', '累積成歷史']} focus={[1]} tight />
        {tb(
          [
            ['自建收集器', '多久抓一次'],
            ['公車位置', '每 2 分鐘'],
            ['船舶 AIS', '每 10 分鐘'],
            ['台電發電', '每 10 分鐘'],
            ['急診壅塞', '每 15 分鐘'],
          ],
          'minmax(0,1fr) minmax(0,1fr)',
        )}
      </div>
    ),
  },
  {
    k: '07',
    t: '公民回報',
    d: '市民用手機標點、拍照，累積成地圖',
    body: (
      <div
        className="fig"
        style={{
          backgroundImage: `url(${imgRatReport})`,
          backgroundSize: 'cover',
          aspectRatio: 1928 / 1626,
          maxHeight: 640,
        }}
      >
        <FigTag>見鼠地圖 · 回報表單</FigTag>
      </div>
    ),
  },
];
NOTE.S11M1 = '';
NOTE.S11M2 = '';
NOTE.S11M3 = '';
NOTE.S11M4 = '';
NOTE.S11M5 = '';
NOTE.S11M6 = '';
NOTE.S11M7 = '';
const SrcTour = ({ on }: { on: number }) => <Tour now={2} k={1} t="資料從哪裡來" items={SRC_ITEMS} on={on} />;
const S11M1: Page = () => <SrcTour on={0} />;
const S11M2: Page = () => <SrcTour on={1} />;
const S11M3: Page = () => <SrcTour on={2} />;
const S11M4: Page = () => <SrcTour on={3} />;
const S11M5: Page = () => <SrcTour on={4} />;
const S11M6: Page = () => <SrcTour on={5} />;
const S11M7: Page = () => <SrcTour on={6} />;

const S11Abroad: Page = () => (
  <Frame cls="slide is-col">
    <Head now={2} k={1} t="國外資料，也用同樣的方式找" />
    <div className="grow tbl-xl">
      <Tbl
        cols="minmax(0,0.8fr) minmax(0,1fr) minmax(0,1.25fr) minmax(0,1.25fr)"
        rows={[
          ['先找', '台灣', '韓國', '英國'],
          ['國家入口', 'data.gov.tw', 'data.go.kr', 'data.gov.uk'],
          ['交通', 'TDX', 'TAGO・ITS', 'BODS・NaPTAN・TfL'],
          ['城市', '臺北市政府開放資料', '서울 열린데이터광장', 'London Datastore'],
          ['統計與邊界', '內政部・TGOS', 'SGIS・KOSIS', 'ONS Geography・Nomis'],
        ]}
      />
    </div>
    <Tk>先找國家入口，再往交通、城市、統計找；申請金鑰、讀文件的流程都差不多。</Tk>
  </Frame>
);
NOTE.S11Abroad = '';

const S11Cite: Page = () => (
  <Frame cls="slide is-col">
    <Head now={2} k={1} t="標清楚資料從哪裡來" />
    <div className="grid-2 grow cite" style={{ gridTemplateColumns: 'minmax(0,0.8fr) minmax(0,1.2fr)', marginTop: 24 }}>
      <figure className="cite-fig">
        <img src={imgLegendSource} alt="圖例上的資料來源與授權" />
        <figcaption>
          <Z>Pulse 圖例：每個圖層都寫來源與授權</Z>
        </figcaption>
      </figure>
      <div className="cite-r">
        <Cards
          cols={3}
          step={false}
          items={[
            { k: '01', t: '才能更新', d: '知道去哪裡重抓、多久更新一次' },
            { k: '02', t: '讓人信任', d: '讀者知道是誰做的、怎麼算的' },
            { k: '03', t: '遵守授權', d: 'CC BY 要標示；NC 不能商用', focus: true },
          ]}
        />
        <div className="pcard">
          <span className="lbl">
            <Z>每份資料至少記下</Z>
          </span>
          <Z>來源機關・網址・授權・資料時間＋抓取時間・更新頻率</Z>
        </div>
      </div>
    </div>
  </Frame>
);
NOTE.S11Cite = '';

const CHECKS: [string, string, string[]][] = [
  [
    '位置',
    '點落在對的地方嗎？',
    ['只有地址 → 用 TGOS 轉經緯度', '座標系對嗎（TWD97／WGS84）', '工商登記地址可能是總公司，不是工廠'],
  ],
  ['時間', '這是什麼時候的資料？', ['UTC 還是台北時間', '事件發生的時間，還是抓下來的時間']],
  ['數值', '數字代表什麼？', ['人數還是密度', '怎麼算出來的']],
  ['完整', '有沒有少？', ['API 一次常只給 1,000 或 10,000 筆', '剛好卡在上限，多半被截斷了']],
];
const S13Checks: Page = () => (
  <Frame cls="slide is-col">
    <Head now={2} k={2} t="拿到資料後，先檢查這四件事" />
    <div className="chk grow">
      {CHECKS.map(([k, q, xs], i) => (
        <div key={k} className={i === 3 ? 'ck is-focus' : 'ck'}>
          <span className="n">{String(i + 1).padStart(2, '0')}</span>
          <span className="h">
            <b>
              <Z>{k}</Z>
            </b>
            <Z>{q}</Z>
          </span>
          <ul>
            {xs.map((x) => (
              <li key={x}>
                <Z>{x}</Z>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Frame>
);
NOTE.S13Checks = '';

const S14Formats: Page = () => (
  <Frame cls="slide is-col">
    <Head now={2} k={3} t="資料有多大，決定要怎麼放" />
    <div className="grow">
      <Tbl
        cols="minmax(0,0.8fr) minmax(0,1.1fr) minmax(0,1.2fr)"
        focus={3}
        rows={[
          ['量級', '例子', '怎麼放'],
          ['幾百筆', '縣市人口、測站', '一個 GeoJSON 檔，直接讀'],
          ['幾萬筆', '全台船舶、超商', 'GeoJSON 可以，注意開啟速度'],
          ['幾十萬筆以上、很細的線', '全台道路、建物', '切成圖磚，只載入看得到的範圍'],
          ['連續的面', '溫度、高程', '影像圖磚'],
        ]}
      />
    </div>
    <Steps>
      <Step>
        <div className="pcard" style={{ marginTop: 24 }}>
          <span className="lbl">
            <Z>太大時的五種瘦身法</Z>
          </span>
          <Z>簡化線條 · 刪掉用不到的欄位 · 依縮放層級顯示 · 切成圖磚 · 交給資料庫查詢</Z>
        </div>
      </Step>
    </Steps>
  </Frame>
);
NOTE.S14Formats = '';

const ONBOARD: [string, string, string][] = [
  ['01', '檢查過的資料檔', 'GeoJSON、圖磚或 API'],
  ['02', '放到讀得到的地方', '網站資料夾、雲端儲存'],
  ['03', '告訴地圖資料在哪', 'addSource'],
  ['04', '告訴地圖怎麼畫', 'addLayer：顏色、大小'],
  ['05', '補上圖例和資訊卡', '讀者看得懂、點得到'],
  ['06', '打開瀏覽器驗收', '有點？位置對？點得開？'],
];
const S15Code: Page = () => (
  <Frame cls="slide is-col">
    <Head now={2} k={4} t="把資料接進地圖：六個動作" />
    <div className="pflow grow">
      <div className="ph" style={{ gridColumn: '1 / span 3' }}>
        <Z>準備</Z>
      </div>
      <div className="ph is-code" style={{ gridColumn: '5 / span 3' }}>
        <Z>寫進程式（Agent 幫你寫）</Z>
      </div>
      <div className="ph is-you" style={{ gridColumn: '9 / span 3' }}>
        <Z>讓人看懂、自己驗收</Z>
      </div>
      {ONBOARD.map(([n, t, d], i) => (
        <span key={n} style={{ display: 'contents' }}>
          {i > 0 && <div className="pa">→</div>}
          <div className={i === 5 ? 'pbox is-you' : i === 2 || i === 3 ? 'pbox is-code' : 'pbox'}>
            <span className="n">
              <Z>{n}</Z>
            </span>
            <span className="t">
              <Z>{t}</Z>
            </span>
            <span className="d">
              <Z>{d}</Z>
            </span>
          </div>
        </span>
      ))}
    </div>
    <Steps>
      <Step>
        <Tk>程式交給 Agent 寫；最後一步「真的出現在地圖上」，要你自己確認。</Tk>
      </Step>
    </Steps>
  </Frame>
);
NOTE.S15Code = '';

const S17Dyn = ({ on }: { on: number }) => (
  <Tour
    now={2}
    night
    k={5}
    t="靜態＋動態疊在一起，看到更多"
    on={on}
    items={[
      {
        k: 'CHANGE · 兩期比較',
        t: '台北行道樹：名冊兩期差異',
        d: '靜態：每棵樹的點位；動態：兩期切換，紅＝消失、綠＝新增',
        video: vTreesChange,
        poster: vTreesChangePoster,
        tag: 'Pulse 錄影 · 名冊差異≠砍樹',
      },
      {
        k: 'FLOW · 移動',
        t: '公車與航班的實際位置',
        d: '靜態：鐵道路線、場站；動態：航班、列車、公車的位置',
        video: vAllMoving,
        poster: vAllMovingPoster,
        tag: 'Pulse 錄影 · 航班、鐵道、公車',
      },
      {
        k: 'PROPAGATION？· 先是時空對照',
        t: '雷達回波 × 淹水警示',
        d: '兩份觀測同步播放；要稱傳播，需明示傳遞規則或模型',
        video: vFlood,
        poster: vFloodPoster,
        tag: 'Pulse 錄影 · 高雄 · 對照≠因果',
      },
      {
        k: 'SCENARIO · 情境',
        t: '雙北跨河橋梁中斷模擬',
        d: '靜態：橋梁與里界；動態：點一座橋，各里重新上色',
        video: vBridgeSim,
        poster: vBridgeSimPoster,
        tag: 'Pulse 錄影 · 推估，非實測',
      },
    ]}
    last="表現法和畫法分開學；做題目時，疊在一起用。"
  />
);
const S17A: Page = () => <S17Dyn on={0} />;
const S17B: Page = () => <S17Dyn on={1} />;
const S17C: Page = () => <S17Dyn on={2} />;
const S17D: Page = () => <S17Dyn on={3} />;
NOTE.S17A = '';
NOTE.S17B = '';
NOTE.S17C = '';
NOTE.S17D = '';

// ---------- 4 · AI Harness（S21–S25） ----------

const SEC4_STEPS = [
  ['1', '說清楚', '把想法說出來，寫成 PRD'],
  ['2', '一起決定', 'AI 攤開選項，人來拍板'],
  ['3', '固化成流程', '寫成規則，AI 越來越懂你'],
];
const SEC4: Page = () => (
  <Frame cls="slide l-sec4">
    <Spine now={3} />
    <div className="s4-head">
      <div className="s4-num">04</div>
      <div className="s4-q">
        <Z>
          怎麼和 AI
          <br />
          一起做 GIS？
        </Z>
      </div>
    </div>
    <div className="s4-stairs">
      {SEC4_STEPS.map(([n, t, d], i) => (
        <div key={n} className={`s4-step is-${i}`}>
          <span className="n">
            <Z>{n}</Z>
          </span>
          <span className="t">
            <Z>{t}</Z>
          </span>
          <span className="d">
            <Z>{d}</Z>
          </span>
        </div>
      ))}
    </div>
  </Frame>
);
NOTE.SEC4 = '';

const LADDER = [
  ['HARNESS', 'Skill＋規則＋測試＋人', '記得你的偏好，還會自己檢查'],
  ['SKILL', '寫好的方法＋知識', '記得你的做法'],
  ['PROMPT', '單次請求', '只記得這一次'],
];
const PREFS = [
  ['Pulse', '側欄：B 為主、D 輔助'],
  ['Pulse', '國碼用兩字 chip，不用國旗'],
  ['Pulse', '每個圖層都有透明度、圖例、popup、選單'],
  ['這份簡報', '內文 ≥32px，少留白'],
  ['這份簡報', '示意圖標「示意」，模擬標「推估，非實測」'],
];
const S21Ladder: Page = () => (
  <Frame cls="slide is-col">
    <Head now={3} k={{ ext: 2, steps: AI3 }} t="相信流程：AI 會越來越懂你" />
    <div className="trust grow">
      <div className="ladder">
        {LADDER.map(([k, t, d], i) => (
          <div key={k} className={`lad is-${i}`}>
            <span className="k">
              <Z>{k}</Z>
            </span>
            <span className="t">
              <Z>{t}</Z>
            </span>
            <span className="d">
              <Z>{d}</Z>
            </span>
          </div>
        ))}
      </div>
      <Steps>
        <Step>
          <div className="prefs">
            <span className="lbl">
              <Z>每拍板一次，就寫進去一條</Z>
            </span>
            {PREFS.map(([w, x]) => (
              <div key={x} className="pref">
                <span className="w">
                  <Z>{w}</Z>
                </span>
                <span className="x">
                  <Z>{x}</Z>
                </span>
              </div>
            ))}
          </div>
        </Step>
      </Steps>
    </div>
  </Frame>
);
NOTE.S21Ladder = '';

const S22Kit: Page = () => (
  <Frame cls="slide is-col">
    <Head now={3} k={{ ext: 2, steps: AI3 }} t="打包好了：gis-map-kit 五個 Skill" />
    <Cards
      cols={5}
      big
      items={[
        { k: 'gis-system', t: '建立系統', d: '議題 → System Map → 找資料' },
        { k: 'gis-start', t: '技術起步', d: '底圖、SDK、格式、第一週 MVP' },
        { k: 'gis-advisor', t: '卡住了', d: '圖層消失、差 8 小時、403' },
        { k: 'gis-review', t: '唯讀體檢', d: '必修／建議／加分三級報告' },
        { k: 'gis-workshop', t: '今天用這個', d: '105 分鐘做出會動的地圖', focus: true },
      ]}
    />
    <Steps>
      <Step>
        <div
          className="grid-2"
          style={{ marginTop: 28, gridTemplateColumns: 'minmax(0,1fr) 220px', alignItems: 'center' }}
        >
          <Tk>知識庫 197 張卡、17 個主題：台灣 API、底圖、動態、色票、格式、踩坑……</Tk>
          <img src={imgQrKit} alt="gis-map-kit-public" style={{ width: 200, height: 200, justifySelf: 'end' }} />
        </div>
      </Step>
    </Steps>
  </Frame>
);
NOTE.S22Kit = '';

const S23Flow: Page = () => (
  <Frame cls="slide is-col">
    <Head now={3} k={{ ext: 2, steps: AI3 }} t="我的案例：Pulse 每加一個圖層，都走同一套六步" />
    <Chain
      nodes={['資料先驗收', '接上地圖', '介面四件事', '單獨開來看', '上下游對齊', '收尾']}
      focus={[3]}
      tight
      style={{ marginTop: 32 }}
    />
    <div className="grid-3 flow-cards grow" style={{ marginTop: 48 }}>
      <Steps>
        <div className="icard txt">
          <span className="k">
            <Z>介面四件事</Z>
          </span>
          <span className="t">
            <Z>透明度、圖例、popup、選單</Z>
          </span>
          <span className="d">
            <Z>每一層都要有，少一項要寫明原因</Z>
          </span>
        </div>
        <Step>
          <div className="icard txt">
            <span className="k">
              <Z>圖例跟著地圖</Z>
            </span>
            <span className="t">
              <Z>圖例和地圖讀同一份設定</Z>
            </span>
            <span className="d">
              <Z>Pulse 盤點時，抓到 28 個圖例對不上</Z>
            </span>
          </div>
        </Step>
        <Step>
          <div className="icard txt is-focus">
            <span className="k">
              <Z>單獨開來看</Z>
            </span>
            <span className="t">
              <Z>先全部關掉，只開新圖層</Z>
            </span>
            <span className="d">
              <Z>放大縮小、時間拉到兩端、點一下 popup</Z>
            </span>
          </div>
        </Step>
      </Steps>
    </div>
    <Steps>
      <Step>
        <Tk>這六步寫成清單交給 AI，每加一層就照走一次。</Tk>
      </Step>
    </Steps>
  </Frame>
);
NOTE.S23Flow = '';

const CLEAR_WAYS = [
  ['01', '用說的', '語音轉文字，想到什麼講什麼；重複也沒關係，持續輸出才看得到盲點'],
  ['02', '請 AI 反問你', '請它改 prompt、問你問題，一起找你沒想到的觀點'],
  ['03', '請人訪問你', '被問的過程會整理想法，也請對方追問「這樣做會有什麼後果」'],
];
const PRD_ROWS = [
  ['目標', '要回答什麼問題'],
  ['資料', '用哪幾份、從哪裡來'],
  ['範圍', '這次做什麼、不做什麼'],
  ['完成條件', '怎樣算成功，附截圖'],
  ['順序', '一次只改一類'],
];
const S25Tips: Page = () => (
  <Frame cls="slide is-col">
    <Head now={3} k={{ ext: 0, steps: AI3 }} t="先把想法倒出來，再寫成 PRD" />
    <div className="clear grow">
      <div className="clear-ways">
        {CLEAR_WAYS.map(([k, t, d]) => (
          <div key={k} className="cw">
            <span className="k">
              <Z>{k}</Z>
            </span>
            <span className="t">
              <Z>{t}</Z>
            </span>
            <span className="d">
              <Z>{d}</Z>
            </span>
          </div>
        ))}
      </div>
      <div className="clear-arrow">→</div>
      <Steps>
        <Step>
          <div className="prd">
            <div className="prd-h">PRD.md</div>
            {PRD_ROWS.map(([k, v]) => (
              <div key={k} className="prd-r">
                <span className="k">
                  <Z>{k}</Z>
                </span>
                <span className="v">
                  <Z>{v}</Z>
                </span>
              </div>
            ))}
          </div>
        </Step>
      </Steps>
    </div>
  </Frame>
);
NOTE.S25Tips = '';

const KEEP_CHAT = ['p81 的圖可以再大一點', '側欄：B 為主、D 輔助', '國碼用兩字 chip，不用國旗'];
const KEEP_DOCS = [
  ['PLAN_week09_open_slide.md', '這份簡報的計畫與進度'],
  ['HANDOFF_week08_to_week09.md', '第一堂交接給第二堂的筆記'],
  ['Pulse 設計規格', '側欄、國碼、圖例的定案'],
];
const S25Keep: Page = () => (
  <Frame cls="slide is-col">
    <Head now={3} k={{ ext: 0, steps: AI3 }} t="討論好的，一定要請 AI 寫下來" />
    <div className="keep grow">
      <div className="keep-chat">
        <span className="lbl">
          <Z>對話：關掉就沒了</Z>
        </span>
        {KEEP_CHAT.map((x, i) => (
          <div key={x} className={`bub is-${i}`}>
            <Z>{x}</Z>
          </div>
        ))}
      </div>
      <div className="clear-arrow">→</div>
      <Steps>
        <Step>
          <div className="keep-docs">
            <span className="lbl">
              <Z>文件：下次接著做</Z>
            </span>
            {KEEP_DOCS.map(([f, d]) => (
              <div key={f} className="doc">
                <span className="f">
                  <Z>{f}</Z>
                </span>
                <span className="d">
                  <Z>{d}</Z>
                </span>
              </div>
            ))}
          </div>
        </Step>
      </Steps>
    </div>
    <Steps>
      <Step>
        <Tk>計畫和文件留下來，才能順著它持續做下去。</Tk>
      </Step>
    </Steps>
  </Frame>
);
NOTE.S25Keep = '';

const PROMPT_BAD = ['哪份資料？', '「好看」是什麼？', '「可以動」指什麼？', '怎樣算做完？'];
const PROMPT_GOOD: [string, string][] = [
  ['指定資料', '用這份臺北市 12 區人口檔，'],
  ['處理方式', '以行政區代碼 join 界線，畫分級設色並附圖例與單位。'],
  ['先回報', '先回報 join 成功幾區、漏了哪些。'],
  ['完成條件', '切換 dark／light 底圖後圖層仍在，附兩張截圖。'],
];
const S25Prompt: Page = () => (
  <Frame cls="slide is-col">
    <Head now={3} k={{ ext: 0, steps: AI3 }} t="需求怎麼寫：同一件事，兩種說法" />
    <div className="pv grow">
      <div className="pv-bad">
        <span className="lbl">
          <Z>不夠具體</Z>
        </span>
        <div className="pv-bub">
          <Z>幫我做一個台北人口的地圖，要好看一點，可以動。</Z>
        </div>
        <div className="pv-miss">
          {PROMPT_BAD.map((x) => (
            <span key={x}>
              <Z>{x}</Z>
            </span>
          ))}
        </div>
      </div>
      <Steps>
        <Step>
          <div className="pv-good">
            <span className="lbl">
              <Z>可以驗收</Z>
            </span>
            {PROMPT_GOOD.map(([k, t], i) => (
              <div key={k} className={`pv-seg is-${i}`}>
                <span className="k">
                  <Z>{k}</Z>
                </span>
                <span className="t">
                  <Z>{t}</Z>
                </span>
              </div>
            ))}
          </div>
        </Step>
      </Steps>
    </div>
  </Frame>
);
NOTE.S25Prompt = '';

// ---------- 6 · 學員實作（S34–S38） ----------

const SEC6: Page = () => (
  <Sec
    now={5}
    num="06"
    q={
      <>
        實作時間：
        <br />
        換你來試試看
      </>
    }
    sub="選題 → 資料 → 地圖 → 動態 → 驗收"
    time="67–172 min · 學員實作"
  />
);
NOTE.SEC6 = '';

const S34Mission: Page = () => (
  <Frame cls="slide is-col">
    <Head now={5} k="S34 · Your Mission" t="今天要交出什麼？" />
    <div className="grid-3 grow">
      <Steps>
        <div className="icard txt">
          <span className="k">
            <Z>01 · 問題</Z>
          </span>
          <span className="t">
            <Z>一句都市問題</Z>
          </span>
          <span className="d">
            <Z>＋至少一份可追溯的真實資料</Z>
          </span>
        </div>
        <Step>
          <div className="icard txt is-focus">
            <span className="k">
              <Z>02 · 地圖</Z>
            </span>
            <span className="t">
              <Z>里程碑：靜態圖層在本機開得起來</Z>
            </span>
            <span className="d">
              <Z>完整目標：再加一項操作讓地圖改變；來不及也可以先交靜態版</Z>
            </span>
          </div>
        </Step>
        <Step>
          <div className="icard txt">
            <span className="k">
              <Z>03 · 證據</Z>
            </span>
            <span className="t">
              <Z>來源、時間、圖例</Z>
            </span>
            <span className="d">
              <Z>＋README.md 與 QA.md</Z>
            </span>
          </div>
        </Step>
      </Steps>
    </div>
    <Steps>
      <Step>
        <Tk ask>加分：公開網址、3D、粒子效果、多圖層。都不是必要。</Tk>
      </Step>
    </Steps>
  </Frame>
);
NOTE.S34Mission = '';

const S35Topics: Page = () => (
  <Gallery
    now={5}
    k="S35 · 認領題目"
    t="不需要每個人都做公車"
    cols={5}
    tall
    items={[
      { k: '入門 · 靜態', t: '人口、醫療設施分布', d: '第一個里程碑；先讓資料上地圖', img: imgFormChoroAging },
      { k: 'CHANGE', t: '兩期統計比較', d: '同一個口徑，才能比兩個時間', img: vTreesDiffPoster },
      { k: 'FLOW', t: '公車快照、航班、船舶', d: '資料稀疏時，不硬補位置', img: vBusPoster },
      { k: 'SCENARIO', t: '兩種預算好的情境', d: '封橋、淹水；寫明模型假設', img: vBridgeSimPoster },
      { k: '進階 · 第一手', t: '校園無障礙、樹況巡查', d: '小規模、取得同意再收集', img: imgRatReport },
    ]}
    last="每張題目卡都要寫：研究問題、資料來源、幾何類型、動態需要的欄位、限制。"
  />
);
NOTE.S35Topics = '';

const S36Install: Page = () => (
  <Frame cls="slide is-col">
    <Head now={5} k="S36 · 安裝與第一句 Prompt" t="複製貼上就能開始" />
    <div className="install is-v2 grow">
      <div className="ins-l">
        <div className="ins-step">
          <span className="k">
            <Z>STEP 1 · 安裝</Z>
          </span>
          <pre className="code">
            <span className="c">
              <Z>{'# 在 Claude Code 裡輸入'}</Z>
            </span>
            {'\n/plugin marketplace add ianlkl11234s/gis-map-kit-public\n'}
            {'/plugin install '}
            <span className="h">gis-map-kit@gis-map-kit</span>
          </pre>
          <div className="ins-qr">
            <img src={imgQrKit} alt="gis-map-kit-public" />
            <span>
              <Z>掃描開啟 README，指令可直接複製</Z>
            </span>
          </div>
        </div>
        <div className="ins-step">
          <span className="k">
            <Z>STEP 2 · 確認</Z>
          </span>
          <p>
            <Z>重開 Claude Code，問「你有哪些 gis 開頭的 skill？」看到五個就對了。</Z>
          </p>
          <div className="ins-data">
            <img src={imgQrData} alt="week09-data.zip" />
            <span>
              <b>
                <Z>沒有資料？</Z>
              </b>
              <Z>掃描下載備援資料包</Z>
              <em>week09-data.zip</em>
            </span>
          </div>
        </div>
      </div>
      <div className="ins-step is-prompt">
        <span className="k">
          <Z>STEP 3 · 第一句 Prompt</Z>
        </span>
        <p>
          <Z>
            這是 105 分鐘 GIS 工作坊，請用 gis-workshop
            協助我。我要研究［地點］的［都市議題］，我有［資料檔或連結］。請先驗證資料能不能支持［兩期／時間片段／情境切換］，再用
            MapLibre 做成本機可開的網頁。每一步都給可觀察的驗收條件，不要假造資料，最後產出 README.md 和 QA.md。
          </Z>
        </p>
      </div>
    </div>
  </Frame>
);
NOTE.S36Install = '';

const S37Time: Page = () => (
  <Frame cls="slide is-col">
    <Head now={5} k="S37 · 105 分鐘時間表" t="落後時先縮範圍，不縮資料誠信" />
    <div className="grow">
      <Tbl
        cols="150px minmax(0,1.2fr) minmax(0,1fr)"
        focus={5}
        rows={[
          ['時間', '要做的事', '卡住時怎麼縮'],
          ['00–10', '選問題、區域、動態路徑', '縮成一區、一層、一個指標'],
          ['10–25', '拿到小樣本：來源、授權、座標、時間', '改用講師快照或兩期資料'],
          ['25–45', '底圖＋第一份真實資料（里程碑）', '靜態 GeoJSON、免 key 底圖'],
          ['45–60', '圖例、配色、popup、來源時間', '一個圖層、一套色階'],
          ['60–90', '動態：兩個狀態可切換（完整目標）', '不做動畫，保留兩期切換'],
          ['90–105', '瀏覽器 QA、截圖、README、QA.md', '不部署，先確保本機能重現'],
        ]}
      />
    </div>
  </Frame>
);
NOTE.S37Time = '';

const ACCEPT_QS: [string, string, string][] = [
  ['Q1', '你問什麼？', '一句話講得出來的問題'],
  ['Q2', '資料哪裡來？', '來源、資料日期、授權'],
  ['Q3', '地圖哪裡會變？', '切換什麼，哪裡真的變了'],
  ['Q4', '這個結果不能說明什麼？', '相關不等於因果；缺資料不是 0'],
];
const QA_ROWS: [string, string][] = [
  ['地圖上真的有資料', 'Pass'],
  ['切換時間，顏色真的變', 'Pass'],
  ['圖例和地圖一致', 'Fail'],
  ['缺值顯示「無資料」', '待人工驗證'],
];
const S38Accept: Page = () => (
  <Frame cls="slide is-col">
    <Head now={5} k="作品驗收" t="完成前都可以確認這四件事" />
    <div className="acc grow">
      <div className="acc-qs">
        {ACCEPT_QS.map(([k, t, d], i) => (
          <div key={k} className={i === 3 ? 'acc-q is-focus' : 'acc-q'}>
            <span className="k">
              <Z>{k}</Z>
            </span>
            <span className="t">
              <Z>{t}</Z>
            </span>
            <span className="d">
              <Z>{d}</Z>
            </span>
          </div>
        ))}
      </div>
      <Steps>
        <Step>
          <div className="acc-qa">
            <div className="h">
              QA.md{' '}
              <em>
                <Z>示意</Z>
              </em>
            </div>
            {QA_ROWS.map(([t, r]) => (
              <div key={t} className="r">
                <span className="t">
                  <Z>{t}</Z>
                </span>
                <span className={r === 'Pass' ? 'b is-pass' : r === 'Fail' ? 'b is-fail' : 'b is-wait'}>
                  <Z>{r}</Z>
                </span>
              </div>
            ))}
            <p className="f">
              <Z>沒親眼在瀏覽器看到，就不寫 Pass。</Z>
            </p>
          </div>
        </Step>
      </Steps>
    </div>
  </Frame>
);
NOTE.S38Accept = '';

// ---------- 7 · 延伸（S39–S44） ----------

const SEC7: Page = () => (
  <Sec
    now={6}
    num="07"
    q="同一套資料與地圖，還能長成什麼？"
    sub="Ask the Map · Dashboard · Data Art · System Presentation · Civic Participation"
    time="172–180 min · 延伸與收尾"
  />
);
NOTE.SEC7 = '';

const S39Prod = ({ on }: { on: number }) => (
  <Tour
    now={6}
    night
    k={{ ext: 3 }}
    t="從多圖層平台，長成單一議題的網站"
    on={on}
    items={[
      {
        k: '獨立網站',
        t: '台北行道樹首頁',
        d: '一進來先給三個數字，再給地圖',
        img: imgTreeHero,
        tag: 'mini-tree.itsmigu.com',
      },
      {
        k: '單一主題入口',
        t: '台北行道樹探索',
        d: '一個主題就能成為獨立網站；名冊消失≠被砍',
        video: vTreesDiff,
        poster: vTreesDiffPoster,
        tag: 'Pulse 錄影 · 名冊兩期差異',
      },
      {
        k: '加入模型與情境',
        t: '公車擁擠模擬',
        d: '有模型、有情境條件，也要寫清限制',
        video: vBusDash,
        poster: vBusDashPoster,
        tag: 'Pulse 公車擁擠模擬 · 推估，非實測',
      },
    ]}
  />
);
const S39A: Page = () => <S39Prod on={0} />;
const S39B: Page = () => <S39Prod on={1} />;
const S39C: Page = () => <S39Prod on={2} />;
NOTE.S39A = '';
NOTE.S39B = '';
NOTE.S39C = '';

const CIVIC_STEPS = [
  ['1', '市民標點與上傳', '類型、時間、位置、照片或描述'],
  ['2', '資料驗證', '去重、查核，遮掉人臉與門牌'],
  ['3', '地圖呈現', '已查核與待查核分開標示'],
  ['4', '公共回應', '處理結果回給市民，市民才願意再回報'],
];
const S43Civic: Page = () => (
  <Frame cls="slide is-col">
    <Head now={6} k={{ ext: 4 }} t="從地圖使用者，到資料貢獻者" />
    <div className="civ grow">
      <div className="pt-fig fig civ-fig" style={{ backgroundImage: `url(${imgRatReport})` }}>
        <FigTag>見鼠地圖 · 市民回報表單</FigTag>
      </div>
      <div className="civ-loop">
        <span className="civ-h">
          <Z>回饋循環</Z>{' '}
          <em>
            <Z>示意</Z>
          </em>
        </span>
        <Steps>
          {CIVIC_STEPS.map(([n, t, d]) => (
            <Step key={n}>
              <div className={n === '4' ? 'civ-s is-focus' : 'civ-s'}>
                <span className="n">{n}</span>
                <span className="t">
                  <Z>{t}</Z>
                </span>
                <span className="d">
                  <Z>{d}</Z>
                </span>
              </div>
            </Step>
          ))}
        </Steps>
      </div>
    </div>
    <Steps>
      <Step>
        <Tk>市民回報是待核實的通報：驗證後才上圖，有回應才算完成循環。</Tk>
      </Step>
    </Steps>
  </Frame>
);
NOTE.S43Civic = '';

const ASK_QS = [
  '這間租屋處生活機能如何？什麼分區？',
  '附近有毒化物設施？會不會淹水？',
  '土壤液化潛勢呢？',
  '走路 10 分鐘到得了哪裡？',
  '高雄火車站周圍有哪些學校？',
];
const S40Ask: Page = () => (
  <Frame cls="slide is-col">
    <Head now={6} k={{ ext: 0 }} t="用一句話問，AI 幫你操控地圖" />
    <div className="grid-2 grow" style={{ gridTemplateColumns: 'minmax(0,2.3fr) minmax(0,1fr)', marginTop: 24 }}>
      <Clip src={vAskMap} poster={vAskMapPoster} tag="Claude Code × Mini Taiwan Pulse" cls="ask-clip" />
      <div className="ask-qs">
        {ASK_QS.map((q, i) => (
          <div key={q} className="aq">
            <span className="n">{String(i + 1).padStart(2, '0')}</span>
            <Z>{q}</Z>
          </div>
        ))}
        <Tk>地圖開放越多 API，AI 就能問出越多 insight。</Tk>
      </div>
    </div>
  </Frame>
);
NOTE.S40Ask = '';

const S41Dash: Page = () => (
  <Frame cls="slide is-col">
    <Head now={6} k={{ ext: 1 }} t="做成儀表板，監控台灣正在發生的事" />
    <div className="grid-2 grow" style={{ gridTemplateColumns: 'minmax(0,2.3fr) minmax(0,1fr)', marginTop: 24 }}>
      <Clip src={vMonitor} poster={vMonitorPoster} tag="Pulse 監看模式（測試中）" cls="dash-clip" />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 28, justifyContent: 'center' }}>
        <div className="dash-list">
          {['新聞事件', '急診壅塞', '供電', '台鐵誤點', '輻射・落雷', '股市・網路'].map((x) => (
            <span key={x} className="chip">
              <Z>{x}</Z>
            </span>
          ))}
        </div>
        <Tk>收集器持續在抓，一個畫面就知道台灣現在怎麼了。</Tk>
      </div>
    </div>
  </Frame>
);
NOTE.S41Dash = '';

const S42Art = ({ on }: { on: number }) => (
  <Tour
    now={6}
    night
    k={{ ext: 2 }}
    t="同一批軌跡，可以分析，也可以成為作品"
    on={on}
    items={[
      {
        k: '分析型',
        t: 'Heathrow 進場與離場',
        d: '藍色進場、橘色離場；顏色有明確意義',
        video: vFlightEgllArrDep,
        poster: vFlightEgllArrDepPoster,
        tag: 'Flight Arc 錄影 · 2026-02-18',
      },
      {
        k: '藝術型',
        t: '光軌與鏡頭',
        d: '光暈、尾跡是表現，不是觀測到的物理現象',
        img: imgFlightTrailArt,
        ratio: 1408 / 903,
        tag: 'Flight Arc 截圖',
      },
    ]}
    last="美感不能取代資料的解釋與限制：位置、斷訊、高度單位、日期都要可追溯。"
  />
);
const S42A: Page = () => <S42Art on={0} />;
const S42B: Page = () => <S42Art on={1} />;
NOTE.S42A = '';
NOTE.S42B = '';

const S44Close: Page = () => (
  <Frame cls="slide is-col">
    <Head now={6} k="S44 · 兩堂課接起來" t="從資料，到可行動、可參與的 GIS 產品" />
    <Chain
      nodes={['Question', 'Evidence', 'Data', 'Build', 'Explore', 'Validate', 'Action']}
      focus={[3, 5]}
      tight
      style={{ marginTop: 32 }}
    />
    <div
      className="grid-2 grow"
      style={{ marginTop: 48, gridTemplateColumns: 'minmax(0,1fr) 260px', alignItems: 'center' }}
    >
      <Cards
        cols={3}
        step={false}
        items={[
          { k: '01', t: '從問題與證據出發' },
          { k: '02', t: '讓資料可以被探索與互動' },
          { k: '03', t: 'AI 加速建構，但驗證與責任在人', focus: true },
        ]}
      />
      <div style={{ textAlign: 'center' }}>
        <img src={imgQrKit} alt="gis-map-kit-public" style={{ width: 240, height: 240 }} />
        <p className="mono" style={{ fontSize: 20, margin: '8px 0 0', color: 'var(--ink-mute)' }}>
          gis-map-kit-public
        </p>
      </div>
    </div>
  </Frame>
);
NOTE.S44Close = '';

// ---------- 4 · 和 AI 一起做決策（使用者 2026-11-01 指定加入） ----------

const D01Flow: Page = () => (
  <Frame cls="slide is-col">
    <Head now={3} k={{ ext: 1, steps: AI3 }} t="不要只要一版：AI 把選項攤開，人來拍板" />
    <Chain
      nodes={['盤點現況', '出 3–5 版', '回代號拍板', '寫進規格', '改前改後驗收']}
      focus={[2]}
      tight
      style={{ marginTop: 32 }}
    />
    <div className="grid-3 grow" style={{ marginTop: 48 }}>
      <Steps>
        <div className="icard txt">
          <span className="k">
            <Z>同一個舞台</Z>
          </span>
          <span className="t">
            <Z>疊在真實截圖上比</Z>
          </span>
          <span className="d">
            <Z>同一份資料、同一個視角、暗淡並排</Z>
          </span>
        </div>
        <Step>
          <div className="icard txt">
            <span className="k">
              <Z>每版都有代價</Z>
            </span>
            <span className="t">
              <Z>優點、缺點、工程量</Z>
            </span>
            <span className="d">
              <Z>附「類似的實際網站」當參照</Z>
            </span>
          </div>
        </Step>
        <Step>
          <div className="icard txt is-focus">
            <span className="k">
              <Z>回一個代號</Z>
            </span>
            <span className="t">
              <Z>「4-D3」就能推進</Z>
            </span>
            <span className="d">
              <Z>選完一鍵複製答案，貼回給 AI 施工</Z>
            </span>
          </div>
        </Step>
      </Steps>
    </div>
  </Frame>
);
NOTE.D01Flow = '';

const DCountry = ({ on }: { on: number }) => (
  <Tour
    now={3}
    k={{ ext: 1, steps: AI3 }}
    t="實例：Pulse 擴到多國，側欄怎麼改？"
    on={on}
    items={[
      {
        k: '做法 B',
        t: '頂部切換國家',
        d: '每國平等，預設台灣',
        img: imgDCountryB,
        ratio: 1238 / 772,
        tag: 'Claude artifact',
      },
      {
        k: '做法 C',
        t: '主題優先，國家篩選',
        d: '好比較，但每層都要跨國對照',
        img: imgDCountryC,
        ratio: 1238 / 771,
        tag: 'Claude artifact',
      },
      {
        k: '做法 E',
        t: '並排比較模式',
        d: '兩張地圖同步；數字是示意',
        img: imgDCountryE,
        ratio: 1238 / 771,
        tag: 'Claude artifact · 示意',
      },
      {
        k: '比較表',
        t: '五種 × 六個條件',
        img: imgDCountryTable,
        ratio: 1710 / 672,
        tag: 'Claude artifact',
      },
    ]}
    last="定案：B 為主，D 輔助"
    wide
  />
);
const DCountryA: Page = () => <DCountry on={0} />;
const DCountryB: Page = () => <DCountry on={1} />;
const DCountryC: Page = () => <DCountry on={2} />;
const DCountryD: Page = () => <DCountry on={3} />;
NOTE.DCountryA = '';
NOTE.DCountryB = '';
NOTE.DCountryC = '';
NOTE.DCountryD = '';

const DBoard = ({ on }: { on: number }) => (
  <Tour
    now={3}
    night
    k={{ ext: 1, steps: AI3 }}
    t="這些都可以請 AI 做出很多版，並且與你一起定案"
    on={on}
    items={[
      {
        k: '01 · 盤點',
        t: '803 個圖層的數值盤點',
        d: '先量現況：點大小、線寬、透明度分布，找出 28 個圖例不一致',
        img: imgDLayerBoard,
        ratio: 1820 / 1277,
        tag: 'Claude artifact',
      },
      {
        k: '02 · 出選項',
        t: '工具列 T1–T4，暗淡並排',
        d: '同一列按鈕四種分組方式；回覆格式「1-T2」',
        img: imgDToolbar,
        ratio: 1770 / 1334,
        tag: 'Claude artifact',
      },
      {
        k: '03 · 出選項',
        t: 'Popup 五種資訊密度',
        d: '同樣三筆真實資料，比 A–E 五種排法；可以混搭',
        img: imgDPopup,
        ratio: 1700 / 1239,
        tag: 'Claude artifact 重建',
      },
      {
        k: '04 · 出選項',
        t: '疊在真實光軌上比配色',
        d: '桃園機場 2026-02-18 真實航跡，比八個方向',
        img: imgDFlightVis,
        ratio: 1790 / 1428,
        tag: 'Claude artifact',
      },
      {
        k: '05 · 拍板',
        t: 'Flight Arc 8 個 UX 決策',
        d: '每題三版附示意與優劣，選完一鍵複製答案',
        img: imgDFlightUx,
        ratio: 1980 / 1238,
        tag: 'Claude artifact 重建',
      },
      {
        k: '06 · 拍板',
        t: '長文專區三版 × SEO／AEO',
        d: '結論：同網域 /blog/，每篇 build 成靜態 HTML',
        img: imgDLongform,
        ratio: 1700 / 1000,
        tag: 'Claude artifact',
      },
      {
        k: '07 · 驗收',
        t: '25 座跨河橋逐座確認',
        d: 'AI 先判讀，人在正射影像上勾選、評級、複製 JSON',
        img: imgDBridge,
        ratio: 1700 / 1100,
        tag: 'Claude artifact 重建',
      },
      {
        k: '08 · 驗收',
        t: '28 個圖例對照驗收',
        d: '施工後同一畫面改前／改後並排，暗淡都看',
        img: imgDLegend,
        ratio: 1700 / 1180,
        tag: 'Claude artifact',
      },
    ]}
    last="AI 負責把選項、代價和證據攤開；拍板與驗收留給人。"
  />
);
const DBoard1: Page = () => <DBoard on={0} />;
const DBoard2: Page = () => <DBoard on={1} />;
const DBoard3: Page = () => <DBoard on={2} />;
const DBoard4: Page = () => <DBoard on={3} />;
const DBoard5: Page = () => <DBoard on={4} />;
const DBoard6: Page = () => <DBoard on={5} />;
const DBoard7: Page = () => <DBoard on={6} />;
const DBoard8: Page = () => <DBoard on={7} />;
NOTE.DBoard1 = '';
NOTE.DBoard2 = '';
NOTE.DBoard3 = '';
NOTE.DBoard4 = '';
NOTE.DBoard5 = '';
NOTE.DBoard6 = '';
NOTE.DBoard7 = '';
NOTE.DBoard8 = '';

// ---------- 5 · 六階段 Demo（S26–S33） ----------
// 素材：GIS/gis-workshop-demo/stages/stage1–6（2026-11-01 建立），截圖在 assets/demo/

const DemoImg = ({ img, cap }: { img: string; cap: string }) => (
  <div
    className="pt-fig fig"
    style={{ backgroundImage: `url(${img})`, aspectRatio: 1.6, width: '100%', position: 'relative' }}
  >
    <FigTag>{cap}</FigTag>
  </div>
);

const StageDots = ({ n }: { n: number }) => (
  <span style={{ display: 'inline-flex', gap: 10, marginLeft: 20, verticalAlign: 'middle' }}>
    {[1, 2, 3, 4, 5, 6].map((i) => (
      <i
        key={i}
        style={{
          width: 44,
          height: 10,
          borderRadius: 5,
          background: i <= n ? 'var(--river)' : 'rgba(255,255,255,.15)',
        }}
      />
    ))}
  </span>
);

const Stage = ({
  n,
  t,
  imgs,
  add,
  data,
  check,
  pit,
}: {
  n: number;
  t: ReactNode;
  imgs: [string, string][];
  add: ReactNode;
  data: ReactNode;
  check: ReactNode;
  pit: ReactNode;
}) => (
  <Frame cls="slide is-night is-col">
    <Spine now={4} />
    <p className="kicker">
      DEMO STAGE {n} / 6
      <StageDots n={n} />
    </p>
    <h2 style={{ marginBottom: 20 }}>
      <Z>{t}</Z>
    </h2>
    <div
      className="grow"
      style={{
        display: 'grid',
        gridTemplateColumns: imgs.length > 1 ? 'repeat(2, minmax(0,1fr))' : 'minmax(0,1fr)',
        gap: 28,
        minHeight: 0,
        justifyItems: 'center',
      }}
    >
      {imgs.map(([img, cap]) => (
        <div key={img} style={{ height: '100%', aspectRatio: 1.6, maxWidth: '100%', position: 'relative' }}>
          <div className="pt-fig fig" style={{ backgroundImage: `url(${img})`, width: '100%', height: '100%' }}>
            <FigTag>{cap}</FigTag>
          </div>
        </div>
      ))}
    </div>
    <div className="grid-4" style={{ marginTop: 24, gap: 20 }}>
      {(
        [
          ['新增', add],
          ['資料', data],
          ['驗收', check],
          ['注意', pit],
        ] as const
      ).map(([k, v], i) => (
        <div key={k} className={i === 3 ? 'icard txt is-focus' : 'icard txt'} style={{ padding: '18px 24px', gap: 6 }}>
          <span className="k">
            <Z>{k}</Z>
          </span>
          <span className="d" style={{ fontSize: 30, color: 'var(--night-fg)' }}>
            <Z>{v}</Z>
          </span>
        </div>
      ))}
    </div>
  </Frame>
);

const SEC5: Page = () => (
  <Sec
    now={4}
    num="05"
    q="同一個地圖骨架，兩種資料故事"
    sub="人口（靜態）＋公車（動態）× 六個事先做好的階段"
    time="47–67 min · 兩個實機 Demo"
  />
);
NOTE.SEC5 = '';

const S26Ends: Page = () => (
  <Frame cls="slide is-night is-col">
    <Head now={4} k="S26 · 先看兩個終點" t="靜態：都市人口分布　動態：公車位置回放" />
    <div className="grid-2 grow" style={{ alignItems: 'center' }}>
      <DemoImg img={imgS6Pop} cap="Stage 6 · 臺北市各區人口密度" />
      <DemoImg img={imgS6Bus} cap="Stage 6 · 臺北市公車早上兩小時" />
    </div>
    <p className="cue" style={{ marginTop: 24 }}>
      LIVE DEMO · gis-workshop-demo/stages/
    </p>
  </Frame>
);
NOTE.S26Ends = '';

const S27St1: Page = () => (
  <Stage
    n={1}
    t="Basemap & Skeleton：先有一張空地圖"
    imgs={[[imgS1, 'Stage 1 · 只有底圖']]}
    add="MapLibre 地圖、縮放、比例尺、出處"
    data="沒有資料層；底圖 OpenFreeMap（免 key）"
    check="本機 server 開得起來，console 沒有錯誤"
    pit="雙擊 HTML 會讀不到資料，要用 http.server"
  />
);
NOTE.S27St1 = '';

const S28St2: Page = () => (
  <Stage
    n={2}
    t="Data to Layer：資料真的出現在地圖上"
    imgs={[
      [imgS2Pop, '人口 · 12 區界線 join 人口表'],
      [imgS2Bus, '公車 · 299 的 797 個位置點'],
    ]}
    add="界線＋人口表在瀏覽器 join；公車點全部畫出"
    data="戶政司 2025-12-31 人口；TDX 公車 2026-10-28"
    check="12／12 區 join 成功，沒有漏接"
    pit="要用行政區代碼 join，不能用區名"
  />
);
NOTE.S28St2 = '';

const S29St3: Page = () => (
  <Stage
    n={3}
    t="Style & Legend：顏色要有意義、有圖例"
    imgs={[
      [imgS3Pop, '人口密度四級 · 深色底圖'],
      [imgS3PopLight, '同一張圖 · 淺色底圖'],
    ]}
    add="密度分四級＋圖例＋單位＋「無資料」灰色；深淺底圖切換"
    data="人口 ÷ 面積（EPSG:3826 計算），人／km²"
    check="圖例和地圖用同一份色階；切底圖後圖層還在"
    pit="面積含河川山地：士林、北投密度偏低"
  />
);
NOTE.S29St3 = '';

const S30St4: Page = () => (
  <Stage
    n={4}
    t="Make It Dynamic：切時間，車真的換位置"
    imgs={[
      [imgS4Bus, '07:45–07:50'],
      [imgS4BusB, '08:30–08:35'],
    ]}
    add="只畫目前 5 分鐘內有回報的車；07:00／07:45／08:30 三個時間點"
    data="收集器每一輪的時間，不是車上 GPS 時間"
    check="切換後地圖確實改變，畫面顯示資料時間"
    pit="斷訊超過 10 分鐘就切段，不補出不存在的移動"
  />
);
NOTE.S30St4 = '';

const S30Fix: Page = () => (
  <Frame cls="slide is-col">
    <Head now={4} k="Stage 4 · 真實踩坑" t="回放偏了 8 小時：問題不在前端" />
    <Cards
      cols={4}
      items={[
        { k: '01 · 症狀', t: '載入 1 萬多艘船，畫面 0 艘', d: '4/7 真實時間 10:51，時間軸已有 13:33 的資料' },
        { k: '02 · 先猜錯', t: '以為是前端時區 bug', d: '連改四處前端程式，都沒有用' },
        {
          k: '03 · 真正原因',
          t: '收集器存了不帶時區的時間',
          d: '台灣時間被資料庫當成 UTC，全部偏 +8 小時；同期收集器還停了約 61 小時',
          focus: true,
        },
        { k: '04 · 修法與驗收', t: '寫入時帶時區，從 S3 回補 30 天', d: '驗收：資料最新時間不能晚於現在' },
      ]}
    />
    <Steps>
      <Step>
        <Tk>畫面沒資料，先把資料時間和現在時間印出來比；先查資料，再查 API，最後才改前端。</Tk>
      </Step>
    </Steps>
  </Frame>
);
NOTE.S30Fix = '';

const S31St5: Page = () => (
  <Stage
    n={5}
    t="Interaction & Playback：拖時間、點細節、篩路線"
    imgs={[
      [imgS5Pop, '點大安區 · popup'],
      [imgS5Bus, '篩選 307 · 點車看細節'],
    ]}
    add="時間滑桿、播放／暫停、popup、路線篩選"
    data="從雙北檔抽出 299、307、284、235 四條路線"
    check="拖時間 → 位置變；暫停 → 畫面停；篩選真的改變資料"
    pit="播放不是必要；每幀重繪整頁會卡"
  />
);
NOTE.S31St5 = '';

const S32St6: Page = () => (
  <Stage
    n={6}
    t="Trustworthy & Reproducible：別人也能信、也能重現"
    imgs={[
      [imgS6Pop, '來源、授權、面積算法寫在面板'],
      [imgS6Bus, '資料時間與限制寫在面板'],
    ]}
    add="標題、來源、授權、資料時間；載入中／錯誤／無資料三種狀態"
    data="data/SOURCES.md 記錄來源、下載日、授權、join 結果"
    check="README.md＋QA.md；每項 Pass／Fail／未驗證"
    pit="驗證不是「看起來成功」：沒親眼看到的就寫未驗證"
  />
);
NOTE.S32St6 = '';

const S33Six: Page = () => (
  <Frame cls="slide is-night is-col">
    <Head now={4} k="S33 · 六個階段，每次多了什麼" t="現在你不用從空白 Prompt 開始" />
    <div className="grid-3 grow" style={{ gap: 20, gridTemplateRows: 'repeat(2, minmax(0,1fr))' }}>
      {(
        [
          [imgS1, '1 · 底圖骨架'],
          [imgS2Pop, '2 · 資料上圖'],
          [imgS3Pop, '3 · 樣式圖例'],
          [imgS4BusB, '4 · 時間切換'],
          [imgS5Bus, '5 · 互動篩選'],
          [imgS6Bus, '6 · 可信可重現'],
        ] as const
      ).map(([img, cap]) => (
        <div
          key={cap}
          className="fig"
          style={{
            background: `var(--night) url(${img}) center / cover`,
            borderRadius: 10,
            position: 'relative',
            minHeight: 0,
          }}
        >
          <span className="fig-tag" style={{ left: 12, right: 'auto', top: 12, fontSize: 24 }}>
            <Z>{cap}</Z>
          </span>
        </div>
      ))}
    </div>
    <Steps>
      <Step>
        <Tk>規則和路線都在 plugin 裡；資料先自己下載，做不到就用課程網站的備援資料包。</Tk>
      </Step>
    </Steps>
  </Frame>
);
NOTE.S33Six = '';

// ---------- 1 · 圖台元素：S03 標註截圖、S04 不同問題用不同功能 ----------
// 截圖：assets/shots/pulse-ui.jpg（Mini Taiwan Pulse 正式站，2026-10-31 截）

const UI_PINS_A: (Pin & { d: string })[] = [
  { n: '1', x: 70.5, y: 4.5, w: 15, h: 18, label: '底圖', d: 'Basemap：道路、水系、地名，是舞台' },
  { n: '2', x: 24, y: 72, w: 14, h: 21, label: '資料圖層', d: 'Data Layer：這裡是全台超商點位' },
  { n: '3', x: 52.1, y: 43.6, w: 3, h: 5.4, at: 'r', label: '被點的物件', d: 'Marker／Geometry：點、線、面' },
  { n: '4', x: 2.6, y: 4.4, w: 12.2, h: 70, at: 'r', label: '圖層開關', d: 'Layer Switcher：分類＋搜尋＋國家切換' },
  { n: '5', x: 2.8, y: 91.6, w: 11.8, h: 4.4, at: 'r', label: '時間軸', d: 'Timeline：播放、拖曳時間' },
];
const UI_PINS_B: (Pin & { d: string })[] = [
  { n: '6', x: 90.8, y: 86.6, w: 8.6, h: 8.8, at: 'l', label: '圖例', d: 'Legend：顏色代表什麼' },
  { n: '7', x: 87.5, y: 76.8, w: 11.9, h: 9, label: '資訊卡', d: 'Popup：點下去看屬性' },
  { n: '8', x: 0.2, y: 0.4, w: 2.2, h: 38.8, at: 'r', label: '功能列', d: 'Navigation：切換工具與面板' },
  { n: '9', x: 87.9, y: 83.4, w: 5.2, h: 2.2, at: 'l', label: '來源欄', d: 'Source：這筆還寫著「來源資訊待補」' },
  { n: '10', x: 91.8, y: 4.3, w: 7.6, h: 2, at: 'l', label: '載入狀態', d: 'Status：載入中・航班軌跡 2026-10-31' },
];

const UiAnnot = ({ pins, half }: { pins: (Pin & { d: string })[]; half: 'A' | 'B' }) => (
  <Frame cls="slide is-col">
    <Head
      now={0}
      k={`S03 · 圖台功能說明書 ${half === 'A' ? '1／2' : '2／2'}`}
      t={half === 'A' ? '一個 GIS 圖台，這五個是最需要的' : '還有這些也很重要'}
    />
    <div className="annot-wrap grow">
      <Annot img={imgPulseUi} ratio={16 / 9} pins={pins} tag="Mini Taiwan Pulse · 2026-10-31" />
      <div className="pinlist">
        {pins.map((p) => (
          <div key={p.n}>
            <i>{p.n}</i>
            <span>
              <Z>{p.label}</Z>
              <small>
                <Z>{p.d}</Z>
              </small>
            </span>
          </div>
        ))}
      </div>
    </div>
  </Frame>
);
const S03A: Page = () => <UiAnnot pins={UI_PINS_A} half="A" />;
const S03B: Page = () => <UiAnnot pins={UI_PINS_B} half="B" />;
NOTE.S03A = '';
NOTE.S03B = '';

const S04_ITEMS: TourItem[] = [
  {
    k: '圖層',
    t: '開關圖層',
    d: '同一張底圖，打開船舶',
    img: imgShipLayers,
    ratio: 1401 / 911,
    tag: '交通 → 船舶（20,000 艘）',
  },
  { k: '時間', t: '拖時間軸', d: '看船怎麼移動', img: imgShipTime, ratio: 1401 / 911, tag: '台灣海峽 · 即時 04:15' },
  {
    k: '細節',
    t: '點擊看細節',
    d: '點一艘船：船型、時間、位置',
    img: imgShipPopup,
    ratio: 1401 / 911,
    tag: '點選一艘油輪 → 資訊卡',
  },
  {
    k: '樣式',
    t: '換顯示方式',
    d: '依高度上色，拉成 3D',
    img: imgStyle3d,
    tag: '建物輪廓 · 依高度分色 · 3D',
  },
  {
    k: '疊加',
    t: '要不要疊上其他圖層',
    d: '疊上去，就回到第一步',
    img: imgTpFloodHospital,
    ratio: 1200 / 678,
    tag: '淹水潛勢 × 醫院 · 臺北',
  },
];
const S04Ops = ({ on }: { on: number }) => (
  <Tour
    now={0}
    k="S04 · 同一張地圖，不同問題"
    t="探索資料的基本流程"
    items={S04_ITEMS}
    on={on}
    last="探索是一個循環。"
  />
);
const S04A: Page = () => <S04Ops on={0} />;
const S04B: Page = () => <S04Ops on={1} />;
const S04C: Page = () => <S04Ops on={2} />;
const S04D: Page = () => <S04Ops on={3} />;
const S04E: Page = () => <S04Ops on={4} />;
NOTE.S04A = '';
NOTE.S04B = '';
NOTE.S04C = '';
NOTE.S04D = '';
NOTE.S04E = '';

// ---------- 2 · 實機展示（S05–S06） ----------

const SEC2: Page = () => (
  <Sec
    now={1}
    num="02"
    q={
      <>
        先看成品：
        <br />
        迭代了 9 個月的 GIS 應用
      </>
    }
    sub="Mini Taiwan Pulse 實機操作"
    time="6–16 min · 網站實機展示"
  />
);
NOTE.SEC2 = '';

const S05Pulse: Page = () => (
  <Shot
    img={imgPulseHero}
    k="S05 · Mini Taiwan Pulse"
    t="一張地圖，看台灣怎麼動"
    p="交通、人口、環境、基礎建設…上百個圖層，可以疊、可以回放"
    tag="mini-taiwan-pulse.itsmigu.com"
  />
);
NOTE.S05Pulse = '';

const DEMO_STEPS = [
  { k: '1', t: '移動與換底圖', d: '暗底和淺底，哪個資料比較清楚？', img: imgPulseBaseLight },
  { k: '2', t: '開一個圖層', d: '出現的是點、線、面，還是網格？', img: imgShipLayers },
  { k: '3', t: '點一個物件', d: '資訊卡寫了來源和時間嗎？', img: imgShipPopup },
  { k: '4', t: '拖時間軸', d: '是地圖在變，還是只有時間字在變？', img: imgShipTime },
  { k: '5', t: '換一種畫法', d: '同一份建物：平面上色或 3D？', img: imgPulseStyle },
];
const S06Route: Page = () => (
  <Frame cls="slide is-col">
    <Head now={1} k="S06 · LIVE DEMO 提詞卡" t="大概的操作流程" />
    <p className="cue">
      <Z>LIVE DEMO · 切到瀏覽器</Z>
    </p>
    <div className="demo-steps grow" style={{ marginTop: 32 }}>
      {DEMO_STEPS.map((s) => (
        <div key={s.k} className="icard">
          <div className="thumb" style={{ backgroundImage: `url(${s.img})` }} />
          <span className="k">STEP {s.k}</span>
          <span className="t">
            <Z>{s.t}</Z>
          </span>
          <span className="d">
            <Z>{s.d}</Z>
          </span>
        </div>
      ))}
    </div>
  </Frame>
);
NOTE.S06Route = '';

// ---------- 3 · S10 底圖對照、S16 靜態視覺形式（Pulse 正式站截圖） ----------

const BASE_ITEMS: TourItem[] = [
  {
    k: 'DARK',
    t: '暗底（預設）',
    d: '亮色資料最跳；夜間、動態最常用',
    img: imgPulseBaseDark,
    tag: '同一組水系圖層 · Dark',
  },
  {
    k: 'BLACK',
    t: '純黑',
    d: '底圖幾乎消失，資料就是全部',
    img: imgPulseBaseBlack,
    tag: '同一組水系圖層 · Pure Black',
  },
  {
    k: 'LIGHT',
    t: '淺底',
    d: '適合印刷與報告；淺色資料會被吃掉',
    img: imgPulseBaseLight,
    tag: '同一組水系圖層 · Light',
  },
  {
    k: 'SAT',
    t: '衛星影像',
    d: '真實感最強，但跟資料搶注意力',
    img: imgPulseBaseSat,
    tag: '同一組水系圖層 · Satellite',
  },
];
const S10Base = ({ on }: { on: number }) => (
  <Tour
    now={2}
    k={0}
    t="不同底圖，呈現不同的資料型態"
    items={BASE_ITEMS}
    on={on}
    night
    last="底圖是舞台，資料是主角：先決定誰該被看見。"
  />
);
const S10A: Page = () => <S10Base on={0} />;
const S10B: Page = () => <S10Base on={1} />;
const S10C: Page = () => <S10Base on={2} />;
const S10D: Page = () => <S10Base on={3} />;
NOTE.S10A = '';
NOTE.S10B = '';
NOTE.S10C = '';
NOTE.S10D = '';

const R = 1401 / 911;
const FORM_ITEMS: TourItem[] = [
  { k: 'POINT', t: '點', d: '一筆一個位置：台北市中心超商', img: imgFormPoint },
  { k: 'COLOR', t: '點 × 顏色', d: '顏色＝類別：原住民族部落的族別', img: imgFormPointCat },
  { k: 'SIZE', t: '點 × 大小', d: '大小＝數值：水庫有效容量', img: imgFormPointSize },
  { k: 'LINE', t: '線', d: '有方向與連結：桃竹苗水系', img: imgFormLine },
  { k: 'POLYGON', t: '面', d: '範圍：豪雨特報的影響區', img: imgFormPolyAlert, ratio: R },
  { k: 'CHOROPLETH', t: '分級著色', d: '行政區上色：縣市老化指數', img: imgFormChoroAging, ratio: R },
  { k: 'HEAT', t: '熱區', d: '看哪裡密集：全台運動點位', img: imgFormHeatSport, ratio: 1410 / 912 },
  { k: 'GRID', t: '網格', d: '等大方格：房地產單價', img: imgFormGridPrice, ratio: R },
  { k: 'RASTER', t: '網格影像', d: '連續的面：都市熱島（黑＝無資料）', img: imgFormRaster },
  { k: '3D', t: '立體', d: 'Three.js：水庫蓄水量做成柱體', img: imgForm3dReservoir, ratio: R },
];
const S16Form = ({ on }: { on: number }) => (
  <Tour now={2} k={5} t="先決定想要如何表現資料，再選最適合的表現法" items={FORM_ITEMS} on={on} night />
);
const S16A: Page = () => <S16Form on={0} />;
const S16B: Page = () => <S16Form on={1} />;
const S16C: Page = () => <S16Form on={2} />;
const S16D: Page = () => <S16Form on={3} />;
const S16E: Page = () => <S16Form on={4} />;
const S16F: Page = () => <S16Form on={5} />;
const S16G: Page = () => <S16Form on={6} />;
const S16H: Page = () => <S16Form on={7} />;
const S16I: Page = () => <S16Form on={8} />;
const S16J: Page = () => <S16Form on={9} />;
NOTE.S16A = '';
NOTE.S16B = '';
NOTE.S16C = '';
NOTE.S16D = '';
NOTE.S16E = '';
NOTE.S16F = '';
NOTE.S16G = '';
NOTE.S16H = '';
NOTE.S16I = '';
NOTE.S16J = '';

// ---------- 案例參考集（Gallery）：一頁看很多案例，給學生當參考與發想 ----------
// 使用者 2026-11-01：「學生會像是可以看到很多案例集的感覺…拓展想像也把東西條理的列出」

type GItem = { k: string; t: ReactNode; d?: ReactNode; img: string };
const Gallery = ({
  now,
  k,
  t,
  items,
  cols,
  night,
  last,
  tall,
}: {
  now: number;
  k: ReactNode;
  t: ReactNode;
  items: GItem[];
  cols: 4 | 5 | 6 | 7;
  night?: boolean;
  last?: ReactNode;
  tall?: boolean;
}) => (
  <Frame cls={night ? 'slide is-night is-col' : 'slide is-col'}>
    <Head now={now} k={k} t={t} />
    <div className={`gal c${cols} grow${tall ? ' is-tall' : ''}`} style={{ marginTop: 28 }}>
      {items.map((g) => (
        <div key={g.k + String(g.t)} className="gcard">
          <div className="gthumb" style={{ backgroundImage: `url(${g.img})` }}>
            <span className="gk">
              <Z>{g.k}</Z>
            </span>
          </div>
          <span className="gt">
            <Z>{g.t}</Z>
          </span>
          {g.d && (
            <span className="gd">
              <Z>{g.d}</Z>
            </span>
          )}
        </div>
      ))}
    </div>
    {last && (
      <Steps>
        <Step>
          <Tk>{last}</Tk>
        </Step>
      </Steps>
    )}
  </Frame>
);

// 第三章 S16 收尾：畫法一覽（Pulse 正式站截圖）
type SRow = { g: string; q: string; items: { t: string; img: string }[] };
const Sheet = ({ t, rows }: { t: ReactNode; rows: SRow[] }) => (
  <Frame cls="slide is-night is-col">
    <Head now={2} k={5} t={t} />
    <div className="srows grow" style={{ gridTemplateRows: `repeat(${rows.length},minmax(0,1fr))` }}>
      {rows.map((r) => (
        <div key={r.g} className="srow">
          <div className="sg">
            <span className="g">
              <Z>{r.g}</Z>
            </span>
            <span className="q">
              <Z>{r.q}</Z>
            </span>
          </div>
          {r.items.map((x) => (
            <div key={x.t} className="sthumb" style={{ backgroundImage: `url(${x.img})` }}>
              <span>
                <Z>{x.t}</Z>
              </span>
            </div>
          ))}
        </div>
      ))}
    </div>
  </Frame>
);
const SHEET_ROWS: SRow[] = [
  {
    g: '點',
    q: '在哪裡、是什麼、有多少',
    items: [
      { t: '點', img: imgFormPoint },
      { t: '點 × 顏色', img: imgFormPointCat },
      { t: '點 × 大小', img: imgFormPointSize },
      { t: '熱區', img: imgFormHeatSport },
    ],
  },
  {
    g: '線與面',
    q: '怎麼連、範圍多大',
    items: [
      { t: '線', img: imgFormLine },
      { t: '面', img: imgFormPolyAlert },
      { t: '分級著色', img: imgFormChoroAging },
    ],
  },
  {
    g: '網格與影像',
    q: '去掉行政區大小、連續的面',
    items: [
      { t: '方格', img: imgFormGridPrice },
      { t: '六角格', img: imgFormHex },
      { t: '網格影像', img: imgFormRaster },
      { t: '雷達回波', img: imgFormRadar },
      { t: '衛星雲圖', img: imgFormCloud },
    ],
  },
  {
    g: '立體',
    q: '多一個高度',
    items: [
      { t: 'Three.js 柱體', img: imgForm3dReservoir },
      { t: '建物拉高', img: imgForm3d },
    ],
  },
];
const S16Sheet: Page = () => <Sheet t="靜態畫法一覽：依資料的形狀分四類" rows={SHEET_ROWS} />;
NOTE.S16Sheet = '';

// 第三章 S17 動態畫法：像靜態一樣，依「怎麼動」分類
const DYN_FORMS: TourItem[] = [
  { k: 'MOVE', t: '移動的點', d: '每台公車一個點，跟著時間走', video: vBus, poster: vBusPoster, tag: '公車即時位置' },
  {
    k: 'TRAIL',
    t: '軌跡線',
    d: '點走過的路留下光軌：藍＝進場、橘＝離場',
    video: vFlightEgllArrDep,
    poster: vFlightEgllArrDepPoster,
    tag: 'Flight Arc · 倫敦希斯洛起降',
  },
  {
    k: 'PARTICLE',
    t: '粒子流 · 風場',
    d: '粒子沿風向流動，顏色＝風速',
    video: vWind,
    poster: vWindPoster,
    tag: '風場 10m · NOAA GFS 預報',
  },
  {
    k: 'PARTICLE',
    t: '粒子流 · 海流',
    d: '粒子沿流向移動，顏色＝流速',
    video: vOcean,
    poster: vOceanPoster,
    tag: '海流 · Copernicus CMEMS',
  },
  {
    k: 'FRAMES',
    t: '時序影像',
    d: '一個時間一張格網，連起來播',
    video: vHeat,
    poster: vHeatPoster,
    tag: '全台溫度格網時序',
  },
  {
    k: 'DIFF',
    t: '差異',
    d: '兩個時間相減：紅＝消失、綠＝新增',
    video: vTreesDiff,
    poster: vTreesDiffPoster,
    tag: '台北行道樹兩期名冊',
  },
  {
    k: 'SYNC',
    t: '時空對照',
    d: '兩種動態資料同步播放；要說「傳播」，需有傳遞規則或模型',
    video: vLightning,
    poster: vLightningPoster,
    tag: '雷擊 × 航跡 · 對照≠傳播',
  },
  {
    k: 'REACH',
    t: '擴張（模擬）',
    d: '從台北出發，能到的範圍隨時間長出來',
    video: vReach,
    poster: vReachPoster,
    tag: '鐵道可及性 · 情境推演，非實測',
    fit: 'contain',
  },
  {
    k: 'SCENARIO',
    t: '情境',
    d: '「如果…會怎樣」：模型推估，非實測',
    video: vBridgeSim,
    poster: vBridgeSimPoster,
    tag: '跨河橋中斷 · 推估',
  },
];
const S17Form = ({ on }: { on: number }) => <Tour now={2} k={5} t="動態可以怎麼畫" items={DYN_FORMS} on={on} night />;
const S17FA: Page = () => <S17Form on={0} />;
const S17FB: Page = () => <S17Form on={1} />;
const S17FC: Page = () => <S17Form on={2} />;
const S17FD: Page = () => <S17Form on={3} />;
const S17FE: Page = () => <S17Form on={4} />;
const S17FF: Page = () => <S17Form on={5} />;
const S17FG: Page = () => <S17Form on={6} />;
const S17FH: Page = () => <S17Form on={7} />;
const S17FI: Page = () => <S17Form on={8} />;
NOTE.S17FA = '';
NOTE.S17FB = '';
NOTE.S17FC = '';
NOTE.S17FD = '';
NOTE.S17FE = '';
NOTE.S17FF = '';
NOTE.S17FG = '';
NOTE.S17FH = '';
NOTE.S17FI = '';

// 第三章 S17 收尾：動態案例一覽
const DYN_ROWS: SRow[] = [
  {
    g: '會移動的東西',
    q: '點、軌跡、流場',
    items: [
      { t: '移動的點', img: vBusPoster },
      { t: '軌跡線', img: vFlightEgllArrDepPoster },
      { t: '粒子 · 風場', img: vWindPoster },
      { t: '粒子 · 海流', img: vOceanPoster },
    ],
  },
  {
    g: '會變的面',
    q: '同一個地方，不同時間',
    items: [
      { t: '時序影像', img: vHeatPoster },
      { t: '雷達回波', img: imgFormRadar },
      { t: '差異', img: vTreesDiffPoster },
    ],
  },
  {
    g: '對照與推演',
    q: '多層一起看、影響範圍怎麼推進',
    items: [
      { t: '時空對照', img: vLightningPoster },
      { t: '回波 × 淹水', img: vFloodPoster },
      { t: '擴張（模擬）', img: vReachPoster },
      { t: '情境（推估）', img: vBridgeSimPoster },
    ],
  },
];
const S17Sheet: Page = () => <Sheet t="動態畫法一覽：依「怎麼動」分三類" rows={DYN_ROWS} />;
NOTE.S17Sheet = '';

const PANELS: { t: string; img: string; xs: string[] }[] = [
  { t: '建物輪廓', img: imgPanelBuildings, xs: ['高度門檻', '透明度', '顯示模式：平面／3D'] },
  { t: '土地使用分區', img: imgPanelZoning, xs: ['分類篩選', '熱區顏色', '填色透明度、大小', '樣式：點位／面'] },
  { t: '都市熱島', img: imgPanelHeat, xs: ['顯示：熱島強度 ΔT／絕對地表溫度', '透明度'] },
  { t: '共同登記地址', img: imgPanelSharedAddr, xs: ['門檻：≥ N 家', '熱區顏色', '透明度、大小'] },
];
const S17Tune: Page = () => (
  <Frame cls="slide is-col">
    <Head now={2} k={5} t="同一個圖層，還有很多可以調" />
    <div className="tune grow">
      {PANELS.map((x) => (
        <div key={x.t} className="tn">
          <span className="t">
            <Z>{x.t}</Z>
          </span>
          <img src={x.img} alt={x.t} />
          <ul>
            {x.xs.map((y) => (
              <li key={y}>
                <Z>{y}</Z>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Frame>
);
NOTE.S17Tune = '';

const FILTER_QS = [
  ['可以選哪些類別？', '土地使用分區 9 類，勾選要看的'],
  ['點位大小能調嗎？', '共同登記地址：大小、透明度自己拉'],
  ['門檻由誰決定？', '只看 ≥ N 家的共同登記地址'],
  ['要看哪一個指標？', '熱島強度 ΔT ↔ 絕對地表溫度'],
];
const S17Filter: Page = () => (
  <Frame cls="slide is-col">
    <Head now={2} k={5} t="資料出來後：哪些交給使用者自己調？" />
    <div className="fq grow">
      {FILTER_QS.map(([q, a]) => (
        <div key={q} className="fq-c">
          <span className="q">
            <Z>{q}</Z>
          </span>
          <span className="a">
            <b>Pulse</b>
            <Z>{a}</Z>
          </span>
        </div>
      ))}
    </div>
    <Steps>
      <Step>
        <Tk>不只是我們調圖層，而是讓使用者邊看邊參與，拿到更多資訊。</Tk>
      </Step>
    </Steps>
  </Frame>
);
NOTE.S17Filter = '';

const USER_OPS = [
  ['拖拉、縮放', '一定要有；要不要限制範圍？'],
  ['仰角、方位', '要 3D 就開；平面圖可以鎖住'],
  ['圖層開關', '一定要有；預設開哪幾層？'],
  ['點一下看細節', 'popup 要放哪些欄位？'],
  ['拉時間軸', '有時間的資料才有；播放速度？'],
  ['分享目前畫面', '網址帶位置、圖層、時間'],
];
const PULSE_CTRL = [
  ['約 770', '圖層規格'],
  ['約 1,092', '滑桿'],
  ['106', '下拉選單'],
  ['64', '開關'],
  ['21', '多選清單'],
];
const S17User: Page = () => (
  <Frame cls="slide is-col">
    <Head now={2} k={5} t="使用者在這張地圖上，能做什麼？" />
    <div className="uops grow">
      <div className="uops-l">
        {USER_OPS.map(([t, d], i) => (
          <div key={t} className={i === 2 ? 'uop is-focus' : 'uop'}>
            <span className="t">
              <Z>{t}</Z>
            </span>
            <span className="d">
              <Z>{d}</Z>
            </span>
          </div>
        ))}
      </div>
      <Steps>
        <Step>
          <div className="uops-r">
            <span className="lbl">
              <Z>Pulse 的介面上能調幾項？</Z>
            </span>
            {PULSE_CTRL.map(([n, t]) => (
              <div key={t} className="uc">
                <span className="n">
                  <Z>{n}</Z>
                </span>
                <span className="t">
                  <Z>{t}</Z>
                </span>
              </div>
            ))}
          </div>
        </Step>
      </Steps>
    </div>
  </Frame>
);
NOTE.S17User = '';

const S17Scale: Page = () => (
  <Gallery
    now={2}
    k={5}
    t="資料要放到多大的尺度？"
    cols={4}
    tall
    items={[
      {
        k: '全世界 · 約 z0–3',
        t: '衛星、航線、風場',
        d: '整顆地球一張圖；Satellite Arc 4,056 顆衛星',
        img: imgScaleWorld,
      },
      { k: '全台灣 · 約 z6–8', t: '縣市、鄉鎮', d: '限縮：點聚合成分級著色', img: imgFormChoroAging },
      { k: '縣市 · 約 z10–12', t: '區、里、網格', d: '限縮：只載這個縣市，改用網格或熱區', img: imgFormGridPrice },
      { k: '區 · 街廓 · 約 z14+', t: '一棟建物、一個點', d: '限縮：只載畫面內，畫原始點與 3D', img: imgStyle3d },
    ]}
    last="越往下看越細，資料就越要限縮：範圍變小、單位變細。"
  />
);
NOTE.S17Scale = '';

const PALETTES: { g: string; d: string; use: string; ps: { n: string; c: string[]; bad?: boolean }[] }[] = [
  {
    g: '循序 Sequential',
    d: '少 → 多，一個方向',
    use: '人口、溫度、高度',
    ps: [
      { n: 'Viridis（色盲友善）', c: ['#440154', '#3b528b', '#21918c', '#5ec962', '#fde725'] },
      { n: 'Cividis（色盲友善）', c: ['#00204d', '#414d6b', '#7c7b78', '#bcaf6f', '#ffea46'] },
      { n: 'Blues', c: ['#eff3ff', '#bdd7e7', '#6baed6', '#3182bd', '#08519c'] },
    ],
  },
  {
    g: '發散 Diverging',
    d: '有中間值，往兩邊走',
    use: '增減、高於／低於平均',
    ps: [
      { n: 'RdBu（色盲友善）', c: ['#ca0020', '#f4a582', '#f7f7f7', '#92c5de', '#0571b0'] },
      { n: '避免：紅 ↔ 綠', c: ['#d7191c', '#fdae61', '#ffffbf', '#a6d96a', '#1a9641'], bad: true },
    ],
  },
  {
    g: '類別 Categorical',
    d: '沒有大小，只分種類',
    use: '分區、設施類型',
    ps: [
      { n: 'Okabe-Ito（色盲友善）', c: ['#E69F00', '#56B4E9', '#009E73', '#F0E442', '#0072B2', '#D55E00', '#CC79A7'] },
      { n: 'Set2（ColorBrewer）', c: ['#66c2a5', '#fc8d62', '#8da0cb', '#e78ac3', '#a6d854', '#ffd92f'] },
    ],
  },
];
const S17Palette: Page = () => (
  <Frame cls="slide is-col">
    <Head now={2} k={5} t="顏色怎麼選：三種色票" />
    <div className="pal grow">
      {PALETTES.map((r) => (
        <div key={r.g} className="pr">
          <div className="pg">
            <b>
              <Z>{r.g}</Z>
            </b>
            <span>
              <Z>{r.d}</Z>
            </span>
            <em>
              <Z>{r.use}</Z>
            </em>
          </div>
          {r.ps.map((x) => (
            <div key={x.n} className={x.bad ? 'pp is-bad' : 'pp'}>
              <div className="sw">
                {x.c.map((c) => (
                  <i key={c} style={{ background: c }} />
                ))}
              </div>
              <span>
                <Z>{x.n}</Z>
              </span>
            </div>
          ))}
        </div>
      ))}
    </div>
  </Frame>
);
NOTE.S17Palette = '';

// ---------- 附錄 · 案例參考集 ----------

const SQA: Page = () => (
  <Frame cls="slide is-night l-qa">
    <div className="qa-big">Q &amp; A</div>
    <div className="qa-sub">
      <Z>有任何問題，現在都可以問</Z>
    </div>
    <div className="qa-qr">
      <img src={imgQrKit} alt="gis-map-kit-public" />
      <span>gis-map-kit-public</span>
    </div>
  </Frame>
);
NOTE.SQA = '';

// 聯絡資訊：QR 與帳號沿用 0612 長榮開發分享 deck 的 Q&A 頁（使用者 2026-11-03 指定）
const CONTACTS = [
  { k: 'GitHub', h: 'ianlkl11234s', img: imgQrGithub },
  { k: 'Threads', h: '@ianlkl1314', img: imgQrThreads },
  { k: 'LinkedIn', h: 'Min-Hung Cheng', img: imgQrLinkedin },
];
const SContact: Page = () => (
  <Frame cls="slide is-night l-contact">
    <div className="ct-who">
      <img className="ct-avatar" src={imgAvatar} alt="migu" />
      <h2>
        <Z>有問題都可以敲我</Z>
      </h2>
    </div>
    <div className="ct-qrs">
      {CONTACTS.map((c) => (
        <div key={c.k} className="ct-qr">
          <img src={c.img} alt={`${c.k} QR`} />
          <span className="k">{c.k}</span>
          <span className="h">{c.h}</span>
        </div>
      ))}
    </div>
  </Frame>
);
NOTE.SContact = '';

const SThanks: Page = () => (
  <Frame cls="slide is-night l-cover l-thanks">
    <img className="cover-art" src={imgCoverAis} alt="" />
    <p className="kicker">NTUT · Urban Dynamic Data Visualization · Week 09</p>
    <h1>
      <Z>謝謝大家</Z>
    </h1>
    <p className="lede zh">Thank you</p>
  </Frame>
);
NOTE.SThanks = '';

const SECA: Page = () => (
  <Sec
    now={6}
    num="A"
    q="案例參考集：還能做成什麼樣子？"
    sub="分類整理，給選題、發想與實作時回頭翻"
    time="課後參考 · 不在課堂時間內"
  />
);
NOTE.SECA = '';

const GA1: Page = () => (
  <Gallery
    now={6}
    k="A1 · 疊圖問問題"
    t="靜態也能問出好問題：把兩層疊起來"
    cols={4}
    items={[
      { k: 'OVERVIEW', t: '全台工廠分布', d: '先看全貌：沿西部走廊集中', img: imgFactoryOverview },
      { k: 'ZOOM', t: '工廠 × 水源保護區', d: '哪些工廠靠近保護區？', img: imgFactoryZoom },
      { k: 'DETAIL', t: '點一間工廠', d: '產業、登記時間、定位精度、來源', img: imgFactoryDetails },
      { k: 'WATER', t: '水系 × 飲用水保護區', d: '水從哪裡來、誰在保護？', img: vWaterPoster },
      { k: 'STATE', t: '歷年積水＋下水道水位', d: '哪裡反覆淹？現在水位多高？', img: imgTpWaterlogging },
      { k: 'EXPOSURE', t: '淹水潛勢 × 醫院', d: '淹到了什麼？', img: imgTpFloodHospital },
      { k: 'ACCESS', t: '消防救援等時圈', d: '淹水時，救援還來得及嗎？', img: imgTpFireIsochrone },
      { k: 'SOURCE', t: '石門水庫上游', d: '水庫、地形、保護區一起看', img: imgPosterShimen },
    ]}
  />
);
NOTE.GA1 = '';

const GA2: Page = () => (
  <Gallery
    now={6}
    k="A2 · 同一套技術，換一個主題"
    t="不只台灣、不只地面：航班、鐵道、天氣"
    cols={4}
    night
    items={[
      { k: 'FLIGHT ARC', t: '英國航班全域', d: '一天的天空長什麼樣子', img: imgFlightUkOverview },
      { k: 'FLIGHT ARC', t: '倫敦進場', d: '飛機怎麼排隊降落', img: vLondonPoster },
      { k: 'FLIGHT ARC', t: '羽田進場', d: '換一座城市，同一套畫法', img: vTokyoPoster },
      { k: 'FLIGHT ARC', t: '依機場分色', d: '每條光軌屬於哪座機場', img: vFlightByAirportPoster },
      { k: 'FLIGHT ARC', t: '台灣航班光軌', d: '桃園機場的進出動線', img: imgShotAirspace },
      { k: 'ART', t: '航跡當作圖像', d: '同一份資料，做成海報', img: imgFlightTrailArt },
      { k: 'PULSE', t: '北台灣 3D 鐵道', d: '路網加上高度與時間', img: imgNorthernRail },
      { k: 'PULSE', t: '全台氣溫格網', d: '連續的面，加上時間軸', img: imgWeather },
    ]}
  />
);
NOTE.GA2 = '';

const GA3: Page = () => (
  <Gallery
    now={6}
    k="A3 · 設計決策參考集"
    t="每個 UI 都先比較幾種做法，再決定"
    cols={6}
    items={[
      { k: 'COUNTRY', t: '多國側欄：五種做法', d: '國家要放哪？怎麼切換？', img: imgDCountryA },
      { k: 'COUNTRY', t: '五種做法比較表', d: '把優缺點攤開來比', img: imgDCountryTable },
      { k: 'TOOLBAR', t: '工具列配置', d: '哪些按鈕常駐、哪些收起來', img: imgDToolbar },
      { k: 'LAYERS', t: '圖層看板', d: '上百個圖層怎麼找得到', img: imgDLayerBoard1 },
      { k: 'POPUP', t: '資訊卡的資訊密度', d: '點下去要給多少資訊', img: imgDPopup },
      { k: 'LEGEND', t: '圖例的幾種寫法', d: '顏色、大小、單位怎麼說清楚', img: imgDLegend },
      { k: 'TIMELINE', t: '時間軸版型', d: '播放、拖曳、日期怎麼擺', img: imgDTimeline },
      { k: 'CAPTURE', t: '拍攝模式', d: '要截圖錄影時，UI 怎麼讓位', img: imgDCapture },
      { k: 'FLIGHT UX', t: '選機場：點擊還是搜尋', d: '入口設計影響使用方式', img: imgDFlightUx },
      { k: 'FLIGHT VIS', t: '航跡配色比較', d: '同一份資料多種視覺', img: imgDFlightVis },
      { k: 'LONGFORM', t: '被搜尋到的方式', d: '搜尋引擎與 AI 看得到什麼', img: imgDLongform1 },
      { k: 'REVIEW', t: '逐座複核橋梁幾何', d: '用工具讓人檢查 AI 的結果', img: imgDBridge1 },
    ]}
    last="跟 AI 討論的重點不是「幫我做」，而是「先給我三種做法和取捨」。"
  />
);
NOTE.GA3 = '';

const GA4: Page = () => (
  <Gallery
    now={6}
    k="A4 · 看圖檢查參考集"
    t="地圖畫出來之後，先檢查再下結論"
    cols={4}
    items={[
      { k: 'CHECK 2·3', t: '哪裡聚集、哪裡沒有', d: '桃園、新北密集；山區幾乎空白', img: imgChkClusterGap },
      { k: 'CHECK 5', t: '沿路、河、邊界', d: '工廠沿大漢溪河谷排開', img: imgChkRiver },
      { k: 'CHECK 5·4', t: '邊界突然停住', d: '法規造成，還是資料造成？', img: imgChkBoundary },
      { k: 'CHECK 7', t: '換分母、換尺度', d: '改看每 km² 密度，熱區變了', img: imgChkDensity },
    ]}
    last="Pattern ≠ Causation：看到圖案，先問是不是資料本身造成的。"
  />
);
NOTE.GA4 = '';

const GA5: Page = () => (
  <Frame cls="slide is-col">
    <Head now={6} k="A5 · 題目靈感矩陣" t="四種動態 × 四個領域：還能做什麼？" />
    <div className="grow">
      <Tbl
        cols="minmax(0,.7fr) repeat(4,minmax(0,1fr))"
        rows={[
          ['', 'Change 變化', 'Flow 流動', 'Propagation 傳播', 'Scenario 情境'],
          ['交通', '新路線開通前後', '公車、YouBike 一天的流動', '事故後周邊壅塞擴散', '封一條路，誰繞最遠'],
          ['環境', '綠覆、行道樹兩期', '河川流量、空品飄移', '颱風、雨帶移動', '淹水深度 +30cm'],
          ['社會', '人口、高齡化十年', '通勤、日夜人口', '店家開關的擴散', '新增一座長照站'],
          ['設施', '設施新增與裁撤', '物流、垃圾車路線', '停電、停水影響範圍', '少一間醫院的可及性'],
        ]}
      />
    </div>
    <Steps>
      <Step>
        <Tk>選一格，問自己：有沒有真的時間資料？最低可行的互動是什麼？</Tk>
      </Step>
    </Steps>
  </Frame>
);
NOTE.GA5 = '';

// ---------- 附錄 B · 介面功能清單（使用者 2026-11-03 提供兩張參考圖，重新整理、不貼原圖） ----------

const SECB: Page = () => (
  <Sec
    now={6}
    num="B"
    q="介面功能清單：地圖上要放哪些按鈕？"
    sub="八大類常見功能，依使用者、資料、情境挑選"
    time="課後參考 · 實作時回頭查"
  />
);
NOTE.SECB = '';

const UI_CATS: { n: string; t: string; d: string; opt?: boolean }[] = [
  { n: '01', t: '視角與移動', d: '縮放、旋轉、定位、回正北' },
  { n: '02', t: '輔助資訊', d: '比例尺、座標、指北針、小地圖' },
  { n: '03', t: '顯示與無障礙', d: '深淺色、字體大小、高對比', opt: true },
  { n: '04', t: '圖層與底圖', d: '開關、換底圖、排序、透明度' },
  { n: '05', t: '搜尋與量測', d: '找地址、點選查詢、量距離' },
  { n: '06', t: '篩選與時間軸', d: '條件過濾、時間播放、圈選' },
  { n: '07', t: '比對與換畫法', d: '分屏、捲簾、熱區、聚合', opt: true },
  { n: '08', t: '分享與下載', d: '分享連結、匯出圖片、下載 CSV' },
];
const GB1: Page = () => (
  <Frame cls="slide is-col">
    <Head now={6} k="B1 · 八大類總覽" t="不是功能越多越好：先挑使用者真的會用的" />
    <div className="grid-4 grow ui-cats" style={{ marginTop: 28 }}>
      {UI_CATS.map((c) => (
        <div key={c.n} className={c.opt ? 'icard is-opt' : 'icard'}>
          <span className="k">
            {c.n} · <Z>{c.opt ? '選配' : '常用'}</Z>
          </span>
          <span className="t">
            <Z>{c.t}</Z>
          </span>
          <span className="d">
            <Z>{c.d}</Z>
          </span>
        </div>
      ))}
    </div>
    <Tk>怎麼挑：誰在用、資料是什麼、要完成什麼事、用什麼裝置看。</Tk>
  </Frame>
);
NOTE.GB1 = '';

const UiTbl = ({ k, t, rows, note }: { k: string; t: string; rows: string[][]; note?: boolean }) => (
  <Frame cls="slide is-col">
    <Head now={6} k={k} t={t} />
    <div className="grow tbl-nowrap ui-tbl">
      <Tbl cols="340px minmax(0,1fr) minmax(0,1.1fr)" rows={[['功能大類', '使用者想做的事', '對應的按鈕／元件'], ...rows]} />
    </div>
    {note && <Tk>同一份資料，換按鈕就換了問題：時間軸問變化，篩選問條件，圈選問範圍。</Tk>}
  </Frame>
);

const GB2: Page = () => (
  <UiTbl
    k="B2 · 01–02"
    t="在地圖上逛，看懂參考資訊"
    rows={[
      ['01 視角與移動', '拖曳、放大縮小看細節', '滾輪、雙指、＋／− 按鈕'],
      ['', '轉方向、換 2D／3D 視角', '右鍵拖曳旋轉、傾斜切換'],
      ['', '一鍵回到正北', '指北針按鈕'],
      ['', '回到自己位置或預設城市', '定位鈕、快捷跳轉選單'],
      ['02 輔助資訊', '知道實際距離', '比例尺'],
      ['', '看座標與方位', '座標讀數、指北針（可開關）'],
      ['', '確認自己在哪個範圍', '鷹眼小地圖'],
    ]}
  />
);
NOTE.GB2 = '';

const GB3: Page = () => (
  <UiTbl
    k="B3 · 03–04"
    t="調整外觀，決定要看哪些資料"
    rows={[
      ['03 顯示與無障礙', '晚上看不刺眼', '深色／淺色切換'],
      ['', '字太小看不清楚', '字體大小 A+／A−'],
      ['', '顏色分不清', '高對比、色盲友善配色'],
      ['04 圖層與底圖', '換成衛星或地形', '底圖切換'],
      ['', '只看想看的資料', '圖層清單勾選'],
      ['', '決定誰蓋在誰上面', '拖曳排序'],
      ['', '讓下面的街道透出來', '透明度滑桿'],
    ]}
  />
);
NOTE.GB3 = '';

const GB4: Page = () => (
  <UiTbl
    k="B4 · 05–06"
    t="找地點、查資料，只看符合條件的"
    note
    rows={[
      ['05 搜尋與量測', '用地址或地名找位置', '搜尋列'],
      ['', '看某個點的詳細資料', '點擊資訊卡、滑過提示'],
      ['', '量距離或面積', '量測工具'],
      ['06 篩選與時間軸', '只看符合條件的資料', '下拉選單、數值範圍滑桿'],
      ['', '看過去到現在的變化', '時間軸：播放、暫停、拖曳'],
      ['', '只看圈起來的範圍', '圈選工具'],
    ]}
  />
);
NOTE.GB4 = '';

const GB5: Page = () => (
  <UiTbl
    k="B5 · 07–08"
    t="比較差異，把結果帶走"
    rows={[
      ['07 比對與換畫法', '新舊兩期並排比', '雙視窗同步、捲簾拉桿'],
      ['', '點太密，看不出分布', '熱區圖、聚合點切換'],
      ['08 分享與下載', '把現在的畫面傳給別人', '分享連結（網址帶位置與圖層）'],
      ['', '放進報告', '匯出圖片／PDF'],
      ['', '拿資料去算', '下載 CSV'],
    ]}
  />
);
NOTE.GB5 = '';

/* ============================== export ============================== */

export const meta: SlideMeta = {
  title: 'Week 09 · Practice & Build',
  createdAt: '2026-11-01T00:00:00.000Z',
};

export default [
  S01Cover,
  SIntro,
  S02Bridge,
  SAgenda,
  SEC1,
  S03A,
  S03B,
  S04A,
  S04B,
  S04C,
  S04D,
  S04E,
  SEC2,
  S05Pulse,
  S06Route,
  SEC3,
  S07Road,
  S08Layers,
  S09Pick,
  S09How,
  S10A,
  S10B,
  S10C,
  S10D,
  S10Code,
  S10Road,
  S11Sources,
  S11M1,
  S11M2,
  S11M3,
  S11M4,
  S11M5,
  S11M6,
  S11M7,
  S11Abroad,
  S11Cite,
  S13Checks,
  S14Formats,
  S15Code,
  S16A,
  S16B,
  S16C,
  S16D,
  S16E,
  S16F,
  S16G,
  S16H,
  S16I,
  S16J,
  S16Sheet,
  S17FA,
  S17FB,
  S17FC,
  S17FD,
  S17FE,
  S17FF,
  S17FG,
  S17FH,
  S17FI,
  S17Sheet,
  S17A,
  S17B,
  S17C,
  S17D,
  S17Tune,
  S17Filter,
  S17User,
  S17Scale,
  S17Palette,
  S19Arch,
  S19Deploy,
  S19Perf,
  S19PerfCases,
  S19PerfMeasure,
  S19PerfAI,
  S19Cost,
  S20Seo,
  S20Share,
  SEC4,
  S25Prompt,
  S25Tips,
  S25Keep,
  D01Flow,
  DCountryA,
  DCountryB,
  DCountryC,
  DCountryD,
  DBoard1,
  DBoard2,
  DBoard3,
  DBoard4,
  DBoard5,
  DBoard6,
  DBoard7,
  DBoard8,
  S21Ladder,
  S23Flow,
  S22Kit,
  SEC5,
  S26Ends,
  S27St1,
  S28St2,
  S29St3,
  S30St4,
  S30Fix,
  S31St5,
  S32St6,
  S33Six,
  SEC6,
  S34Mission,
  S35Topics,
  S36Install,
  S37Time,
  S38Accept,
  SEC7,
  S40Ask,
  S41Dash,
  S42A,
  S42B,
  S39A,
  S39B,
  S39C,
  S43Civic,
  S44Close,
  SQA,
  SContact,
  SThanks,
  SECA,
  GA1,
  GA2,
  GA3,
  GA4,
  GA5,
  SECB,
  GB1,
  GB2,
  GB3,
  GB4,
  GB5,
] satisfies Page[];

// 由 tools/sync-notes.mjs 依 default export 頁序產生，不要手改
// 精簡主講路徑（2026-11-02）：以下頁面現場可略過、留給課後參考；講者備註開頭會標示。完整頁序不變。
const SKIP_LIVE = [
  'S04B',
  'S04C',
  'S04D',
  'S08Layers',
  'S10B',
  'S10C',
  'S10D',
  'S10Code',
  'S11M2',
  'S11M3',
  'S11M4',
  'S11M5',
  'S11M6',
  'S11Abroad',
  'S11Cite',
  'S15Code',
  'S16B',
  'S16C',
  'S16D',
  'S16E',
  'S16F',
  'S16G',
  'S16H',
  'S16I',
  'S16J',
  'S17FA',
  'S17FB',
  'S17FC',
  'S17FD',
  'S17FE',
  'S17FF',
  'S17FG',
  'S17FH',
  'S17FI',
  'S17B',
  'S17D',
  'S17Tune',
  'S17Filter',
  'S17Palette',
  'S19Arch',
  'S19Perf',
  'S19PerfMeasure',
  'S19PerfAI',
  'S19Cost',
  'S20Share',
  'S25Keep',
  'DCountryB',
  'DCountryC',
  'DCountryD',
  'DBoard2',
  'DBoard3',
  'DBoard4',
  'DBoard5',
  'DBoard6',
  'DBoard7',
  'DBoard8',
  'S23Flow',
  'S28St2',
  'S29St3',
  'S31St5',
  'S42B',
  'S39B',
  'S39C',
  'SECA',
  'GA1',
  'GA2',
  'GA3',
  'GA4',
  'GA5',
];

export const notes: (string | undefined)[] = [
  NOTE.S01Cover,
  NOTE.SIntro,
  NOTE.S02Bridge,
  NOTE.SAgenda,
  NOTE.SEC1,
  NOTE.S03A,
  NOTE.S03B,
  NOTE.S04A,
  NOTE.S04B,
  NOTE.S04C,
  NOTE.S04D,
  NOTE.S04E,
  NOTE.SEC2,
  NOTE.S05Pulse,
  NOTE.S06Route,
  NOTE.SEC3,
  NOTE.S07Road,
  NOTE.S08Layers,
  NOTE.S09Pick,
  NOTE.S09How,
  NOTE.S10A,
  NOTE.S10B,
  NOTE.S10C,
  NOTE.S10D,
  NOTE.S10Code,
  NOTE.S10Road,
  NOTE.S11Sources,
  NOTE.S11M1,
  NOTE.S11M2,
  NOTE.S11M3,
  NOTE.S11M4,
  NOTE.S11M5,
  NOTE.S11M6,
  NOTE.S11M7,
  NOTE.S11Abroad,
  NOTE.S11Cite,
  NOTE.S13Checks,
  NOTE.S14Formats,
  NOTE.S15Code,
  NOTE.S16A,
  NOTE.S16B,
  NOTE.S16C,
  NOTE.S16D,
  NOTE.S16E,
  NOTE.S16F,
  NOTE.S16G,
  NOTE.S16H,
  NOTE.S16I,
  NOTE.S16J,
  NOTE.S16Sheet,
  NOTE.S17FA,
  NOTE.S17FB,
  NOTE.S17FC,
  NOTE.S17FD,
  NOTE.S17FE,
  NOTE.S17FF,
  NOTE.S17FG,
  NOTE.S17FH,
  NOTE.S17FI,
  NOTE.S17Sheet,
  NOTE.S17A,
  NOTE.S17B,
  NOTE.S17C,
  NOTE.S17D,
  NOTE.S17Tune,
  NOTE.S17Filter,
  NOTE.S17User,
  NOTE.S17Scale,
  NOTE.S17Palette,
  NOTE.S19Arch,
  NOTE.S19Deploy,
  NOTE.S19Perf,
  NOTE.S19PerfCases,
  NOTE.S19PerfMeasure,
  NOTE.S19PerfAI,
  NOTE.S19Cost,
  NOTE.S20Seo,
  NOTE.S20Share,
  NOTE.SEC4,
  NOTE.S25Prompt,
  NOTE.S25Tips,
  NOTE.S25Keep,
  NOTE.D01Flow,
  NOTE.DCountryA,
  NOTE.DCountryB,
  NOTE.DCountryC,
  NOTE.DCountryD,
  NOTE.DBoard1,
  NOTE.DBoard2,
  NOTE.DBoard3,
  NOTE.DBoard4,
  NOTE.DBoard5,
  NOTE.DBoard6,
  NOTE.DBoard7,
  NOTE.DBoard8,
  NOTE.S21Ladder,
  NOTE.S23Flow,
  NOTE.S22Kit,
  NOTE.SEC5,
  NOTE.S26Ends,
  NOTE.S27St1,
  NOTE.S28St2,
  NOTE.S29St3,
  NOTE.S30St4,
  NOTE.S30Fix,
  NOTE.S31St5,
  NOTE.S32St6,
  NOTE.S33Six,
  NOTE.SEC6,
  NOTE.S34Mission,
  NOTE.S35Topics,
  NOTE.S36Install,
  NOTE.S37Time,
  NOTE.S38Accept,
  NOTE.SEC7,
  NOTE.S40Ask,
  NOTE.S41Dash,
  NOTE.S42A,
  NOTE.S42B,
  NOTE.S39A,
  NOTE.S39B,
  NOTE.S39C,
  NOTE.S43Civic,
  NOTE.S44Close,
  NOTE.SQA,
  NOTE.SContact,
  NOTE.SThanks,
  NOTE.SECA,
  NOTE.GA1,
  NOTE.GA2,
  NOTE.GA3,
  NOTE.GA4,
  NOTE.GA5,
  NOTE.SECB,
  NOTE.GB1,
  NOTE.GB2,
  NOTE.GB3,
  NOTE.GB4,
  NOTE.GB5,
];
