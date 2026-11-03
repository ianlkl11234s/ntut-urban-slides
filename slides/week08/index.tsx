import { type Page, type SlideMeta, Step, Steps, useIsActivePage, useSlidePageNumber } from '@open-slide/core';
import {
  createContext,
  Fragment,
  type ReactNode,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import contours from './assets/contours.svg';
// @ts-expect-error Vite 的 ?raw 匯入；@open-slide/core/env 沒有宣告這個型別
import deckCss from './assets/deck.css?raw';
import imgAvatar from './assets/avatar.jpg';
import imgCoverPulse from './assets/cover-pulse.jpg';
import imgFlightTrailArt from './assets/flight-trail-art.png';
import imgNorthernTaiwan3dRail from './assets/northern-taiwan-3d-rail.png';
import imgPosterFlights from './assets/poster-flights.jpg';
import imgPosterShimen from './assets/poster-shimen.jpg';
import imgPosterTrees from './assets/poster-trees.jpg';
import imgChkBoundary from './assets/chk-boundary.jpg';
import imgChkClusterGap from './assets/chk-cluster-gap.jpg';
import imgChkDensity from './assets/chk-density.jpg';
import imgChkRiver from './assets/chk-river.jpg';
import imgFactoryDetails from './assets/factory-details.jpg';
import imgFactoryOverview from './assets/factory-overview.jpg';
import imgFactoryZoom from './assets/factory-zoom-protection.jpg';
import imgFlightUkOverview from './assets/flight-uk-overview.jpg';
import imgTpFireIsochrone from './assets/tp-fire-isochrone.jpg';
import imgTpFloodHospital from './assets/tp-floodpotential-hospital.jpg';
import imgTpWaterlogging from './assets/tp-waterlogging-sewer.jpg';
import imgWeather from './assets/weather.png';
const vAllMoving = ''; // 影片未收錄於 repo：./assets/video/all-moving.mp4
import vAllMovingPoster from './assets/video/all-moving.jpg';
const vBusSim = ''; // 影片未收錄於 repo：./assets/video/bus-sim.mp4
import vBusSimPoster from './assets/video/bus-sim.jpg';
const vTreesChange = ''; // 影片未收錄於 repo：./assets/video/trees-change.mp4
import vTreesChangePoster from './assets/video/trees-change.jpg';
const vBusDash = ''; // 影片未收錄於 repo：./assets/video/bus-dashboard.mp4
import vBusDashPoster from './assets/video/bus-dashboard.jpg';
import imgBusCard from './assets/bus-challenge-card.jpg';
const vFlightByAirport = ''; // 影片未收錄於 repo：./assets/video/flight-by-airport.mp4
import vFlightByAirportPoster from './assets/video/flight-by-airport.jpg';
const vFlightEgllArrDep = ''; // 影片未收錄於 repo：./assets/video/flight-egll-arrdep.mp4
import vFlightEgllArrDepPoster from './assets/video/flight-egll-arrdep.jpg';
const vBridgeSim = ''; // 影片未收錄於 repo：./assets/video/bridge-sim.mp4
import vBridgeSimPoster from './assets/video/bridge-sim.jpg';
const vFlood = ''; // 影片未收錄於 repo：./assets/video/flood.mp4
import vFloodPoster from './assets/video/flood.jpg';
const vHeat = ''; // 影片未收錄於 repo：./assets/video/heat.mp4
import vHeatPoster from './assets/video/heat.jpg';
const vLightning = ''; // 影片未收錄於 repo：./assets/video/lightning-flights.mp4
import vLightningPoster from './assets/video/lightning-flights.jpg';
const vReel = ''; // 影片未收錄於 repo：./assets/video/reel.mp4
import vReelPoster from './assets/video/reel.jpg';
const vTreesDiff = ''; // 影片未收錄於 repo：./assets/video/trees-diff.mp4
import vTreesDiffPoster from './assets/video/trees-diff.jpg';
const vWater = ''; // 影片未收錄於 repo：./assets/video/water.mp4
import vWaterPoster from './assets/video/water.jpg';

// Week 08 · Concepts & Cases（180 min）。正本，由 deck/index.html 轉換而來（2026-10-25）。
// 版面沿用 deck.css（轉成只作用在 .ntut 底下的 assets/deck.css），中英文是成對的 .zh／.en span，
// 語言掛在 <html data-lang>，按 L 或右下按鈕切換。

const SLIDE_ID = 'week08';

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

  // 語言：?lang=en 或上次的選擇
  const w = window as unknown as { __ntutLangKey?: (e: KeyboardEvent) => void };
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
  if (w.__ntutLangKey) window.removeEventListener('keydown', w.__ntutLangKey);
  w.__ntutLangKey = (e: KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const t = e.target as HTMLElement | null;
    if (t && (t.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(t.tagName))) return;
    if (e.key === 'l' || e.key === 'L') toggle();
  };
  window.addEventListener('keydown', w.__ntutLangKey);
}

const PARTS: [string, string][] = [
  ['開場', 'Opening'],
  ['系統', 'System'],
  ['問題→資料', 'Q→Data'],
  ['視覺思考', 'Visual'],
  ['洞察', 'Insight'],
  ['動態', 'Dynamic'],
  ['行道樹', 'Trees'],
  ['橋梁', 'Bridges'],
  ['收尾', 'Wrap'],
];

const Stn = ({ i, zh, en, at }: { i: number; zh: string; en: string; at: number }) => (
  <span className={i === at ? 'stn is-now' : i < at ? 'stn is-past' : 'stn'}>
    {i} <span className="zh">{zh}</span>
    <span className="en">{en}</span>
  </span>
);

const Spine = ({ now }: { now: number }) => (
  <nav className="spine" aria-hidden="true">
    <Stn i={0} zh={PARTS[0][0]} en={PARTS[0][1]} at={now} />
    <Stn i={1} zh={PARTS[1][0]} en={PARTS[1][1]} at={now} />
    <Stn i={2} zh={PARTS[2][0]} en={PARTS[2][1]} at={now} />
    <Stn i={3} zh={PARTS[3][0]} en={PARTS[3][1]} at={now} />
    <Stn i={4} zh={PARTS[4][0]} en={PARTS[4][1]} at={now} />
    <Stn i={5} zh={PARTS[5][0]} en={PARTS[5][1]} at={now} />
    <Stn i={6} zh={PARTS[6][0]} en={PARTS[6][1]} at={now} />
    <Stn i={7} zh={PARTS[7][0]} en={PARTS[7][1]} at={now} />
    <Stn i={8} zh={PARTS[8][0]} en={PARTS[8][1]} at={now} />
  </nav>
);

// data-dim="n"：這頁第 n 步出現時變淡（前一個論點退場）。<Step> 的 revealed 狀態只寫在 DOM 上，所以用觀察的
// 英文版（slides/week08-en）用 LangForce 強制英文；回到這份中文版時，還原使用者上次的語言選擇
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
      const n = root.querySelectorAll('[data-osd-step="revealed"]:not(:has([data-map-probe]))').length;
      for (const el of root.querySelectorAll<HTMLElement | SVGElement>('[data-dim]')) {
        el.classList.toggle('is-dimmed', n >= Number(el.dataset.dim));
      }
    };
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(root, { subtree: true, attributes: true, attributeFilter: ['data-osd-step'] });
    return () => mo.disconnect();
  }, []);
  return (
    <div className="ntut" ref={ref}>
      <div className={cls}>{children}</div>
      <span className="pgno">
        {current} / {total}
      </span>
    </div>
  );
};

const PULSE_ORIGIN = 'https://mini-taiwan-pulse.itsmigu.com';
type MapStep = { label?: string; label_en?: string; [k: string]: string | number | undefined };

const pulseUrl = (params: MapStep) => {
  const q = new URLSearchParams({ v: '1' });
  for (const [k, v] of Object.entries(params)) {
    if (k === 'label' || k === 'label_en' || v === undefined || v === '') continue;
    q.set(k, String(v));
  }
  return `${PULSE_ORIGIN}/embed?${q.toString()}`;
};

// 只有目前這頁才掛 iframe：縮圖列、總覽、PDF 都只顯示離線底圖。
// 多個圖層時，第 2 個起每個圖層佔一步：放隱形的 <Step> 當探針，看揭露了幾個就切到第幾層
const MapProbe = () => <i data-map-probe="" />;

const PulseMap = ({ poster, base, steps }: { poster: string; base: MapStep; steps: MapStep[] }) => {
  const active = useIsActivePage();
  const [live, setLive] = useState(false);
  const [loaded, setLoaded] = useState('');
  const [k, setK] = useState(0);
  const probes = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = probes.current;
    if (!box) return;
    const sync = () => setK(box.querySelectorAll('[data-osd-step="revealed"]').length);
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(box, { subtree: true, attributes: true, attributeFilter: ['data-osd-step'] });
    return () => mo.disconnect();
  }, []);
  const cfg = { ...base, ...steps[Math.min(k, steps.length - 1)] };
  const url = pulseUrl(cfg);
  return (
    <div className={live ? 'pulse-map is-live' : 'pulse-map'} style={{ backgroundImage: `url(${poster})` }}>
      {active && (
        <iframe
          key={url}
          title="Mini Taiwan Pulse"
          src={url}
          allow="fullscreen"
          className={loaded === url ? 'is-loaded' : ''}
          onLoad={() => setTimeout(() => setLoaded(url), 700)}
        />
      )}
      <div className="shield" title="Click to interact" onClick={() => setLive(true)} />
      <div className="map-hud">
        <span
          className={live ? 'chip status is-live' : 'chip status'}
          style={live ? { cursor: 'pointer', pointerEvents: 'auto' } : undefined}
          onClick={() => setLive(false)}
        >
          <span className="zh">{live ? '操作中 · 點此回簡報' : '點地圖可操作'}</span>
          <span className="en">{live ? 'Live · click to return' : 'Click map to interact'}</span>
        </span>
        <span className="chip label">
          <span className="zh">{cfg.label}</span>
          <span className="en">{cfg.label_en || cfg.label}</span>
        </span>
        {/* 只在匯出的 PDF 顯示：PDF 裡沒有 iframe，改給可點的連結 */}
        <a className="chip open" href={url} target="_blank" rel="noreferrer">
          <span className="zh">在 Pulse 開啟這張地圖 ↗</span>
          <span className="en">Open this map in Pulse ↗</span>
        </a>
        {steps.length > 1 && (
          <span className="map-steps">
            {steps.map((_, j) => (
              <i key={j} className={j <= k ? 'is-on' : ''} />
            ))}
          </span>
        )}
      </div>
      <div ref={probes} style={{ display: 'none' }}>
        <Steps>
          {steps.slice(1).map((_, j) => (
            <Step key={j}>
              <MapProbe />
            </Step>
          ))}
        </Steps>
      </div>
    </div>
  );
};

// 錄影片段：只有目前這頁才掛 <video>，縮圖列、總覽、PDF 只顯示第一格畫面
const Clip = ({ src, poster, tag, cls }: { src: string; poster: string; tag?: ReactNode; cls?: string }) => {
  const active = useIsActivePage();
  return (
    <div className={cls ? `clip ${cls}` : 'clip'} style={{ backgroundImage: `url(${poster})` }}>
      {active && <video src={src} poster={poster} muted loop playsInline autoPlay />}
      {tag && <span className="fig-tag">{tag}</span>}
    </div>
  );
};

// 開場影片：只有目前這頁才掛 <video>，有聲音與播放控制
const SReel: Page = () => {
  const active = useIsActivePage();
  return (
    <Frame cls="slide is-night l-map">
      <div className="clip reel" style={{ backgroundImage: `url(${vReelPoster})` }}>
        {active && <video src={vReel} poster={vReelPoster} controls playsInline autoPlay />}
      </div>
    </Frame>
  );
};

// 講者介紹
const SIntro: Page = () => (
  <Frame cls="slide is-col">
    <div className="intro grow">
      <div className="avatar">
        <img src={imgAvatar} alt="migu" />
      </div>
      <div className="who">
        <p className="kicker">Hello</p>
        <h2>
          <span className="zh">Hi，我是 migu</span>
          <span className="en">Hi, I'm migu</span>
        </h2>
        <p className="role">
          <span className="zh">資料科學家</span>
          <span className="en">Data scientist</span>
        </p>
        <Steps>
          <div className="bio">
            <b>
              <span className="zh">大學</span>
              <span className="en">College</span>
            </b>
            <span>
              <span className="zh">都市計畫</span>
              <span className="en">Urban planning</span>
            </span>
          </div>
          <Step>
            <div className="bio">
              <b>
                <span className="zh">畢業之後</span>
                <span className="en">After graduating</span>
              </b>
              <span>
                <span className="zh">走資料分析，曾任職線上教育平台、金融業、電商</span>
                <span className="en">Data analysis in edtech, finance, and e-commerce</span>
              </span>
            </div>
          </Step>
          <Step>
            <div className="bio is-focus">
              <b>
                <span className="zh">這一年</span>
                <span className="en">This year</span>
              </b>
              <span>
                <span className="zh">重新研究都市：Mini Taiwan Pulse、Flight Arc</span>
                <span className="en">Back to studying cities: Mini Taiwan Pulse, Flight Arc</span>
              </span>
            </div>
          </Step>
        </Steps>
      </div>
    </div>
  </Frame>
);

// Cover
const P00: Page = () => (
  <Frame cls="slide is-night l-cover">
    {' '}
    <img className="cover-art" src={imgCoverPulse} alt="" />{' '}
    <p className="kicker">NTUT · Urban Dynamic Data Visualization · Week 08</p>{' '}
    <h1>
      Urban Dynamic
      <br />
      Data Visualization
    </h1>{' '}
    <p className="lede">
      <span className="zh">從資料的流動，看見城市如何運作</span>
      <span className="en">Seeing how cities work through the flow of data</span>
    </p>{' '}
    <div className="meta">
      {' '}
      <span>Week 08 · Concepts &amp; Cases</span> <span>Week 09 · Practice &amp; Build</span>{' '}
    </div>{' '}
  </Frame>
);

// 一句話
const P01: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={0} />
    <Steps>
      <p className="kicker">
        <span className="zh">這門課的一句話</span>
        <span className="en">The course in one line</span>
      </p>
      <h2>
        <span className="zh">從點位，一路走到模擬</span>
        <span className="en">From points all the way to simulation</span>
      </h2>
      <div className="grid-5 grow is-big">
        <Steps>
          <div className="icard">
            {' '}
            <svg viewBox="0 0 240 150">
              <g className="f-blue">
                <circle cx="40" cy="40" r="10"></circle>
                <circle cx="95" cy="85" r="10"></circle>
                <circle cx="150" cy="35" r="10"></circle>
                <circle cx="200" cy="110" r="10"></circle>
                <circle cx="60" cy="120" r="10"></circle>
                <circle cx="170" cy="75" r="10"></circle>
              </g>
            </svg>{' '}
            <span className="k">01 Points</span>{' '}
            <span className="t">
              <span className="zh">點位</span>
              <span className="en">Points</span>
            </span>{' '}
            <span className="d">
              <span className="zh">東西在哪裡</span>
              <span className="en">Where things are</span>
            </span>{' '}
          </div>
          <Step>
            <div className="icard">
              {' '}
              <svg viewBox="0 0 240 150">
                <rect x="8" y="20" width="96" height="110" rx="6" className="f-none s-line w3"></rect>
                <rect x="136" y="20" width="96" height="110" rx="6" className="f-none s-line w3"></rect>
                <g className="f-blue">
                  <circle cx="35" cy="50" r="9"></circle>
                  <circle cx="75" cy="60" r="9"></circle>
                  <circle cx="50" cy="100" r="9"></circle>
                  <circle cx="163" cy="50" r="9"></circle>
                </g>
                <circle cx="203" cy="60" r="9" className="f-red"></circle>
                <circle cx="178" cy="100" r="9" className="f-lime"></circle>
                <path d="M108 75 h22" className="s-orange w4"></path>
                <path d="M124 68 l8 7 -8 7" className="f-none s-orange w4"></path>
              </svg>{' '}
              <span className="k">02 Change</span>{' '}
              <span className="t">
                <span className="zh">變化</span>
                <span className="en">Change</span>
              </span>{' '}
              <span className="d">
                <span className="zh">哪裡不一樣了</span>
                <span className="en">What has changed</span>
              </span>{' '}
            </div>
          </Step>
          <Step>
            <div className="icard">
              {' '}
              <svg viewBox="0 0 240 150">
                <g className="f-none s-blue w3">
                  <path d="M40 40 L120 75 L200 35 M120 75 L80 120 M120 75 L185 115"></path>
                </g>
                <g className="f-blue">
                  <circle cx="40" cy="40" r="11"></circle>
                  <circle cx="200" cy="35" r="11"></circle>
                  <circle cx="80" cy="120" r="11"></circle>
                  <circle cx="185" cy="115" r="11"></circle>
                </g>
                <circle cx="120" cy="75" r="14" className="f-orange"></circle>
              </svg>{' '}
              <span className="k">03 Relationships</span>{' '}
              <span className="t">
                <span className="zh">關係</span>
                <span className="en">Relationships</span>
              </span>{' '}
              <span className="d">
                <span className="zh">誰和誰有關</span>
                <span className="en">What relates to what</span>
              </span>{' '}
            </div>
          </Step>
          <Step>
            <div className="icard">
              {' '}
              <svg viewBox="0 0 240 150">
                <path d="M120 22 A55 55 0 1 1 64 100" className="f-none s-blue w4 flowline"></path>
                <g className="f-blue">
                  <circle cx="120" cy="22" r="12"></circle>
                  <circle cx="173" cy="105" r="12"></circle>
                  <circle cx="66" cy="102" r="12"></circle>
                </g>
              </svg>{' '}
              <span className="k">04 Systems</span>{' '}
              <span className="t">
                <span className="zh">系統</span>
                <span className="en">Systems</span>
              </span>{' '}
              <span className="d">
                <span className="zh">關係怎麼互相牽動</span>
                <span className="en">How relationships interact</span>
              </span>{' '}
            </div>
          </Step>
          <Step>
            <div className="icard is-focus">
              {' '}
              <svg viewBox="0 0 240 150">
                <path d="M20 75 H100" className="s-ink w4"></path>
                <path
                  d="M100 75 C140 75 150 30 220 25 M100 75 H220 M100 75 C140 75 150 120 220 125"
                  className="f-none s-orange w4 dash"
                ></path>
                <circle cx="100" cy="75" r="10" className="f-orange"></circle>
              </svg>{' '}
              <span className="k">05 Simulation</span>{' '}
              <span className="t">
                <span className="zh">模擬</span>
                <span className="en">Simulation</span>
              </span>{' '}
              <span className="d">
                <span className="zh">如果……會怎樣</span>
                <span className="en">What if…</span>
              </span>{' '}
            </div>
          </Step>
        </Steps>
      </div>
      <Step>
        <div className="takeaway">
          {' '}
          <span className="zh">從點位看到變化，從變化找到關係，從關係理解系統，再從系統走向模擬。</span>{' '}
          <span className="en">
            From points to change. From change to relationships. From relationships to systems. From systems to
            simulation.
          </span>{' '}
        </div>
      </Step>
    </Steps>
  </Frame>
);

// 兩條主線
const P02: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={0} />{' '}
    <p className="kicker">
      <span className="zh">兩條主線</span>
      <span className="en">Two tracks</span>
    </p>{' '}
    <h2>
      <span className="zh">一條教你怎麼想，一條教你怎麼看「動態」</span>
      <span className="en">One for how to think, one for how to see dynamics</span>
    </h2>{' '}
    <div className="fig grow">
      {' '}
      <svg viewBox="0 0 1728 640">
        {' '}
        <text x="0" y="56" className="b" fontSize="36">
          <tspan className="t-blue">Analysis Thinking</tspan>
        </text>{' '}
        <text x="360" y="56" fontSize="30" className="t-mute zh">
          怎麼想
        </text>{' '}
        <text x="360" y="56" fontSize="30" className="t-mute en">
          how to think
        </text>{' '}
        <path d="M80 190 H1648" className="s-blue w10" strokeLinecap="round"></path>{' '}
        <g fontSize="32" textAnchor="middle" className="b">
          {' '}
          <text x="80" y="150">
            System
          </text>
          <text x="341" y="150">
            Question
          </text>
          <text x="602" y="150">
            Evidence
          </text>
          <text x="864" y="150">
            Data
          </text>
          <text x="1125" y="150">
            Visualization
          </text>
          <text x="1386" y="150">
            Insight
          </text>
          <text x="1648" y="150" className="t-orange">
            Action
          </text>{' '}
        </g>{' '}
        <g fontSize="28" textAnchor="middle" className="t-soft zh">
          {' '}
          <text x="80" y="250">
            系統
          </text>
          <text x="341" y="250">
            問題
          </text>
          <text x="602" y="250">
            證據
          </text>
          <text x="864" y="250">
            資料
          </text>
          <text x="1125" y="250">
            視覺化
          </text>
          <text x="1386" y="250">
            洞察
          </text>
          <text x="1648" y="250">
            行動
          </text>{' '}
        </g>{' '}
        <g className="f-paper s-blue w6">
          <circle cx="80" cy="190" r="18"></circle>
          <circle cx="341" cy="190" r="18"></circle>
          <circle cx="602" cy="190" r="18"></circle>
          <circle cx="864" cy="190" r="18"></circle>
          <circle cx="1125" cy="190" r="18"></circle>
          <circle cx="1386" cy="190" r="18"></circle>
        </g>{' '}
        <circle cx="1648" cy="190" r="22" className="f-orange"></circle>{' '}
      </svg>
      <Steps>
        <Step>
          <svg viewBox="0 0 1728 640" style={{ position: 'absolute', inset: 0 }}>
            <g>
              {' '}
              <text x="0" y="376" className="b" fontSize="36">
                <tspan className="t-cyan">Dynamic Visualization</tspan>
              </text>{' '}
              <text x="430" y="376" fontSize="30" className="t-mute zh">
                怎麼看動態
              </text>{' '}
              <text x="430" y="376" fontSize="30" className="t-mute en">
                how to see dynamics
              </text>{' '}
              <path d="M80 510 H1648" className="s-cyan w10" strokeLinecap="round"></path>{' '}
              <g fontSize="32" textAnchor="middle" className="b">
                {' '}
                <text x="80" y="470">
                  Snapshot
                </text>
                <text x="341" y="470">
                  Change
                </text>
                <text x="602" y="470">
                  Flow
                </text>
                <text x="864" y="470">
                  Relationship
                </text>
                <text x="1125" y="470">
                  Propagation
                </text>
                <text x="1386" y="470">
                  Scenario
                </text>
                <text x="1648" y="470" className="t-orange">
                  Simulation
                </text>{' '}
              </g>{' '}
              <g fontSize="28" textAnchor="middle" className="t-soft zh">
                {' '}
                <text x="80" y="570">
                  快照
                </text>
                <text x="341" y="570">
                  變化
                </text>
                <text x="602" y="570">
                  流動
                </text>
                <text x="864" y="570">
                  關係
                </text>
                <text x="1125" y="570">
                  傳播
                </text>
                <text x="1386" y="570">
                  情境
                </text>
                <text x="1648" y="570">
                  模擬
                </text>{' '}
              </g>{' '}
              <g className="f-paper s-cyan w6">
                <circle cx="80" cy="510" r="18"></circle>
                <circle cx="341" cy="510" r="18"></circle>
                <circle cx="602" cy="510" r="18"></circle>
                <circle cx="864" cy="510" r="18"></circle>
                <circle cx="1125" cy="510" r="18"></circle>
                <circle cx="1386" cy="510" r="18"></circle>
              </g>{' '}
              <circle cx="1648" cy="510" r="22" className="f-orange"></circle>{' '}
            </g>
          </svg>
        </Step>
        <Step>
          <svg viewBox="0 0 1728 640" style={{ position: 'absolute', inset: 0 }}>
            <path d="M1648 222 V478" className="s-orange w4 dash"></path>
            <text x="1620" y="360" fontSize="28" textAnchor="end" className="t-orange b zh">
              兩條線最後會合
            </text>
            <text x="1620" y="360" fontSize="28" textAnchor="end" className="t-orange b en">
              The two tracks converge
            </text>
          </svg>
        </Step>
      </Steps>{' '}
    </div>{' '}
  </Frame>
);

// 今天的路線
const P03: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={0} /> <p className="kicker">Week 08 · 180 min</p>{' '}
    <h2>
      <span className="zh">今天的大綱</span>
      <span className="en">Today's outline</span>
    </h2>{' '}
    <div className="agenda grow">
      {' '}
      <div className="row">
        <span className="n">0</span>
        <span className="nm">
          <span className="zh">開場</span>
          <span className="en">Opening</span>
        </span>
        <span className="bar" style={{ ['--m' as string]: '20' }}></span>
        <span className="q">
          <span className="zh">資料畫出來之後呢？</span>
          <span className="en">Mapped — then what?</span>
        </span>
      </div>{' '}
      <div className="row">
        <span className="n">1</span>
        <span className="nm">
          <span className="zh">系統思考</span>
          <span className="en">System thinking</span>
        </span>
        <span className="bar" style={{ ['--m' as string]: '30' }}></span>
        <span className="q">
          <span className="zh">不只看一個圖層</span>
          <span className="en">Beyond a single layer</span>
        </span>
      </div>{' '}
      <div className="row">
        <span className="n">2</span>
        <span className="nm">Question → Data</span>
        <span className="bar" style={{ ['--m' as string]: '25' }}></span>
        <span className="q">
          <span className="zh">從想知道，到找到資料</span>
          <span className="en">From curiosity to data</span>
        </span>
      </div>{' '}
      <div className="row">
        <span className="n">3</span>
        <span className="nm">
          <span className="zh">視覺化即思考</span>
          <span className="en">Visualization as thinking</span>
        </span>
        <span className="bar" style={{ ['--m' as string]: '30' }}></span>
        <span className="q">
          <span className="zh">不只是 Output</span>
          <span className="en">Not just output</span>
        </span>
      </div>{' '}
      <div className="row">
        <span className="n">4</span>
        <span className="nm">Pattern → Insight</span>
        <span className="bar" style={{ ['--m' as string]: '20' }}></span>
        <span className="q">
          <span className="zh">關係 ≠ 因果</span>
          <span className="en">Relationship ≠ causation</span>
        </span>
      </div>{' '}
      <div className="row">
        <span className="n">5</span>
        <span className="nm">
          <span className="zh">動態框架</span>
          <span className="en">Dynamic framework</span>
        </span>
        <span className="bar" style={{ ['--m' as string]: '20' }}></span>
        <span className="q">
          <span className="zh">不只是動畫</span>
          <span className="en">Not just animation</span>
        </span>
      </div>{' '}
      <div className="row is-case">
        <span className="n">6</span>
        <span className="nm">
          <span className="zh">案例：行道樹</span>
          <span className="en">Case: street trees</span>
        </span>
        <span className="bar" style={{ ['--m' as string]: '15' }}></span>
        <span className="q">What changed over time?</span>
      </div>{' '}
      <div className="row is-case">
        <span className="n">7</span>
        <span className="nm">
          <span className="zh">案例：橋梁</span>
          <span className="en">Case: bridges</span>
        </span>
        <span className="bar" style={{ ['--m' as string]: '15' }}></span>
        <span className="q">
          <span className="zh">少了它會怎樣？</span>
          <span className="en">What if it disappears?</span>
        </span>
      </div>{' '}
      <div className="row is-wrap">
        <span className="n">8</span>
        <span className="nm">
          <span className="zh">展示＋收尾</span>
          <span className="en">Showcase + wrap-up</span>
        </span>
        <span className="bar" style={{ ['--m' as string]: '5' }}></span>
        <span className="q">
          <span className="zh">銜接 Week 09</span>
          <span className="en">Toward Week 09</span>
        </span>
      </div>{' '}
    </div>{' '}
  </Frame>
);

// 00 Opening
const P04: Page = () => (
  <Frame cls="slide l-section">
    <Spine now={0} /> <div className="num">00</div>{' '}
    <div>
      {' '}
      <div className="question">
        <span className="zh">資料動起來之後，然後呢？</span>
        <span className="en">Data moves. Now what?</span>
      </div>{' '}
      <div className="sub">
        <span className="zh">很酷 → 所以呢？ → 系統</span>
        <span className="en">Cool → So what? → Systems</span>
      </div>{' '}
      <div className="time">0–20 min · Opening</div>{' '}
    </div>{' '}
  </Frame>
);

// 三種動態資料
const P05: Page = () => (
  <Frame cls="slide is-night is-col">
    <Spine now={0} />
    <Steps>
      <p className="kicker">
        <span className="zh">三種典型的動態資料</span>
        <span className="en">Three kinds of dynamic data</span>
      </p>
      <h2>
        <span className="zh">現在，我們幾乎可以把任何都市資料畫出來</span>
        <span className="en">Today we can visualize almost any urban data</span>
      </h2>
      <div className="grid-3 grow">
        <Steps>
          <div className="icard show">
            {' '}
            <div className="ph" style={{ backgroundImage: `url(${imgNorthernTaiwan3dRail})` }}></div>{' '}
            <span className="k">Mini Taiwan Pulse</span>{' '}
            <span className="t">
              <span className="zh">都市即時資料</span>
              <span className="en">Live city data</span>
            </span>{' '}
            <span className="d">
              <span className="zh">公車、高鐵、船舶、Open Data 圖層</span>
              <span className="en">Buses, high-speed rail, ships, open-data layers</span>
            </span>{' '}
          </div>
          <Step>
            <div className="icard show">
              {' '}
              <div className="ph" style={{ backgroundImage: `url(${imgFlightTrailArt})` }}></div>{' '}
              <span className="k">Flight Arc</span>{' '}
              <span className="t">
                <span className="zh">飛機軌跡</span>
                <span className="en">Flight tracks</span>
              </span>{' '}
              <span className="d">
                <span className="zh">起降、高度、歷史回放</span>
                <span className="en">Takeoffs &amp; landings, altitude, replay</span>
              </span>{' '}
            </div>
          </Step>
          <Step>
            <div className="icard show">
              {' '}
              <div
                className="ph"
                style={{ backgroundImage: `url(${imgWeather})`, backgroundPosition: 'center 30%' }}
              ></div>{' '}
              <span className="k">Weather</span>{' '}
              <span className="t">
                <span className="zh">氣溫格網</span>
                <span className="en">Temperature grid</span>
              </span>{' '}
              <span className="d">
                <span className="zh">天氣與大尺度環境變化</span>
                <span className="en">Weather and large-scale environmental change</span>
              </span>{' '}
            </div>
          </Step>
        </Steps>
      </div>
      <Step>
        <div className="takeaway">
          {' '}
          <span className="zh">把資料「放上去」的門檻，正在變低。</span>{' '}
          <span className="en">The barrier to putting data on a map is getting lower.</span>{' '}
        </div>
      </Step>
    </Steps>
  </Frame>
);

// 全部都在動
const P06: Page = () => (
  <Frame cls="slide is-night l-map">
    <Clip
      src={vAllMoving}
      poster={vAllMovingPoster}
      tag={
        <>
          <span className="zh">Pulse 錄影 · 航班、鐵道、公車、場站全開</span>
          <span className="en">Pulse recording · flights, rail, buses, stations all on</span>
        </>
      }
    />{' '}
    <div className="map-caption">
      {' '}
      <p className="kicker">Mini Taiwan Pulse</p>{' '}
      <h2>
        <span className="zh">
          所有東西都在動
          <br />
          但我們看懂了什麼？
        </span>
        <span className="en">
          Everything is moving.
          <br />
          But what do we actually understand?
        </span>
      </h2>{' '}
      <p>
        <span className="zh">
          有資料 ≠ 有資訊
          <br />
          有動畫 ≠ 有分析
        </span>
        <span className="en">
          Data ≠ information
          <br />
          Animation ≠ analysis
        </span>
      </p>{' '}
    </div>{' '}
  </Frame>
);

// Movement → Pattern
const P07: Page = () => (
  <Frame cls="slide is-night is-col">
    <Spine now={0} /> <p className="kicker">Flight Arc</p>{' '}
    <h2>
      <span className="zh">從移動，看見模式</span>
      <span className="en">From movement to pattern</span>
    </h2>{' '}
    <div className="grow" style={{ display: 'grid', gridTemplateColumns: '1.25fr 1fr', gap: '40px', minHeight: '0' }}>
      {' '}
      <div className="icard show fig" style={{ padding: '0', minHeight: '0' }}>
        <span className="fig-tag" style={{ zIndex: '2', top: '16px', right: '16px' }}>
          <span className="zh">Flight Arc · 英國 · 2026-02-18 · 4,167 班</span>
          <span className="en">Flight Arc · UK · 2026-02-18 · 4,167 flights</span>
        </span>
        <div className="ph" style={{ height: '100%', backgroundImage: `url(${imgFlightUkOverview})` }}></div>
      </div>{' '}
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '22px' }}>
        <Steps>
          <div className="icard txt">
            {' '}
            <span className="k">01 Movement</span>{' '}
            <span className="t">
              <span className="zh">很多條漂亮的線</span>
              <span className="en">Many beautiful lines</span>
            </span>{' '}
          </div>
          <Step>
            <div className="icard txt">
              {' '}
              <span className="k">02 Pattern</span>{' '}
              <span className="t">
                <span className="zh">航路集中、進離場方向、Holding</span>
                <span className="en">Corridors, arrival and departure paths, holding</span>
              </span>{' '}
            </div>
          </Step>
          <Step>
            <div className="icard txt is-focus">
              {' '}
              <span className="k">03 Interpretation</span>{' '}
              <span className="t">
                <span className="zh">機場怎麼運作？空域怎麼分配？</span>
                <span className="en">How does the airport work? How is airspace allocated?</span>
              </span>{' '}
            </div>
          </Step>
        </Steps>
      </div>{' '}
    </div>{' '}
  </Frame>
);

// 拆解 → Insight：一頁一個拆法，影片放大
const SPLITS = [
  {
    src: vFlightByAirport,
    poster: vFlightByAirportPoster,
    k: ['拆法 1 · 依機場上色', 'Split 1 · color by airport'],
    t: ['多座機場共用一片空域', 'Several airports share one airspace'],
    d: ['繁忙的倫敦空域，如何各自退避與分配軌跡', 'How crowded London skies keep traffic separated'],
  },
  {
    src: vFlightEgllArrDep,
    poster: vFlightEgllArrDepPoster,
    k: ['拆法 2 · 拆成進場／離場', 'Split 2 · arrive vs depart'],
    t: ['Heathrow：進場 628・離場 593', 'Heathrow: 628 arrivals, 593 departures'],
    d: ['藍色進場在外圍盤旋排隊，橘色離場向外散開', 'Blue arrivals hold on the edges; orange departures fan out'],
  },
] as const;

const FlightSplit = ({ on }: { on: number }) => (
  <Frame cls="slide is-night is-col">
    <Spine now={0} />
    <p className="kicker">
      <span className="zh">拆解 · 分析 · 編排</span>
      <span className="en">Decompose · analyze · arrange</span>
    </p>
    <h2>
      <span className="zh">同一批軌跡，拆開來才看得到 Insight</span>
      <span className="en">Split the tracks apart to see the insight</span>
    </h2>
    <div className="ptour is-clip grow">
      <div className="pt-list">
        {SPLITS.map((p, i) => (
          <div key={p.k[1]} className={i === on ? 'pt-item is-on' : 'pt-item'}>
            <span className="k">
              <span className="zh">{p.k[0]}</span>
              <span className="en">{p.k[1]}</span>
            </span>
            <span className="t">
              <span className="zh">{p.t[0]}</span>
              <span className="en">{p.t[1]}</span>
            </span>
            <span className="d">
              <span className="zh">{p.d[0]}</span>
              <span className="en">{p.d[1]}</span>
            </span>
          </div>
        ))}
        {on === 1 && (
          <Steps>
            <Step>
              <div className="takeaway">
                <span className="zh">動畫不是 Insight；拆解之後浮現的「運作模式」才是。</span>
                <span className="en">Animation isn&apos;t the insight; the pattern that decomposition reveals is.</span>
              </div>
            </Step>
          </Steps>
        )}
      </div>
      <Clip
        src={SPLITS[on].src}
        poster={SPLITS[on].poster}
        tag={
          <>
            <span className="zh">Flight Arc 錄影 · 2026-02-18</span>
            <span className="en">Flight Arc recording · 2026-02-18</span>
          </>
        }
      />
    </div>
  </Frame>
);

const P08A: Page = () => <FlightSplit on={0} />;
const P08B: Page = () => <FlightSplit on={1} />;

// Animation ≠ DV
const P09: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={0} />{' '}
    <p className="kicker">
      <span className="zh">核心區分</span>
      <span className="en">The key distinction</span>
    </p>{' '}
    <h2>
      <span className="zh">動畫讓資料動起來；動態視覺化讓變化有意義</span>
      <span className="en">Animation moves data. Dynamic visualization gives change meaning.</span>
    </h2>{' '}
    <div className="vs grow">
      <Steps>
        <div className="hd">
          <span>Animation</span>
          <span className="op">≠</span>
          <span className="is-dv">Dynamic Visualization</span>
        </div>
        <div>
          <span className="big">Motion</span>
          <span className="ar">→</span>
          <span className="big is-dv">Meaning</span>
        </div>
        <Step>
          <div>
            <span>
              <span className="zh">東西動起來</span>
              <span className="en">Things move</span>
            </span>
            <span className="ar">→</span>
            <span className="is-dv">
              <span className="zh">變化被理解</span>
              <span className="en">Change is understood</span>
            </span>
          </div>
        </Step>
        <Step>
          <div>
            <span>
              <span className="zh">飛機在飛</span>
              <span className="en">Planes are flying</span>
            </span>
            <span className="ar">→</span>
            <span className="is-dv">
              <span className="zh">機場如何運作？</span>
              <span className="en">How does the airport work?</span>
            </span>
          </div>
        </Step>
        <Step>
          <div>
            <span>
              <span className="zh">公車在移動</span>
              <span className="en">Buses are moving</span>
            </span>
            <span className="ar">→</span>
            <span className="is-dv">
              <span className="zh">擁擠在哪裡形成？</span>
              <span className="en">Where does crowding form?</span>
            </span>
          </div>
        </Step>
        <Step>
          <div>
            <span>
              <span className="zh">雲在移動</span>
              <span className="en">Clouds are moving</span>
            </span>
            <span className="ar">→</span>
            <span className="is-dv">
              <span className="zh">天氣系統如何發展？</span>
              <span className="en">How does the weather system evolve?</span>
            </span>
          </div>
        </Step>
      </Steps>
    </div>{' '}
  </Frame>
);

// AI 時代
const P12: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={0} />
    <Steps>
      <p className="kicker">
        <span className="zh">AI 時代</span>
        <span className="en">In the AI era</span>
      </p>
      <h2>
        <span className="zh">當視覺化越來越容易，思考反而更重要</span>
        <span className="en">When visuals get easy, thinking matters more</span>
      </h2>
      <div
        className="grow ai-era"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto 1fr',
          gap: '40px',
          alignItems: 'stretch',
          marginTop: '12px',
        }}
      >
        <Steps>
          <div className="icard">
            {' '}
            <span className="k">Before</span>{' '}
            <span className="t">
              <span className="zh">每一步都要自己來</span>
              <span className="en">You had to do every step yourself</span>
            </span>{' '}
            <div className="chips is-hot">
              <span className="chip">
                <span className="zh">找資料</span>
                <span className="en">Find data</span>
              </span>
              <span className="chip">
                <span className="zh">寫程式</span>
                <span className="en">Code</span>
              </span>
              <span className="chip">GIS</span>
              <span className="chip">
                <span className="zh">前端</span>
                <span className="en">Front-end</span>
              </span>
              <span className="chip">Deploy</span>
            </div>{' '}
          </div>
          <svg viewBox="0 0 120 80" width="120">
            <path d="M10 40 H100" className="s-orange w6" stroke="#f05a47" strokeWidth="6"></path>
            <path d="M85 22 L108 40 L85 58" fill="none" stroke="#f05a47" strokeWidth="6"></path>
          </svg>
          <Step>
            <div className="icard">
              {' '}
              <span className="k">Now · AI</span>{' '}
              <span className="t">
                <span className="zh">AI 可以快速協助</span>
                <span className="en">AI helps quickly</span>
              </span>{' '}
              <div className="chips">
                <span className="chip">
                  <span className="zh">找 Dataset</span>
                  <span className="en">Datasets</span>
                </span>
                <span className="chip">
                  <span className="zh">寫 Code</span>
                  <span className="en">Code</span>
                </span>
                <span className="chip">
                  <span className="zh">做轉換</span>
                  <span className="en">Convert</span>
                </span>
                <span className="chip">
                  <span className="zh">畫圖</span>
                  <span className="en">Charts</span>
                </span>
                <span className="chip">Prototype</span>
              </div>{' '}
            </div>
          </Step>
        </Steps>
      </div>
      <Step>
        <div className="takeaway">
          {' '}
          <span className="zh">瓶頸從「畫得出來」移到「想得清楚」。那人要更擅長什麼？</span>{' '}
          <span className="en">
            The bottleneck moves from drawing it to thinking it through. So what should people get better at?
          </span>{' '}
        </div>
      </Step>
    </Steps>
  </Frame>
);

// Layers → System
const P14: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={0} />{' '}
    <p className="kicker">
      <span className="zh">銜接 Part 1</span>
      <span className="en">Into Part 1</span>
    </p>{' '}
    <h2>
      <span className="zh">為什麼這些資料應該被放在一起？</span>
      <span className="en">Why should these layers sit together?</span>
    </h2>{' '}
    <div className="fig grow">
      {' '}
      <svg viewBox="0 0 1728 640">
        {' '}
        <g fontSize="34" className="b">
          {' '}
          <g className="f-paper2 s-ink w2">
            <rect x="0" y="40" width="330" height="84" rx="6"></rect>
            <rect x="0" y="150" width="330" height="84" rx="6"></rect>
            <rect x="0" y="260" width="330" height="84" rx="6"></rect>
            <rect x="0" y="370" width="330" height="84" rx="6"></rect>
            <rect x="0" y="480" width="330" height="84" rx="6"></rect>
          </g>{' '}
          <g className="zh">
            <text x="40" y="94">
              降雨
            </text>
            <text x="40" y="204">
              河川
            </text>
            <text x="40" y="314">
              農田
            </text>
            <text x="40" y="424">
              工廠
            </text>
            <text x="40" y="534">
              取水口
            </text>
          </g>{' '}
          <g className="en">
            <text x="40" y="94">
              Rainfall
            </text>
            <text x="40" y="204">
              River
            </text>
            <text x="40" y="314">
              Farmland
            </text>
            <text x="40" y="424">
              Factory
            </text>
            <text x="40" y="534">
              Water intake
            </text>
          </g>{' '}
        </g>{' '}
        <text x="165" y="620" fontSize="28" textAnchor="middle" className="mono t-mute">
          LAYERS
        </text>{' '}
      </svg>
      <Steps>
        <Step>
          <svg viewBox="0 0 1728 640" style={{ position: 'absolute', inset: 0 }}>
            <g>
              {' '}
              <g className="f-none s-cyan w4 flowline">
                {' '}
                <path d="M330 82 C520 82 520 192 700 192"></path>
                <path d="M330 192 H700"></path>
                <path d="M330 302 C520 302 520 192 700 192"></path>
                <path d="M330 412 C520 412 520 192 700 192"></path> <path d="M700 192 C860 192 860 522 330 522"></path>{' '}
              </g>{' '}
              <g fontSize="28" className="t-soft">
                {' '}
                <text x="420" y="150" className="zh">
                  匯流
                </text>
                <text x="420" y="150" className="en">
                  flows into
                </text>{' '}
                <text x="420" y="285" className="zh">
                  灌溉
                </text>
                <text x="420" y="285" className="en">
                  irrigates
                </text>{' '}
                <text x="420" y="400" className="zh">
                  排放
                </text>
                <text x="420" y="400" className="en">
                  discharges
                </text>{' '}
                <text x="760" y="420" className="zh">
                  流到下游
                </text>
                <text x="760" y="420" className="en">
                  flows downstream
                </text>{' '}
              </g>{' '}
              <circle cx="700" cy="192" r="18" className="f-cyan"></circle>{' '}
              <text x="700" y="620" fontSize="28" textAnchor="middle" className="mono t-mute">
                RELATIONSHIPS
              </text>{' '}
            </g>
          </svg>
        </Step>
        <Step>
          <svg viewBox="0 0 1728 640" style={{ position: 'absolute', inset: 0 }}>
            <g>
              {' '}
              <path d="M1000 300 H1120" className="s-orange w6"></path>
              <path d="M1100 280 L1124 300 L1100 320" className="f-none s-orange w6"></path>{' '}
              <circle cx="1420" cy="300" r="230" className="f-cyan-soft s-cyan w4"></circle>{' '}
              <path d="M1420 130 A170 170 0 1 1 1268 380" className="f-none s-blue w6 flowline"></path>{' '}
              <text x="1420" y="290" fontSize="52" textAnchor="middle" className="b zh">
                水資源系統
              </text>{' '}
              <text x="1420" y="290" fontSize="46" textAnchor="middle" className="b en">
                Water
              </text>{' '}
              <text x="1420" y="350" fontSize="46" textAnchor="middle" className="b en">
                system
              </text>{' '}
              <text x="1420" y="620" fontSize="28" textAnchor="middle" className="mono t-mute">
                SYSTEM
              </text>{' '}
            </g>
          </svg>
        </Step>
      </Steps>{' '}
    </div>{' '}
  </Frame>
);

// 今天要學的
const P15: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={0} />
    <Steps>
      <p className="kicker">
        <span className="zh">今天的目標</span>
        <span className="en">Today's goal</span>
      </p>
      <h2>
        <span className="zh">今天，開始學會問「下一個問題」</span>
        <span className="en">Today, start learning to ask the next question</span>
      </h2>
      <div className="qlist grow">
        <Steps>
          <div>
            <b>1</b>
            <span>
              <span className="zh">什麼正在改變？</span>
              <span className="en">What is changing?</span>
            </span>
            <small
              style={{
                marginLeft: 'auto',
                fontFamily: 'var(--mono)',
                fontSize: '26px',
                fontWeight: 500,
                color: 'var(--ink-mute)',
              }}
            >
              Part 0 · 5
            </small>
          </div>
          <Step>
            <div>
              <b>2</b>
              <span>
                <span className="zh">它跟什麼有關？</span>
                <span className="en">What is it related to?</span>
              </span>
              <small
                style={{
                  marginLeft: 'auto',
                  fontFamily: 'var(--mono)',
                  fontSize: '26px',
                  fontWeight: 500,
                  color: 'var(--ink-mute)',
                }}
              >
                Part 1
              </small>
            </div>
          </Step>
          <Step>
            <div>
              <b>3</b>
              <span>
                <span className="zh">為什麼可能會這樣？</span>
                <span className="en">Why might it be happening?</span>
              </span>
              <small
                style={{
                  marginLeft: 'auto',
                  fontFamily: 'var(--mono)',
                  fontSize: '26px',
                  fontWeight: 500,
                  color: 'var(--ink-mute)',
                }}
              >
                Part 2–4
              </small>
            </div>
          </Step>
          <Step>
            <div>
              <b>4</b>
              <span>
                <span className="zh">下一步要看什麼？</span>
                <span className="en">What should I look at next?</span>
              </span>
              <small
                style={{
                  marginLeft: 'auto',
                  fontFamily: 'var(--mono)',
                  fontSize: '26px',
                  fontWeight: 500,
                  color: 'var(--ink-mute)',
                }}
              >
                Part 4 → Cases
              </small>
            </div>
          </Step>
        </Steps>
      </div>
      <Step>
        <div className="takeaway">
          {' '}
          <span className="zh">目標不是記住更多圖層，而是知道下一步要問什麼。</span>{' '}
          <span className="en">The goal is not to remember more layers. It is to know what to ask next.</span>{' '}
        </div>
      </Step>
    </Steps>
  </Frame>
);

// 01 System
const P18: Page = () => (
  <Frame cls="slide l-section">
    <Spine now={1} /> <div className="num">01</div>{' '}
    <div>
      {' '}
      <div className="question">
        <span className="zh">
          不只看一個圖層，
          <br />
          而是看一套系統
        </span>
        <span className="en">
          Not one layer —<br />a system
        </span>
      </div>{' '}
      <div className="time">20–50 min · System Thinking</div>{' '}
    </div>{' '}
  </Frame>
);

// What makes a system?
const S1What: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={1} />
    <p className="kicker">Meadows · Thinking in Systems</p>
    <h2>
      <span className="zh">一套系統由四件事構成</span>
      <span className="en">A system is made of four things</span>
    </h2>
    <div className="grid-4 grow is-big">
      <Steps>
        <div className="icard">
          <svg viewBox="0 0 300 170">
            <g className="f-blue">
              <circle cx="60" cy="60" r="22" />
              <circle cx="150" cy="110" r="22" />
              <circle cx="240" cy="55" r="22" />
            </g>
          </svg>
          <span className="k">Elements</span>
          <span className="t">
            <span className="zh">元素</span>
            <span className="en">Elements</span>
          </span>
          <span className="d">
            <span className="zh">有哪些事物、行動者、資源？</span>
            <span className="en">What things, actors, and resources?</span>
          </span>
        </div>
        <Step>
          <div className="icard">
            <svg viewBox="0 0 300 170">
              <path d="M60 60 L150 110 L240 55" className="f-none s-blue w6 flowline" />
              <g className="f-blue">
                <circle cx="60" cy="60" r="22" />
                <circle cx="150" cy="110" r="22" />
                <circle cx="240" cy="55" r="22" />
              </g>
            </svg>
            <span className="k">Interconnections</span>
            <span className="t">
              <span className="zh">連結</span>
              <span className="en">Interconnections</span>
            </span>
            <span className="d">
              <span className="zh">它們如何連動？</span>
              <span className="en">How do they affect each other?</span>
            </span>
          </div>
        </Step>
        <Step>
          <div className="icard">
            <svg viewBox="0 0 300 170">
              <circle cx="150" cy="85" r="70" className="f-cyan-soft s-cyan w4" />
              <circle cx="150" cy="85" r="38" className="f-none s-cyan w4" />
              <circle cx="150" cy="85" r="10" className="f-orange" />
            </svg>
            <span className="k">Function / Purpose</span>
            <span className="t">
              <span className="zh">功能</span>
              <span className="en">Function</span>
            </span>
            <span className="d">
              <span className="zh">這套系統在做什麼？</span>
              <span className="en">What does the system do?</span>
            </span>
          </div>
        </Step>
        <Step>
          <div className="icard is-focus">
            <svg viewBox="0 0 300 170">
              <path d="M20 150 H280 M20 150 V20" className="s-mute w3" />
              <path d="M30 120 C80 120 90 60 140 60 S200 120 270 50" className="f-none s-orange w6" />
              <path d="M110 150 V30" className="s-ink w3 dash" />
            </svg>
            <span className="k">Behavior over time</span>
            <span className="t">
              <span className="zh">時間行為</span>
              <span className="en">Behavior over time</span>
            </span>
            <span className="d">
              <span className="zh">受到變化後如何回應？</span>
              <span className="en">How does it respond to change?</span>
            </span>
          </div>
        </Step>
      </Steps>
    </div>
    <Steps>
      <Step>
        <div className="takeaway">
          <span className="zh">交通系統不是車站與道路的清單，而是移動人與貨物的互動結構。</span>
          <span className="en">
            A transport system is not a list of stations and roads, but an interacting structure that moves people and
            goods.
          </span>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// Things vs relationships
const S1Things: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={1} />
    <p className="kicker">
      <span className="zh">節點清單 vs 關係圖</span>
      <span className="en">Node list vs relationship map</span>
    </p>
    <h2>
      <span className="zh">物件的地圖，不等於關係的地圖</span>
      <span className="en">A map of things is not a map of relationships</span>
    </h2>
    <div className="fig grow">
      <svg viewBox="0 0 1728 600">
        <rect x="0" y="0" width="780" height="600" rx="8" className="f-paper2" />
        <text x="30" y="50" fontSize="26" className="mono t-mute">
          NODES ONLY
        </text>
        <g fontSize="34" className="b" textAnchor="middle">
          <g className="f-paper s-ink w3">
            <rect x="80" y="110" width="180" height="76" rx="38" />
            <rect x="460" y="140" width="180" height="76" rx="38" />
            <rect x="140" y="320" width="180" height="76" rx="38" />
            <rect x="500" y="370" width="180" height="76" rx="38" />
            <rect x="260" y="480" width="180" height="76" rx="38" />
          </g>
          <text x="170" y="160" className="zh">
            降雨
          </text>
          <text x="170" y="160" className="en">
            Rain
          </text>
          <text x="550" y="190" className="zh">
            河川
          </text>
          <text x="550" y="190" className="en">
            River
          </text>
          <text x="230" y="370" className="zh">
            排水
          </text>
          <text x="230" y="370" className="en">
            Drains
          </text>
          <text x="590" y="420" className="zh">
            道路
          </text>
          <text x="590" y="420" className="en">
            Roads
          </text>
          <text x="350" y="530" className="zh">
            醫院
          </text>
          <text x="350" y="530" className="en">
            Hospital
          </text>
        </g>
        <text x="390" y="300" fontSize="120" textAnchor="middle" className="t-mute">
          ?
        </text>
      </svg>
      <Steps>
        <Step>
          <svg viewBox="0 0 1728 600" style={{ position: 'absolute', inset: 0 }}>
            <rect x="840" y="0" width="888" height="600" rx="8" className="f-paper s-blue w3" />
            <text x="870" y="50" fontSize="26" className="mono t-blue">
              SEMANTIC CONNECTIONS
            </text>
            <g className="f-none s-blue w4">
              <path d="M1050 186 L1050 300" />
              <path d="M1140 148 H1380" />
              <path d="M1050 376 L1050 470" />
              <path d="M1140 508 H1380" />
            </g>
            <g className="f-blue">
              <path d="M1040 290 L1050 306 L1060 290 Z" />
              <path d="M1370 138 L1386 148 L1370 158 Z" />
              <path d="M1040 460 L1050 476 L1060 460 Z" />
              <path d="M1370 498 L1386 508 L1370 518 Z" />
            </g>
            <g fontSize="34" className="b" textAnchor="middle">
              <g className="f-paper s-ink w3">
                <rect x="960" y="110" width="180" height="76" rx="38" />
                <rect x="1390" y="110" width="200" height="76" rx="38" />
                <rect x="960" y="300" width="180" height="76" rx="38" />
                <rect x="960" y="470" width="180" height="76" rx="38" />
                <rect x="1390" y="470" width="200" height="76" rx="38" />
              </g>
              <text x="1050" y="160" className="zh">
                降雨
              </text>
              <text x="1050" y="160" className="en">
                Rain
              </text>
              <text x="1490" y="160" className="zh">
                河川
              </text>
              <text x="1490" y="160" className="en">
                River
              </text>
              <text x="1050" y="350" className="zh">
                排水
              </text>
              <text x="1050" y="350" className="en">
                Drains
              </text>
              <text x="1050" y="520" className="zh">
                道路
              </text>
              <text x="1050" y="520" className="en">
                Roads
              </text>
              <text x="1490" y="520" className="zh">
                醫院
              </text>
              <text x="1490" y="520" className="en">
                Hospital
              </text>
            </g>
            <g fontSize="28" className="t-blue b">
              <text x="1260" y="132" textAnchor="middle" className="zh">
                匯入
              </text>
              <text x="1260" y="132" textAnchor="middle" className="en">
                flows into
              </text>
              <text x="1070" y="255" className="zh">
                超過容量
              </text>
              <text x="1070" y="255" className="en">
                over capacity
              </text>
              <text x="1070" y="430" className="zh">
                溢流到
              </text>
              <text x="1070" y="430" className="en">
                overflows to
              </text>
              <text x="1260" y="492" textAnchor="middle" className="zh">
                通往
              </text>
              <text x="1260" y="492" textAnchor="middle" className="en">
                leads to
              </text>
            </g>
          </svg>
        </Step>
      </Steps>
    </div>
    <Steps>
      <Step>
        <div className="takeaway">
          <span className="zh">結構在連線裡：要說得出「為什麼畫這條線」。</span>
          <span className="en">The structure lives in the connections: say why you drew each line.</span>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// Start from the phenomenon
const S1Phenom: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={1} />
    <p className="kicker">
      <span className="zh">第一條線從哪裡開始</span>
      <span className="en">Where the first line starts</span>
    </p>
    <h2>
      <span className="zh">從現象出發：往前找原因，往後找影響</span>
      <span className="en">From the phenomenon: causes back, impacts forward</span>
    </h2>
    <div className="fig grow">
      <span className="fig-tag">
        <span className="zh">假說草圖</span>
        <span className="en">HYPOTHESIS SKETCH</span>
      </span>
      <svg viewBox="0 0 1728 560">
        <rect x="664" y="200" width="400" height="140" rx="10" className="f-orange" />
        <text x="864" y="282" fontSize="44" textAnchor="middle" className="b t-white zh">
          某區經常淹水
        </text>
        <text x="864" y="282" fontSize="38" textAnchor="middle" className="b t-white en">
          Frequent flooding
        </text>
      </svg>
      <Steps>
        <Step>
          <svg viewBox="0 0 1728 560" style={{ position: 'absolute', inset: 0 }}>
            <text x="300" y="60" fontSize="40" textAnchor="middle" className="mono b t-blue">
              ← WHY?
            </text>
            <g className="f-none s-blue w4 dash">
              <path d="M664 270 C560 270 540 140 470 140" />
              <path d="M664 270 H470" />
              <path d="M664 270 C560 270 540 400 470 400" />
            </g>
            <g className="f-paper s-blue w3 dash">
              <rect x="110" y="100" width="360" height="80" rx="40" />
              <rect x="110" y="230" width="360" height="80" rx="40" />
              <rect x="110" y="360" width="360" height="80" rx="40" />
            </g>
            <g fontSize="32" textAnchor="middle" className="b">
              <text x="290" y="152" className="zh">
                短延時強降雨
              </text>
              <text x="290" y="152" className="en">
                Short, intense rainfall
              </text>
              <text x="290" y="282" className="zh">
                低窪地形
              </text>
              <text x="290" y="282" className="en">
                Low-lying land
              </text>
              <text x="290" y="412" className="zh">
                排水容量不足
              </text>
              <text x="290" y="412" className="en">
                Insufficient drainage
              </text>
            </g>
            <text x="290" y="500" fontSize="26" textAnchor="middle" className="t-mute zh">
              可能的條件／觸發（待驗證）
            </text>
            <text x="290" y="500" fontSize="26" textAnchor="middle" className="t-mute en">
              possible conditions / triggers (to verify)
            </text>
          </svg>
        </Step>
        <Step>
          <svg viewBox="0 0 1728 560" style={{ position: 'absolute', inset: 0 }}>
            <text x="1428" y="60" fontSize="40" textAnchor="middle" className="mono b t-orange">
              SO WHAT? →
            </text>
            <g className="f-none s-orange w4">
              <path d="M1064 270 C1170 270 1190 140 1258 140" />
              <path d="M1064 270 H1258" />
              <path d="M1064 270 C1170 270 1190 400 1258 400" />
            </g>
            <g className="f-paper s-orange w3">
              <rect x="1258" y="100" width="360" height="80" rx="40" />
              <rect x="1258" y="230" width="360" height="80" rx="40" />
              <rect x="1258" y="360" width="360" height="80" rx="40" />
            </g>
            <g fontSize="32" textAnchor="middle" className="b">
              <text x="1438" y="152" className="zh">
                道路中斷
              </text>
              <text x="1438" y="152" className="en">
                Roads cut off
              </text>
              <text x="1438" y="282" className="zh">
                住戶與店家損失
              </text>
              <text x="1438" y="282" className="en">
                Home &amp; shop losses
              </text>
              <text x="1438" y="412" className="zh">
                就醫時間拉長
              </text>
              <text x="1438" y="412" className="en">
                Longer time to care
              </text>
            </g>
            <text x="1438" y="500" fontSize="26" textAnchor="middle" className="t-mute zh">
              暴露、影響、次級影響
            </text>
            <text x="1438" y="500" fontSize="26" textAnchor="middle" className="t-mute en">
              exposure, impacts, secondary impacts
            </text>
          </svg>
        </Step>
      </Steps>
    </div>
    <Steps>
      <Step>
        <div className="takeaway">
          <span className="zh">同樣一場雨，為什麼有些街區淹水，有些沒有？</span>
          <span className="en">Same rain — why do some blocks flood and others don't?</span>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// Every edge must mean something
const S1Edge: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={1} />
    <p className="kicker">
      <span className="zh">System Map 只有一條規則</span>
      <span className="en">System Map has only one rule</span>
    </p>
    <h2>
      <span className="zh">每一條線都要說得出意思</span>
      <span className="en">Every edge must mean something</span>
    </h2>
    <div className="fig grow">
      <span className="fig-tag">
        <span className="zh">示意</span>
        <span className="en">Illustrative</span>
      </span>
      <svg viewBox="0 0 1728 620">
        <text x="0" y="40" fontSize="26" className="mono t-mute zh">
          沒有語意
        </text>
        <text x="0" y="40" fontSize="26" className="mono t-mute en">
          NO MEANING
        </text>
        <g className="s-mute w3">
          <path d="M400 70 H620 M820 70 H1040" />
        </g>
        <g fontSize="32" textAnchor="middle" className="b">
          <g className="f-paper2 s-mute w2">
            <rect x="220" y="36" width="180" height="68" rx="34" />
            <rect x="620" y="36" width="200" height="68" rx="34" />
            <rect x="1040" y="36" width="180" height="68" rx="34" />
          </g>
          <text x="310" y="82" className="zh">
            降雨
          </text>
          <text x="310" y="82" className="en">
            Rain
          </text>
          <text x="720" y="82" className="zh">
            河川
          </text>
          <text x="720" y="82" className="en">
            River
          </text>
          <text x="1130" y="82" className="zh">
            淹水
          </text>
          <text x="1130" y="82" className="en">
            Flood
          </text>
        </g>
      </svg>
      <Steps>
        <Step>
          <svg viewBox="0 0 1728 620" style={{ position: 'absolute', inset: 0 }}>
            <text x="0" y="180" fontSize="26" className="mono t-blue zh">
              有語意：關係類別＋方向＋動詞
            </text>
            <text x="0" y="180" fontSize="26" className="mono t-blue en">
              WITH MEANING: TYPE + DIRECTION + VERB
            </text>
            <g fontSize="32" className="b">
              <g className="f-paper s-ink w3">
                <rect x="0" y="210" width="300" height="72" rx="8" />
                <rect x="620" y="210" width="300" height="72" rx="8" />
                <rect x="0" y="310" width="300" height="72" rx="8" />
                <rect x="620" y="310" width="300" height="72" rx="8" />
                <rect x="0" y="410" width="300" height="72" rx="8" />
                <rect x="620" y="410" width="300" height="72" rx="8" />
                <rect x="0" y="510" width="300" height="72" rx="8" />
                <rect x="620" y="510" width="300" height="72" rx="8" />
              </g>
              <g textAnchor="middle">
                <text x="150" y="257" className="zh">
                  降雨強度
                </text>
                <text x="150" y="257" className="en">
                  Rain intensity
                </text>
                <text x="770" y="257" className="zh">
                  地表逕流
                </text>
                <text x="770" y="257" className="en">
                  Runoff
                </text>
                <text x="150" y="357" className="zh">
                  排水容量
                </text>
                <text x="150" y="357" className="en">
                  Drain capacity
                </text>
                <text x="770" y="357" className="zh">
                  可排除水量
                </text>
                <text x="770" y="357" className="en">
                  Drainable volume
                </text>
                <text x="150" y="457" className="zh">
                  積水
                </text>
                <text x="150" y="457" className="en">
                  Ponding
                </text>
                <text x="770" y="457" className="zh">
                  道路通行
                </text>
                <text x="770" y="457" className="en">
                  Road access
                </text>
                <text x="150" y="557" className="zh">
                  道路中斷
                </text>
                <text x="150" y="557" className="en">
                  Road closures
                </text>
                <text x="770" y="557" className="zh">
                  醫療可達性
                </text>
                <text x="770" y="557" className="en">
                  Healthcare access
                </text>
              </g>
            </g>
            <g className="f-none w4">
              <path d="M300 246 H608" className="s-blue" />
              <path d="M300 346 H608" className="s-blue" strokeDasharray="22 10" />
              <path d="M300 446 H608" className="s-blue" />
              <path d="M300 546 H608" className="s-orange" strokeDasharray="4 8" />
            </g>
            <g>
              <path d="M600 236 L618 246 L600 256 Z" className="f-blue" />
              <path d="M600 336 L618 346 L600 356 Z" className="f-blue" />
              <path d="M600 436 L618 446 L600 456 Z" className="f-blue" />
              <path d="M600 536 L618 546 L600 556 Z" className="f-orange" />
            </g>
            <g fontSize="30" textAnchor="middle" className="b">
              <text x="454" y="234" className="t-blue zh">
                增加
              </text>
              <text x="454" y="234" className="t-blue en">
                increases
              </text>
              <text x="454" y="334" className="t-blue zh">
                限制
              </text>
              <text x="454" y="334" className="t-blue en">
                limits
              </text>
              <text x="454" y="434" className="t-blue zh">
                阻斷
              </text>
              <text x="454" y="434" className="t-blue en">
                blocks
              </text>
              <text x="454" y="534" className="t-orange zh">
                降低
              </text>
              <text x="454" y="534" className="t-orange en">
                reduces
              </text>
            </g>
          </svg>
        </Step>
        <Step>
          <svg viewBox="0 0 1728 620" style={{ position: 'absolute', inset: 0 }}>
            <rect x="1060" y="210" width="668" height="372" rx="8" className="f-paper2" />
            <text x="1100" y="262" fontSize="28" className="mono t-mute zh">
              證據狀態
            </text>
            <text x="1100" y="262" fontSize="28" className="mono t-mute en">
              EVIDENCE STATUS
            </text>
            <g className="f-none w4">
              <path d="M1100 340 H1220" className="s-blue" />
              <path d="M1100 430 H1220" className="s-blue" strokeDasharray="22 10" />
              <path d="M1100 520 H1220" className="s-orange" strokeDasharray="4 8" />
            </g>
            <g fontSize="32" className="b">
              <text x="1250" y="351" className="zh">
                已觀測
              </text>
              <text x="1250" y="351" className="en">
                Observed
              </text>
              <text x="1250" y="441" className="zh">
                有來源支持
              </text>
              <text x="1250" y="441" className="en">
                Source-backed
              </text>
              <text x="1250" y="531" className="t-orange zh">
                待驗證假說
              </text>
              <text x="1250" y="531" className="t-orange en">
                Hypothesis to verify
              </text>
            </g>
          </svg>
        </Step>
      </Steps>
    </div>
  </Frame>
);

// Flooding as a six-layer system
const S1Six: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={1} />
    <p className="kicker">
      <span className="zh">課程整合框架（參考 UNDRR 風險概念）</span>
      <span className="en">Course framework, informed by UNDRR risk concepts</span>
    </p>
    <h2>
      <span className="zh">把淹水拆成六層</span>
      <span className="en">Breaking flooding into six layers</span>
    </h2>
    <div className="fig grow">
      <svg viewBox="0 0 1728 640">
        <path d="M130 600 H1598" className="s-line w4" />
      </svg>
      <Steps>
        <Step>
          <svg viewBox="0 0 1728 640" style={{ position: 'absolute', inset: 0 }}>
            <rect x="0" y="0" width="266" height="470" rx="8" className="f-paper2 s-mute w2" />
            <text x="20" y="50" fontSize="26" className="mono t-mute">
              01
            </text>
            <text x="20" y="100" fontSize="32" className="b zh">
              基礎條件
            </text>
            <text x="20" y="100" fontSize="28" className="b en">
              Baseline
            </text>
            <text x="20" y="136" fontSize="22" className="mono t-mute">
              Susceptibility
            </text>
            <g fontSize="25" className="t-soft zh">
              <text x="20" y="200">
                地形、低窪
              </text>
              <text x="20" y="240">
                不透水面
              </text>
              <text x="20" y="280">
                排水設施／容量
              </text>
              <text x="20" y="320">
                淹水潛勢
              </text>
            </g>
            <g fontSize="24" className="t-soft en">
              <text x="20" y="200">
                Terrain, low-lying
              </text>
              <text x="20" y="240">
                Impervious surface
              </text>
              <text x="20" y="280">
                Drainage / capacity
              </text>
              <text x="20" y="320">
                Flood potential
              </text>
            </g>
          </svg>
        </Step>
        <Step>
          <svg viewBox="0 0 1728 640" style={{ position: 'absolute', inset: 0 }}>
            <rect x="292" y="0" width="266" height="470" rx="8" className="f-blue-soft s-blue w2" />
            <text x="312" y="50" fontSize="26" className="mono t-blue">
              02
            </text>
            <text x="312" y="100" fontSize="32" className="b zh">
              觸發
            </text>
            <text x="312" y="100" fontSize="28" className="b en">
              Trigger
            </text>
            <text x="312" y="136" fontSize="22" className="mono t-mute">
              Hazard
            </text>
            <g fontSize="25" className="t-soft zh">
              <text x="312" y="200">
                降雨強度
              </text>
              <text x="312" y="240">
                降雨歷時
              </text>
              <text x="312" y="280">
                河川水位
              </text>
              <text x="312" y="320">
                潮汐
              </text>
            </g>
            <g fontSize="24" className="t-soft en">
              <text x="312" y="200">
                Rain intensity
              </text>
              <text x="312" y="240">
                Rain duration
              </text>
              <text x="312" y="280">
                River level
              </text>
              <text x="312" y="320">
                Tides
              </text>
            </g>
          </svg>
        </Step>
        <Step>
          <svg viewBox="0 0 1728 640" style={{ position: 'absolute', inset: 0 }}>
            <rect x="584" y="0" width="266" height="470" rx="8" className="f-cyan-soft s-cyan w2" />
            <text x="604" y="50" fontSize="26" className="mono t-cyan">
              03
            </text>
            <text x="604" y="100" fontSize="32" className="b zh">
              系統狀態
            </text>
            <text x="604" y="100" fontSize="28" className="b en">
              System state
            </text>
            <text x="604" y="136" fontSize="22" className="mono t-mute">
              System response
            </text>
            <g fontSize="25" className="t-soft zh">
              <text x="604" y="200">
                積水範圍
              </text>
              <text x="604" y="240">
                深度
              </text>
              <text x="604" y="280">
                持續時間
              </text>
              <text x="604" y="320">
                IoT 感測器
              </text>
            </g>
            <g fontSize="24" className="t-soft en">
              <text x="604" y="200">
                Ponding extent
              </text>
              <text x="604" y="240">
                Depth
              </text>
              <text x="604" y="280">
                Duration
              </text>
              <text x="604" y="320">
                IoT sensors
              </text>
            </g>
          </svg>
        </Step>
        <Step>
          <svg viewBox="0 0 1728 640" style={{ position: 'absolute', inset: 0 }}>
            <rect x="876" y="0" width="266" height="470" rx="8" className="f-paper2 s-ink w2" />
            <text x="896" y="50" fontSize="26" className="mono t-soft">
              04
            </text>
            <text x="896" y="100" fontSize="32" className="b zh">
              暴露與脆弱
            </text>
            <text x="896" y="100" fontSize="28" className="b en">
              Exposure
            </text>
            <text x="896" y="136" fontSize="22" className="mono t-mute">
              Vulnerability
            </text>
            <g fontSize="25" className="t-soft zh">
              <text x="896" y="200">
                人口
              </text>
              <text x="896" y="240">
                醫院、學校
              </text>
              <text x="896" y="280">
                道路
              </text>
              <text x="896" y="320">
                承受能力不同
              </text>
            </g>
            <g fontSize="24" className="t-soft en">
              <text x="896" y="200">
                Population
              </text>
              <text x="896" y="240">
                Hospitals, schools
              </text>
              <text x="896" y="280">
                Roads
              </text>
              <text x="896" y="320">
                Unequal capacity
              </text>
            </g>
          </svg>
        </Step>
        <Step>
          <svg viewBox="0 0 1728 640" style={{ position: 'absolute', inset: 0 }}>
            <rect x="1168" y="0" width="266" height="470" rx="8" className="f-orange-soft s-orange w2" />
            <text x="1188" y="50" fontSize="26" className="mono t-orange">
              05
            </text>
            <text x="1188" y="100" fontSize="32" className="b zh">
              連鎖影響
            </text>
            <text x="1188" y="100" fontSize="28" className="b en">
              Impact
            </text>
            <text x="1188" y="136" fontSize="22" className="mono t-mute">
              Cascading effect
            </text>
            <g fontSize="25" className="t-soft zh">
              <text x="1188" y="200">
                道路受阻
              </text>
              <text x="1188" y="240">
                交通改道
              </text>
              <text x="1188" y="280">
                急救可達性下降
              </text>
            </g>
            <g fontSize="24" className="t-soft en">
              <text x="1188" y="200">
                Blocked roads
              </text>
              <text x="1188" y="240">
                Detours
              </text>
              <text x="1188" y="280">
                Lower EMS access
              </text>
            </g>
          </svg>
        </Step>
        <Step>
          <svg viewBox="0 0 1728 640" style={{ position: 'absolute', inset: 0 }}>
            <rect x="1460" y="0" width="266" height="470" rx="8" className="f-paper s-orange w4" />
            <text x="1480" y="50" fontSize="26" className="mono t-orange">
              06
            </text>
            <text x="1480" y="100" fontSize="32" className="b zh">
              介入與情境
            </text>
            <text x="1480" y="100" fontSize="28" className="b en">
              Intervention
            </text>
            <text x="1480" y="136" fontSize="22" className="mono t-mute">
              Scenario
            </text>
            <g fontSize="25" className="t-soft zh">
              <text x="1480" y="200">
                排水瓶頸改善
              </text>
              <text x="1480" y="240">
                滯洪
              </text>
              <text x="1480" y="280">
                路網應變
              </text>
              <text x="1480" y="320">
                資源優先順序
              </text>
            </g>
            <g fontSize="24" className="t-soft en">
              <text x="1480" y="200">
                Fix bottlenecks
              </text>
              <text x="1480" y="240">
                Flood detention
              </text>
              <text x="1480" y="280">
                Rerouting
              </text>
              <text x="1480" y="320">
                Resource priorities
              </text>
            </g>
          </svg>
        </Step>
        <Step>
          <svg viewBox="0 0 1728 640" style={{ position: 'absolute', inset: 0 }}>
            <path
              d="M1593 470 V560 Q1593 600 1553 600 H173 Q133 600 133 560 V470"
              className="f-none s-orange w4 dash flowline"
            />
            <path d="M121 486 L133 466 L145 486 Z" className="f-orange" />
            <text x="864" y="585" fontSize="28" textAnchor="middle" className="b t-orange zh">
              回饋：介入改變基礎條件
            </text>
            <text x="864" y="585" fontSize="28" textAnchor="middle" className="b t-orange en">
              Feedback: interventions change the baseline
            </text>
          </svg>
        </Step>
      </Steps>
    </div>
  </Frame>
);

// 六層 → System Map 示範
type SmapEv = 'obs' | 'src' | 'hyp';
const SMAP_STYLE: Record<SmapEv, { stroke: string; dash?: string; m: string }> = {
  obs: { stroke: 'var(--blue)', m: 'url(#smapB)' },
  src: { stroke: 'var(--blue)', dash: '22 10', m: 'url(#smapB)' },
  hyp: { stroke: 'var(--orange)', dash: '4 8', m: 'url(#smapO)' },
};
const SmapNode = ({ x, y, zh, en, focus }: { x: number; y: number; zh: string; en: string; focus?: boolean }) => (
  <g>
    <rect
      x={x - 115}
      y={y - 30}
      width="230"
      height="60"
      rx="12"
      className={focus ? 'f-blue-soft s-blue w3' : 'f-paper s-ink w3'}
    />
    <text x={x} y={y + 10} fontSize="30" textAnchor="middle" className="b zh">
      {zh}
    </text>
    <text x={x} y={y + 9} fontSize="25" textAnchor="middle" className="b en">
      {en}
    </text>
  </g>
);
const SmapEdge = ({
  d,
  ev,
  lx,
  ly,
  zh,
  en,
  anchor = 'middle',
}: {
  d: string;
  ev: SmapEv;
  lx: number;
  ly: number;
  zh: string;
  en: string;
  anchor?: 'start' | 'middle' | 'end';
}) => {
  const st = SMAP_STYLE[ev];
  const cls = ev === 'hyp' ? 'b t-orange' : 'b t-blue';
  return (
    <g>
      <path d={d} fill="none" stroke={st.stroke} strokeWidth="4" strokeDasharray={st.dash} markerEnd={st.m} />
      <text
        x={lx}
        y={ly}
        fontSize="24"
        textAnchor={anchor}
        className={`${cls} zh`}
        style={{ paintOrder: 'stroke', stroke: 'var(--paper)', strokeWidth: 8 }}
      >
        {zh}
      </text>
      <text
        x={lx}
        y={ly}
        fontSize="22"
        textAnchor={anchor}
        className={`${cls} en`}
        style={{ paintOrder: 'stroke', stroke: 'var(--paper)', strokeWidth: 8 }}
      >
        {en}
      </text>
    </g>
  );
};
const SMAP_COLS: [number, string, string, string][] = [
  [125, '01', '基礎條件', 'Baseline'],
  [415, '02', '觸發', 'Trigger'],
  [705, '03', '系統狀態', 'System state'],
  [995, '04', '暴露與脆弱', 'Exposure & vulnerability'],
  [1285, '05', '連鎖影響', 'Cascading impact'],
  [1595, '06', '介入與情境', 'Intervention & scenario'],
];

const S1Map: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={1} />
    <p className="kicker">
      <span className="zh">示範 · 把六層畫成 System Map</span>
      <span className="en">Worked example · six layers as a System Map</span>
    </p>
    <h2>
      <span className="zh">淹水的 System Map：每條線都有動詞與證據狀態</span>
      <span className="en">Every edge: a verb and an evidence status</span>
    </h2>
    <div className="fig grow smap">
      <span className="fig-tag">
        <span className="zh">示意 · 證據狀態為教學示範</span>
        <span className="en">Illustrative</span>
      </span>
      <svg viewBox="0 0 1728 700">
        <defs>
          <marker id="smapB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto">
            <path d="M0 0 L10 5 L0 10 Z" fill="var(--blue)" />
          </marker>
          <marker id="smapO" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto">
            <path d="M0 0 L10 5 L0 10 Z" fill="var(--orange)" />
          </marker>
        </defs>
        {SMAP_COLS.map(([x, k, zh, en]) => (
          <g key={k}>
            <text x={x} y="40" fontSize="24" textAnchor="middle" className="mono t-mute">
              {k}
            </text>
            <text x={x} y="78" fontSize="28" textAnchor="middle" className="b zh">
              {zh}
            </text>
            <text x={x} y="78" fontSize="26" textAnchor="middle" className="b en">
              {en}
            </text>
          </g>
        ))}
        <SmapNode x={125} y={260} zh="不透水面" en="Impervious" />
        <SmapNode x={125} y={370} zh="低窪地形" en="Lowland" />
        <SmapNode x={125} y={480} zh="排水容量" en="Drain capacity" />
        <SmapNode x={415} y={150} zh="降雨強度" en="Rain intensity" />
        <SmapNode x={415} y={590} zh="河川水位" en="River level" />
        <SmapNode x={705} y={260} zh="地表逕流" en="Surface runoff" />
        <SmapNode x={705} y={370} zh="積水深度・時間" en="Ponding depth" focus />
        <SmapNode x={995} y={370} zh="道路" en="Roads" />
        <SmapNode x={995} y={480} zh="醫院" en="Hospitals" />
        <SmapNode x={1285} y={370} zh="交通中斷・改道" en="Closures, detours" />
        <SmapNode x={1285} y={480} zh="急救可達性" en="EMS access" />
        <SmapNode x={1595} y={260} zh="滯洪" en="Detention" />
        <SmapNode x={1595} y={480} zh="路網應變" en="Rerouting" />
        <SmapNode x={1595} y={590} zh="排水瓶頸改善" en="Fix bottleneck" />
      </svg>
      <Steps>
        <Step>
          <svg viewBox="0 0 1728 700" style={{ position: 'absolute', inset: 0 }}>
            <SmapEdge d="M530 150 H665 V222" ev="src" lx={600} ly={138} zh="增加" en="raises" />
            <SmapEdge d="M240 260 H582" ev="src" lx={415} ly={248} zh="增加" en="raises" />
            <SmapEdge d="M705 290 V332" ev="src" lx={725} ly={320} zh="累積" en="accumulates" anchor="start" />
            <SmapEdge d="M240 370 H582" ev="src" lx={415} ly={358} zh="集中" en="pools" />
            <SmapEdge d="M240 480 H560 V385 H582" ev="hyp" lx={415} ly={468} zh="限制排除" en="limits drainage" />
            <SmapEdge d="M300 590 H175 V518" ev="hyp" lx={240} ly={578} zh="頂托" en="backs up" />
          </svg>
        </Step>
        <Step>
          <svg viewBox="0 0 1728 700" style={{ position: 'absolute', inset: 0 }}>
            <SmapEdge d="M820 370 H872" ev="obs" lx={850} ly={354} zh="淹沒" en="floods" />
            <SmapEdge d="M820 390 H846 V480 H872" ev="hyp" lx={838} ly={450} zh="波及" en="reaches" anchor="end" />
            <SmapEdge d="M1110 370 H1162" ev="src" lx={1136} ly={354} zh="阻斷" en="blocks" />
            <SmapEdge d="M1110 480 H1162" ev="src" lx={1136} ly={464} zh="決定" en="determines" />
            <SmapEdge d="M1285 400 V442" ev="hyp" lx={1305} ly={430} zh="降低" en="reduces" anchor="start" />
          </svg>
        </Step>
        <Step>
          <svg viewBox="0 0 1728 700" style={{ position: 'absolute', inset: 0 }}>
            <SmapEdge d="M1480 480 H1408" ev="hyp" lx={1444} ly={464} zh="恢復" en="restores" />
            <SmapEdge d="M1595 230 V112 H760 V222" ev="hyp" lx={1180} ly={102} zh="削減（情境）" en="cuts (scenario)" />
            <SmapEdge
              d="M1595 620 V668 H75 V518"
              ev="hyp"
              lx={835}
              ly={656}
              zh="回饋：提高排水容量"
              en="Feedback: raises drain capacity"
            />
          </svg>
        </Step>
      </Steps>
    </div>
    <div className="smap-legend">
      <span>
        <svg viewBox="0 0 120 20">
          <path d="M0 10 H120" stroke="var(--blue)" strokeWidth="5" />
        </svg>
        <span className="zh">已觀測</span>
        <span className="en">Observed</span>
      </span>
      <span>
        <svg viewBox="0 0 120 20">
          <path d="M0 10 H120" stroke="var(--blue)" strokeWidth="5" strokeDasharray="22 10" />
        </svg>
        <span className="zh">有來源支持</span>
        <span className="en">Source-backed</span>
      </span>
      <span>
        <svg viewBox="0 0 120 20">
          <path d="M0 10 H120" stroke="var(--orange)" strokeWidth="5" strokeDasharray="4 8" />
        </svg>
        <span className="zh t-or">待驗證假說 → 下一步要找的資料</span>
        <span className="en t-or">Hypothesis → find data</span>
      </span>
    </div>
  </Frame>
);

// System Map 的節點，台北有什麼資料
const S1Data: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={1} />
    <p className="kicker">
      <span className="zh">放進台北 · Mini Taiwan Pulse 圖層</span>
      <span className="en">Into Taipei · Mini Taiwan Pulse layers</span>
    </p>
    <h2>
      <span className="zh">System Map 的每個節點，台北有什麼資料？</span>
      <span className="en">Taipei data for each System Map node</span>
    </h2>
    <div className="dtab grow">
      <div className="dt-row is-ok">
        <b>
          <span className="zh">降雨強度</span>
          <span className="en">Rain intensity</span>
        </b>
        <span>
          <span className="zh">即時雨量、累積雨量柵格</span>
          <span className="en">Live rainfall, accumulated-rainfall raster</span>
        </span>
        <i>
          <span className="zh">有 · 即時</span>
          <span className="en">Yes · live</span>
        </i>
      </div>
      <div className="dt-row is-part">
        <b>
          <span className="zh">低窪地形</span>
          <span className="en">Lowland</span>
        </b>
        <span>
          <span className="zh">等高線 DTM 20m</span>
          <span className="en">DTM 20 m contours</span>
        </span>
        <i>
          <span className="zh">偏粗</span>
          <span className="en">Coarse</span>
        </i>
      </div>
      <div className="dt-row is-part">
        <b>
          <span className="zh">不透水面</span>
          <span className="en">Impervious</span>
        </b>
        <span>
          <span className="zh">北市土地使用分區（替代指標）</span>
          <span className="en">Taipei zoning (proxy)</span>
        </span>
        <i>
          <span className="zh">替代</span>
          <span className="en">Proxy</span>
        </i>
      </div>
      <div className="dt-row is-no">
        <b>
          <span className="zh">排水容量</span>
          <span className="en">Drain capacity</span>
        </b>
        <span>
          <span className="zh">下水道管線與容量</span>
          <span className="en">Sewer pipes & capacity</span>
        </span>
        <i>
          <span className="zh">未涵蓋</span>
          <span className="en">Not covered</span>
        </i>
      </div>
      <div className="dt-row is-ok">
        <b>
          <span className="zh">河川水位</span>
          <span className="en">River level</span>
        </b>
        <span>
          <span className="zh">河川水位、IoT 河川水位</span>
          <span className="en">River & IoT river levels</span>
        </span>
        <i>
          <span className="zh">有 · 即時</span>
          <span className="en">Yes · live</span>
        </i>
      </div>
      <div className="dt-row is-ok">
        <b>
          <span className="zh">積水深度・時間</span>
          <span className="en">Ponding depth/time</span>
        </b>
        <span>
          <span className="zh">北市下水道水位、都市淹水感測、北市歷年積水範圍、淹水潛勢</span>
          <span className="en">Taipei sewer levels, urban flood sensors, past ponding, flood potential</span>
        </span>
        <i>
          <span className="zh">有 · 最豐富</span>
          <span className="en">Yes · richest</span>
        </i>
      </div>
      <div className="dt-row is-ok">
        <b>
          <span className="zh">道路・醫院</span>
          <span className="en">Roads · hospitals</span>
        </b>
        <span>
          <span className="zh">OSM 道路、醫院點位</span>
          <span className="en">OSM roads, hospitals</span>
        </span>
        <i>
          <span className="zh">有</span>
          <span className="en">Yes</span>
        </i>
      </div>
      <div className="dt-row is-part">
        <b>
          <span className="zh">交通中斷・改道</span>
          <span className="en">Closures, detours</span>
        </b>
        <span>
          <span className="zh">道路攝影機（沒有封路事件紀錄）</span>
          <span className="en">Road CCTV (no closure log)</span>
        </span>
        <i>
          <span className="zh">部分</span>
          <span className="en">Partial</span>
        </i>
      </div>
      <div className="dt-row is-ok">
        <b>
          <span className="zh">急救可達性</span>
          <span className="en">EMS access</span>
        </b>
        <span>
          <span className="zh">消防分隊、救援等時圈、淹水 3 分步行圈</span>
          <span className="en">Fire stations, rescue isochrones, 3-min flood walk zones</span>
        </span>
        <i>
          <span className="zh">有</span>
          <span className="en">Yes</span>
        </i>
      </div>
      <div className="dt-row is-no">
        <b>
          <span className="zh">滯洪・路網應變</span>
          <span className="en">Detention · rerouting</span>
        </b>
        <span>
          <span className="zh">—</span>
          <span className="en">—</span>
        </span>
        <i>
          <span className="zh">未涵蓋</span>
          <span className="en">Not covered</span>
        </i>
      </div>
    </div>
    <Steps>
      <Step>
        <div className="takeaway">
          <span className="zh">橘線能否驗證看這張表：缺資料，就找替代指標或標為不確定。</span>
          <span className="en">
            This table shows which orange edges can be tested; where data is missing, use a proxy or mark it uncertain.
          </span>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// One big screenshot per page; the list on the left lights up the current item
type Pair = readonly [string, string];
type TourItem = { img: string; ratio: number; k: string | Pair; t: Pair; d?: Pair; tag?: Pair };

const ImgTour = ({
  now,
  kicker,
  title,
  items,
  on,
  tall,
  last,
}: {
  now: number;
  kicker: ReactNode;
  title: Pair;
  items: readonly TourItem[];
  on: number;
  tall?: boolean;
  last?: Pair;
}) => {
  const cur = items[on];
  const tag = cur.tag ?? (['Pulse 截圖', 'Pulse screenshot'] as const);
  return (
    <Frame cls="slide is-col">
      <Spine now={now} />
      <p className="kicker">{kicker}</p>
      <h2>
        <span className="zh">{title[0]}</span>
        <span className="en">{title[1]}</span>
      </h2>
      <div className={tall ? 'ptour is-tall grow' : 'ptour grow'}>
        <div className="pt-list">
          {items.map((p, i) => (
            <div key={i} className={i === on ? 'pt-item is-on' : 'pt-item'}>
              <span className="k">
                {typeof p.k === 'string' ? (
                  p.k
                ) : (
                  <>
                    <span className="zh">{p.k[0]}</span>
                    <span className="en">{p.k[1]}</span>
                  </>
                )}
              </span>
              <span className="t">
                <span className="zh">{p.t[0]}</span>
                <span className="en">{p.t[1]}</span>
              </span>
              {p.d && (
                <span className="d">
                  <span className="zh">{p.d[0]}</span>
                  <span className="en">{p.d[1]}</span>
                </span>
              )}
            </div>
          ))}
          {last && on === items.length - 1 && (
            <Steps>
              <Step>
                <div className="takeaway">
                  <span className="zh">{last[0]}</span>
                  <span className="en">{last[1]}</span>
                </div>
              </Step>
            </Steps>
          )}
        </div>
        <div className="pt-fig fig" style={{ backgroundImage: `url(${cur.img})`, aspectRatio: cur.ratio }}>
          <span className="fig-tag">
            <span className="zh">{tag[0]}</span>
            <span className="en">{tag[1]}</span>
          </span>
        </div>
      </div>
    </Frame>
  );
};

// From flood points to city-wide consequences
const POINTS: readonly TourItem[] = [
  {
    img: imgTpWaterlogging,
    ratio: 1200 / 678,
    k: '01 State',
    t: ['歷年積水範圍＋下水道水位', 'Past ponding + sewer levels'],
    d: ['哪裡反覆淹？現在水位多高？', 'Where does it recur? How high now?'],
  },
  {
    img: imgTpFloodHospital,
    ratio: 1200 / 678,
    k: '02 Exposure',
    t: ['淹水潛勢＋醫院', 'Flood potential + hospitals'],
    d: ['淹到了什麼？', 'What gets flooded?'],
  },
  {
    img: imgTpFireIsochrone,
    ratio: 1200 / 678,
    k: '03 Access',
    t: ['消防救援等時圈', 'Fire rescue isochrones'],
    d: ['淹水時，救援還來得及嗎？', 'Can rescue still reach in a flood?'],
  },
];

const PointsTour = ({ on }: { on: number }) => (
  <ImgTour
    now={1}
    kicker={
      <>
        <span className="zh">疊起來看 · 台北</span>
        <span className="en">Layered view · Taipei</span>
      </>
    }
    title={['從淹水點，看到整座城市的後果', 'From flood points to city-wide consequences']}
    items={POINTS}
    on={on}
    last={['如果只能投資一個改善點，放在哪裡？', 'Fund only one fix: where?']}
  />
);

const S1PointsA: Page = () => <PointsTour on={0} />;
const S1PointsB: Page = () => <PointsTour on={1} />;
const S1PointsC: Page = () => <PointsTour on={2} />;

// Spatial proximity ≠ functional proximity
const S1Near: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={1} />
    <p className="kicker">Spatial proximity ≠ Functional proximity</p>
    <h2>
      <span className="zh">空間上的近，不等於系統上的近</span>
      <span className="en">Near in space is not near in a system</span>
    </h2>
    <div className="grid-3 grow">
      <Steps>
        <div className="icard">
          <svg viewBox="0 0 480 260">
            <path d="M170 230 L240 70 L310 230 Z" className="f-paper2 s-mute w3" />
            <rect x="60" y="150" width="60" height="70" className="f-ink" />
            <path d="M68 150 V110 H84 V150" className="f-ink" />
            <rect x="370" y="150" width="70" height="70" rx="6" className="f-blue" />
            <path d="M90 90 C60 60 40 50 10 50" className="f-none s-cyan w4 flowline" />
            <path d="M20 40 L6 50 L20 62" className="f-none s-cyan w4" />
          </svg>
          <span className="k">
            <span className="zh">近，但被擋住</span>
            <span className="en">Near, but blocked</span>
          </span>
          <span className="t">
            <span className="zh">工廠與學校</span>
            <span className="en">Factory & school</span>
          </span>
          <span className="d">
            <span className="zh">中間隔著山，風往另一邊吹</span>
            <span className="en">A hill in between; wind blows the other way</span>
          </span>
        </div>
        <Step>
          <div className="icard">
            <svg viewBox="0 0 480 260">
              <path
                d="M20 40 C120 40 140 140 240 150 S380 230 460 220"
                className="f-none s-blue w10"
                strokeLinecap="round"
                opacity=".35"
              />
              <path d="M20 40 C120 40 140 140 240 150 S380 230 460 220" className="f-none s-blue w4 flowline" />
              <circle cx="40" cy="42" r="16" className="f-orange" />
              <circle cx="440" cy="219" r="16" className="f-orange" />
              <path d="M40 80 L440 180" className="s-mute w2 dash" />
            </svg>
            <span className="k">
              <span className="zh">遠，但相連</span>
              <span className="en">Far, but connected</span>
            </span>
            <span className="t">
              <span className="zh">河流兩點</span>
              <span className="en">Two river points</span>
            </span>
            <span className="d">
              <span className="zh">在同一條上游到下游的路徑上</span>
              <span className="en">On the same upstream–downstream path</span>
            </span>
          </div>
        </Step>
        <Step>
          <div className="icard is-focus">
            <svg viewBox="0 0 480 260">
              <path d="M240 0 V260" className="s-blue w10" opacity=".45" />
              <circle cx="170" cy="130" r="18" className="f-ink" />
              <circle cx="310" cy="130" r="18" className="f-ink" />
              <path d="M188 130 H292" className="s-mute w2 dash" />
              <path d="M170 112 V30 H310 V112" className="f-none s-orange w4" />
              <rect x="226" y="20" width="28" height="20" className="f-mute" />
            </svg>
            <span className="k">
              <span className="zh">直線近，路網遠</span>
              <span className="en">Near on a map, far by road</span>
            </span>
            <span className="t">
              <span className="zh">河兩岸的兩站</span>
              <span className="en">Stations on two banks</span>
            </span>
            <span className="d">
              <span className="zh">要繞到橋，實際行車時間很長</span>
              <span className="en">Bridge detour; long drive</span>
            </span>
          </div>
        </Step>
      </Steps>
    </div>
    <Steps>
      <Step>
        <div className="takeaway">
          <span className="zh">Tobler：越近的東西越相關。但先確認作用機制，再選距離怎麼量。</span>
          <span className="en">
            Tobler: near things are more related. But confirm the mechanism first, then choose how to measure distance.
          </span>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// What does a relationship mean?
const RelCard = ({
  k,
  zh,
  en,
  exZh,
  exEn,
  children,
}: {
  k: string;
  zh: string;
  en: string;
  exZh: string;
  exEn: string;
  children: ReactNode;
}) => (
  <div className="icard rel">
    <svg viewBox="0 0 300 80">{children}</svg>
    <div className="rt">
      <span className="k">{k}</span>
      <span className="t">
        <span className="zh">{zh}</span>
        <span className="en">{en}</span>
      </span>
      <span className="d">
        <span className="zh">{exZh}</span>
        <span className="en">{exEn}</span>
      </span>
    </div>
  </div>
);

// 一組關係：左邊組名與這組在問什麼，右邊是卡片
const RelGroup = ({
  zh,
  en,
  qZh,
  qEn,
  hyp,
  children,
}: {
  zh: string;
  en: string;
  qZh: string;
  qEn: string;
  hyp?: boolean;
  children: ReactNode;
}) => (
  <div className={hyp ? 'rg is-hyp' : 'rg'}>
    <div className="rg-h">
      <b>
        <span className="zh">{zh}</span>
        <span className="en">{en}</span>
      </b>
      <span>
        <span className="zh">{qZh}</span>
        <span className="en">{qEn}</span>
      </span>
    </div>
    <div className="rg-c">{children}</div>
  </div>
);

const S1Rel: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={1} />
    <p className="kicker">
      <span className="zh">八種關係，分成四組</span>
      <span className="en">Eight relationships in four groups</span>
    </p>
    <h2>
      <span className="zh">這條線，到底代表什麼關係？</span>
      <span className="en">What does this line actually mean?</span>
    </h2>
    <div className="relg grow">
      <Steps>
        <RelGroup zh="位置" en="Position" qZh="在哪裡？有沒有重疊？" qEn="Where? Do they overlap?">
          <RelCard
            k="Metric proximity"
            zh="有多近？"
            en="How close?"
            exZh="學校到工廠的直線距離"
            exEn="Straight-line school–factory distance"
          >
            <path d="M40 40 H260" className="s-ink w3" />
            <path d="M40 28 V52 M95 34 V46 M150 28 V52 M205 34 V46 M260 28 V52" className="s-ink w3" />
          </RelCard>
          <RelCard
            k="Topology"
            zh="接壤、交疊、包含？"
            en="Touch, overlap, contain?"
            exZh="淹水區覆蓋學校"
            exEn="Flood zone covers a school"
          >
            <circle cx="125" cy="40" r="32" className="f-blue-soft s-blue w3" />
            <circle cx="175" cy="40" r="32" className="f-orange-soft s-orange w3" />
          </RelCard>
        </RelGroup>
        <Step>
          <RelGroup zh="網路" en="Network" qZh="東西怎麼移動？" qEn="How do things move?">
            <RelCard
              k="Network connectivity"
              zh="有路連通嗎？"
              en="Is there a path?"
              exZh="橋連接兩岸路網"
              exEn="A bridge links roads on both banks"
            >
              <path d="M40 40 H120 L180 20 H260 M180 20 L180 60 H260" className="f-none s-ink w4" />
              <g className="f-ink">
                <circle cx="40" cy="40" r="8" />
                <circle cx="120" cy="40" r="8" />
                <circle cx="260" cy="20" r="8" />
                <circle cx="260" cy="60" r="8" />
              </g>
            </RelCard>
            <RelCard
              k="Flow direction"
              zh="沿什麼方向流？"
              en="Which way does it flow?"
              exZh="上游到下游"
              exEn="Upstream to downstream"
            >
              <path d="M30 40 H250" className="s-blue w6 flowline" />
              <path d="M240 26 L266 40 L240 54 Z" className="f-blue" />
            </RelCard>
            <RelCard
              k="Accessibility"
              zh="多快可以到？"
              en="How fast to get there?"
              exZh="救護車到醫院的行車時間"
              exEn="Ambulance time to hospital"
            >
              <path d="M40 60 C100 10 180 70 230 30" className="f-none s-cyan w4" />
              <circle cx="255" cy="30" r="18" className="f-none s-cyan w3" />
              <path d="M255 30 V18 M255 30 L264 36" className="s-cyan w3" />
            </RelCard>
          </RelGroup>
        </Step>
        <Step>
          <RelGroup zh="功能" en="Function" qZh="一個壞了，誰受影響？" qEn="If one fails, who's hit?">
            <RelCard
              k="Functional dependency"
              zh="誰依賴誰？"
              en="Who depends on whom?"
              exZh="醫院依賴供電"
              exEn="Hospital depends on power"
            >
              <path d="M40 40 H240" className="s-orange w6" />
              <path d="M230 24 L262 40 L230 56 Z" className="f-orange" />
              <rect x="20" y="24" width="32" height="32" rx="4" className="f-ink" />
            </RelCard>
            <RelCard
              k="Substitution"
              zh="能替代？會搶資源？"
              en="Substitute? Compete?"
              exZh="替代橋承接改道車流"
              exEn="Another bridge takes detours"
            >
              <path d="M30 25 H270" className="s-ink w4" />
              <path d="M30 58 H270" className="s-ink w4 dash" />
            </RelCard>
          </RelGroup>
        </Step>
        <Step>
          <RelGroup zh="推論" en="Inference" qZh="結論能說到多強？" qEn="How strong a claim?" hyp>
            <RelCard
              k="Association / causal?"
              zh="一起出現？可能影響？"
              en="Co-occur? Possibly influence?"
              exZh="淹水與降雨強度"
              exEn="Flooding and rain intensity"
            >
              <path d="M40 40 H260" className="s-orange w4" strokeDasharray="4 8" />
              <text x="150" y="30" fontSize="30" textAnchor="middle" className="t-orange">
                ?
              </text>
            </RelCard>
          </RelGroup>
        </Step>
      </Steps>
    </div>
  </Frame>
);

// A system changes over time（以積水為例，對應 p24 System Map 的節點）
const S1Time: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={1} />
    <p className="kicker">Stock · Flow · Trigger · Delay · Threshold · Feedback</p>
    <h2>
      <span className="zh">系統會隨時間改變：積水怎麼累積、何時失控？</span>
      <span className="en">Systems change: how ponding builds, when it gets out of hand</span>
    </h2>
    <div className="fig grow fit">
      <svg viewBox="0 0 1728 560">
        <defs>
          <marker id="stB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto">
            <path d="M0 0 L10 5 L0 10 Z" fill="var(--blue)" />
          </marker>
        </defs>
        <rect x="20" y="150" width="240" height="110" rx="10" className="f-orange" />
        <text x="140" y="200" fontSize="32" textAnchor="middle" className="b t-white zh">
          豪雨
        </text>
        <text x="140" y="200" fontSize="32" textAnchor="middle" className="b t-white en">
          Heavy rain
        </text>
        <text x="140" y="240" fontSize="22" textAnchor="middle" className="mono t-white">
          TRIGGER
        </text>
        <path d="M260 205 H512" className="s-blue w6 flowline" markerEnd="url(#stB)" />
        <text x="386" y="180" fontSize="30" textAnchor="middle" className="b t-blue zh">
          逕流流入
        </text>
        <text x="386" y="180" fontSize="30" textAnchor="middle" className="b t-blue en">
          Runoff in
        </text>
        <text x="386" y="250" fontSize="22" textAnchor="middle" className="mono t-blue">
          FLOW
        </text>
        <rect x="520" y="100" width="380" height="230" rx="12" className="f-blue-soft s-blue w4" />
        <rect x="522" y="230" width="376" height="98" className="f-blue" opacity=".35" />
        <text x="710" y="165" fontSize="36" textAnchor="middle" className="b zh">
          積水
        </text>
        <text x="710" y="165" fontSize="36" textAnchor="middle" className="b en">
          Ponding
        </text>
        <text x="710" y="300" fontSize="24" textAnchor="middle" className="mono t-blue">
          STOCK
        </text>
        <path d="M900 280 H1152" className="s-blue w6 flowline" markerEnd="url(#stB)" />
        <text x="1026" y="255" fontSize="30" textAnchor="middle" className="b t-blue zh">
          排水流出
        </text>
        <text x="1026" y="255" fontSize="30" textAnchor="middle" className="b t-blue en">
          Drainage out
        </text>
        <text x="1026" y="320" fontSize="22" textAnchor="middle" className="mono t-blue">
          FLOW
        </text>
        <rect x="1160" y="230" width="260" height="100" rx="10" className="f-paper s-ink w3" />
        <text x="1290" y="290" fontSize="28" textAnchor="middle" className="b zh">
          下水道・河川
        </text>
        <text x="1290" y="290" fontSize="28" textAnchor="middle" className="b en">
          Sewers · river
        </text>
      </svg>
      <Steps>
        <Step>
          <svg viewBox="0 0 1728 560" style={{ position: 'absolute', inset: 0 }}>
            <g className="s-ink w4">
              <path d="M378 190 V220 M394 190 V220" />
            </g>
            <text x="386" y="290" fontSize="22" textAnchor="middle" className="mono t-soft">
              DELAY
            </text>
            <path d="M505 190 H915" className="s-orange w4 dash" />
            <text x="530" y="214" fontSize="22" textAnchor="start" className="mono t-orange">
              THRESHOLD
            </text>
            <path d="M915 186 L1452 128" className="s-orange w4" />
            <rect x="1460" y="80" width="250" height="100" rx="10" className="f-paper s-orange w4" />
            <text x="1585" y="140" fontSize="30" textAnchor="middle" className="b t-orange zh">
              道路封閉
            </text>
            <text x="1585" y="140" fontSize="30" textAnchor="middle" className="b t-orange en">
              Road closed
            </text>
            <text x="1585" y="210" fontSize="22" textAnchor="middle" className="mono t-orange">
              STATE
            </text>
          </svg>
        </Step>
        <Step>
          <svg viewBox="0 0 1728 560" style={{ position: 'absolute', inset: 0 }}>
            <path d="M710 330 V450 H974" className="f-none s-cyan w4" markerEnd="url(#stB)" />
            <rect x="980" y="410" width="260" height="84" rx="10" className="f-paper s-cyan w4" />
            <text x="1110" y="463" fontSize="28" textAnchor="middle" className="b zh">
              抽水站加開
            </text>
            <text x="1110" y="463" fontSize="28" textAnchor="middle" className="b en">
              More pumps on
            </text>
            <path d="M1110 410 V300" className="f-none s-cyan w4" markerEnd="url(#stB)" />
            <text x="1200" y="530" fontSize="24" textAnchor="middle" className="b t-cyan zh">
              FEEDBACK：水位越高，抽得越多，積水回落
            </text>
            <text x="1200" y="530" fontSize="24" textAnchor="middle" className="b t-cyan en">
              FEEDBACK: higher water, more pumping, ponding recedes
            </text>
          </svg>
        </Step>
      </Steps>
    </div>
    <Steps>
      <Step>
        <div className="takeaway">
          <span className="zh">下一刻積水 ＝ 現在積水 ＋ 逕流流入 − 排水流出；超過門檻，反應就不再是線性的。</span>
          <span className="en">
            Ponding next = ponding now + runoff in − drainage out. Past a threshold, responses stop being linear.
          </span>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// Where do we stop drawing the system?
const S1Bound: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={1} />
    <p className="kicker">System boundary</p>
    <h2>
      <span className="zh">系統要畫到哪裡為止？</span>
      <span className="en">Where do we stop drawing the system?</span>
    </h2>
    <div
      className="grow"
      style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'center' }}
    >
      <div className="fig">
        <svg viewBox="0 0 860 600">
          <circle cx="400" cy="300" r="280" className="f-paper2 s-mute w2 dash" />
          <circle cx="400" cy="300" r="185" className="f-blue-soft s-blue w3" />
          <circle cx="400" cy="300" r="80" className="f-paper s-blue w4" />
          <text x="400" y="292" fontSize="30" textAnchor="middle" className="b t-blue zh">
            研究目的
          </text>
          <text x="400" y="292" fontSize="28" textAnchor="middle" className="b t-blue en">
            Purpose
          </text>
          <text x="400" y="330" fontSize="22" textAnchor="middle" className="t-soft zh">
            核心要素
          </text>
          <text x="400" y="330" fontSize="22" textAnchor="middle" className="t-soft en">
            core elements
          </text>
          <text x="400" y="160" fontSize="26" textAnchor="middle" className="t-soft zh">
            必要要素
          </text>
          <text x="400" y="160" fontSize="26" textAnchor="middle" className="t-soft en">
            essential elements
          </text>
          <text x="400" y="560" fontSize="24" textAnchor="middle" className="t-mute zh">
            暫不納入
          </text>
          <text x="400" y="560" fontSize="24" textAnchor="middle" className="t-mute en">
            left out for now
          </text>
          <g opacity=".45" className="f-mute">
            <circle cx="160" cy="150" r="14" />
            <circle cx="660" cy="470" r="14" />
            <circle cx="150" cy="430" r="14" />
          </g>
          <circle cx="760" cy="90" r="30" className="f-orange-soft s-orange w4 dash" />
          <text x="760" y="100" fontSize="30" textAnchor="middle" className="b t-orange">
            ?
          </text>
          <text x="760" y="155" fontSize="24" textAnchor="middle" className="b t-orange">
            Critical
          </text>
          <text x="760" y="183" fontSize="24" textAnchor="middle" className="b t-orange">
            Uncertainty
          </text>
        </svg>
      </div>
      <div className="qlist is-steps">
        <Steps>
          <div>
            <b>1</b>
            <span>
              <span className="zh">目的：探索，還是工程決策？</span>
              <span className="en">Purpose: explore or engineer?</span>
            </span>
          </div>
          <Step>
            <div>
              <b>2</b>
              <span>
                <span className="zh">影響：會改變結論多少？</span>
                <span className="en">Impact: would it change the answer?</span>
              </span>
            </div>
          </Step>
          <Step>
            <div>
              <b>3</b>
              <span>
                <span className="zh">資料：量得到嗎？品質如何？</span>
                <span className="en">Data: measurable? How good?</span>
              </span>
            </div>
          </Step>
          <Step>
            <div>
              <b>4</b>
              <span>
                <span className="zh">成本：多一分精度要花多少？</span>
                <span className="en">Cost: what does precision cost?</span>
              </span>
            </div>
          </Step>
          <Step>
            <div>
              <b>5</b>
              <span>
                <span className="zh">後果：判錯有多嚴重？</span>
                <span className="en">Consequence: how bad is a wrong call?</span>
              </span>
            </div>
          </Step>
        </Steps>
      </div>
    </div>
    <Steps>
      <Step>
        <div className="takeaway">
          <span className="zh">夠用就好，不追求最複雜；但影響大又沒資料的因素，不能默默刪掉。</span>
          <span className="en">
            Good enough beats most complex — but never silently drop a high-impact factor that lacks data.
          </span>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// A system map is a question generator
const S1Questions: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={1} />
    <p className="kicker">
      <span className="zh">銜接 Part 2</span>
      <span className="en">Into Part 2</span>
    </p>
    <h2>
      <span className="zh">System Map 是一台問題產生器</span>
      <span className="en">A System Map is a question generator</span>
    </h2>
    <div className="fig grow">
      <svg viewBox="0 0 1728 560">
        <g className="f-none s-blue w4">
          <path d="M864 280 L520 130 M864 280 L520 430 M864 280 L1208 280" />
        </g>
        <circle cx="864" cy="280" r="90" className="f-orange" />
        <text x="864" y="292" fontSize="36" textAnchor="middle" className="b t-white zh">
          淹水
        </text>
        <text x="864" y="292" fontSize="34" textAnchor="middle" className="b t-white en">
          Flood
        </text>
        <g fontSize="30" textAnchor="middle" className="b">
          <g className="f-paper s-ink w3">
            <rect x="380" y="92" width="280" height="76" rx="38" />
            <rect x="380" y="392" width="280" height="76" rx="38" />
            <rect x="1208" y="242" width="280" height="76" rx="38" />
          </g>
          <text x="520" y="141" className="zh">
            排水
          </text>
          <text x="520" y="141" className="en">
            Drainage
          </text>
          <text x="520" y="441" className="zh">
            積水深度
          </text>
          <text x="520" y="441" className="en">
            Ponding depth
          </text>
          <text x="1348" y="291" className="zh">
            醫院可達性
          </text>
          <text x="1348" y="291" className="en">
            Hospital access
          </text>
        </g>
      </svg>
      <Steps>
        <Step>
          <svg viewBox="0 0 1728 560" style={{ position: 'absolute', inset: 0 }}>
            <path d="M380 130 H300" className="s-orange w3 dash" />
            <rect x="0" y="70" width="300" height="120" rx="8" className="f-orange-soft s-orange w3 dash" />
            <text x="150" y="120" fontSize="28" textAnchor="middle" className="b zh">
              排水容量多少？
            </text>
            <text x="150" y="120" fontSize="26" textAnchor="middle" className="b en">
              Drain capacity?
            </text>
            <text x="150" y="162" fontSize="22" textAnchor="middle" className="mono t-orange">
              NEED EVIDENCE
            </text>
          </svg>
        </Step>
        <Step>
          <svg viewBox="0 0 1728 560" style={{ position: 'absolute', inset: 0 }}>
            <path d="M380 430 H300" className="s-orange w3 dash" />
            <rect x="0" y="370" width="300" height="120" rx="8" className="f-orange-soft s-orange w3 dash" />
            <text x="150" y="420" fontSize="28" textAnchor="middle" className="b zh">
              各時段淹多深？
            </text>
            <text x="150" y="420" fontSize="26" textAnchor="middle" className="b en">
              Depth by time?
            </text>
            <text x="150" y="462" fontSize="22" textAnchor="middle" className="mono t-orange">
              NEED EVIDENCE
            </text>
          </svg>
        </Step>
        <Step>
          <svg viewBox="0 0 1728 560" style={{ position: 'absolute', inset: 0 }}>
            <path d="M1348 318 V380" className="s-orange w3 dash" />
            <rect x="1198" y="380" width="300" height="120" rx="8" className="f-orange-soft s-orange w3 dash" />
            <text x="1348" y="430" fontSize="28" textAnchor="middle" className="b zh">
              到醫院變慢多少？
            </text>
            <text x="1348" y="430" fontSize="26" textAnchor="middle" className="b en">
              Delay to hospital?
            </text>
            <text x="1348" y="472" fontSize="22" textAnchor="middle" className="mono t-orange">
              NEED EVIDENCE
            </text>
          </svg>
        </Step>
      </Steps>
    </div>
    <Steps>
      <Step>
        <div className="takeaway">
          <span className="zh">不要問「還能加什麼？」，要問「這個系統怎麼運作？」</span>
          <span className="en">Don't ask "What else can I add?" Ask "How does this system work?"</span>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// 水資源系統
const P23: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={1} />{' '}
    <p className="kicker">
      Case · <span className="zh">水資源 · 今天收到一個題目</span>
      <span className="en">Water · a question just came in</span>
    </p>
    <h2>
      <span className="zh">「上游這間工廠，會不會污染我們的水？」</span>
      <span className="en">“Will this upstream factory pollute our water?”</span>
    </h2>
    <p className="premise">
      <span className="zh">先別急著找工廠點位和水質資料，先畫系統：水從哪裡來、經過哪裡、送到誰手上？</span>
      <span className="en">
        Before hunting for factory locations and water-quality data, sketch the system: where does water come from, what
        does it pass through, and who receives it?
      </span>
    </p>
    <div className="fig grow fit">
      {' '}
      <svg viewBox="0 0 1728 640">
        {' '}
        <path d="M0 580 H1728" className="s-line w3"></path>{' '}
        <path d="M0 580 L260 150 L520 580 Z" className="f-paper2 s-ink w3"></path>{' '}
        <path d="M300 580 L480 310 L700 580 Z" className="f-paper2 s-ink w3"></path>{' '}
        <g className="s-cyan w3" strokeLinecap="round">
          <path d="M170 40 l-16 34 M230 30 l-16 34 M290 44 l-16 34 M350 34 l-16 34 M200 92 l-12 26 M320 92 l-12 26"></path>
        </g>{' '}
        <text x="400" y="70" fontSize="32" className="b zh">
          降雨
        </text>
        <text x="400" y="70" fontSize="32" className="b en">
          Rain
        </text>{' '}
      </svg>
      <Steps>
        <Step>
          <svg viewBox="0 0 1728 640" style={{ position: 'absolute', inset: 0 }}>
            <g>
              {' '}
              <path
                d="M300 330 C380 420 520 480 700 510 C820 530 880 530 940 532"
                className="f-none s-cyan w10 flowline"
              ></path>{' '}
              <ellipse cx="1040" cy="540" rx="110" ry="34" className="f-cyan-soft s-cyan w4"></ellipse>{' '}
              <path d="M1150 500 V580" className="s-ink w10"></path>{' '}
              <circle cx="1132" cy="528" r="12" className="f-blue"></circle>{' '}
              <text x="560" y="450" fontSize="32" className="b zh">
                河川
              </text>
              <text x="560" y="450" fontSize="32" className="b en">
                River
              </text>{' '}
              <text x="1040" y="625" fontSize="32" textAnchor="middle" className="b zh">
                水庫・取水口
              </text>
              <text x="1040" y="625" fontSize="32" textAnchor="middle" className="b en">
                Reservoir · intake
              </text>{' '}
            </g>
          </svg>
        </Step>
        <Step>
          <svg viewBox="0 0 1728 640" style={{ position: 'absolute', inset: 0 }}>
            <g>
              {' '}
              <path d="M1160 540 H1300 M1450 540 H1520" className="s-blue w6 flowline"></path>{' '}
              <rect x="1300" y="470" width="150" height="110" rx="6" className="f-paper s-ink w4"></rect>{' '}
              <text x="1375" y="450" fontSize="30" textAnchor="middle" className="b zh">
                淨水場
              </text>
              <text x="1375" y="450" fontSize="30" textAnchor="middle" className="b en">
                Treatment plant
              </text>{' '}
              <g className="f-ink">
                <rect x="1530" y="470" width="40" height="110"></rect>
                <rect x="1580" y="420" width="50" height="160"></rect>
                <rect x="1640" y="490" width="40" height="90"></rect>
                <rect x="1690" y="450" width="34" height="130"></rect>
              </g>{' '}
              <text x="1626" y="400" fontSize="30" textAnchor="middle" className="b zh">
                居民
              </text>
              <text x="1626" y="400" fontSize="30" textAnchor="middle" className="b en">
                Residents
              </text>{' '}
            </g>
          </svg>
        </Step>
        <Step>
          <svg viewBox="0 0 1728 640" style={{ position: 'absolute', inset: 0 }}>
            <g>
              {' '}
              <path d="M520 330 h70 v-46 l-23 16 v-16 l-23 16 v-16 l-24 16 z" className="f-orange"></path>{' '}
              <path d="M560 340 C570 380 590 420 600 470" className="f-none s-orange w4 dash"></path>{' '}
              <text x="610" y="290" fontSize="30" className="b t-orange zh">
                工廠
              </text>
              <text x="610" y="290" fontSize="30" className="b t-orange en">
                Factory
              </text>{' '}
              <g className="f-orange-soft s-orange w2">
                <rect x="740" y="400" width="60" height="36"></rect>
                <rect x="806" y="400" width="60" height="36"></rect>
                <rect x="740" y="442" width="60" height="36"></rect>
                <rect x="806" y="442" width="60" height="36"></rect>
              </g>{' '}
              <path d="M800 482 V520" className="s-orange w4 dash"></path>{' '}
              <text x="880" y="430" fontSize="30" className="b t-orange zh">
                農田・畜牧
              </text>
              <text x="880" y="430" fontSize="30" className="b t-orange en">
                Farms · livestock
              </text>{' '}
            </g>
          </svg>
        </Step>
        <Step>
          <svg viewBox="0 0 1728 640" style={{ position: 'absolute', inset: 0 }}>
            <g>
              {' '}
              <path d="M880 470 l-16 30 h32 z M1240 500 l-16 30 h32 z" className="f-cyan"></path>{' '}
              <text x="1240" y="490" fontSize="28" textAnchor="middle" className="b t-cyan zh">
                監測站
              </text>
              <text x="1240" y="490" fontSize="28" textAnchor="middle" className="b t-cyan en">
                Monitor
              </text>{' '}
            </g>
          </svg>
        </Step>
      </Steps>{' '}
    </div>
    <Steps>
      <Step>
        <div className="takeaway">
          <span className="zh">系統畫出來了，但還沒回答任何問題。下一步：找一個值得研究的切入點。</span>
          <span className="en">
            The system is drawn, but nothing is answered yet. Next: pick an entry point worth studying.
          </span>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// 02 Q→E→Data
const P26: Page = () => (
  <Frame cls="slide l-section">
    <Spine now={2} /> <div className="num">02</div>{' '}
    <div>
      {' '}
      <div className="question">
        <span className="zh">
          有了 System Map，
          <br />
          然後呢？
        </span>
        <span className="en">
          We have a System Map.
          <br />
          Now what?
        </span>
      </div>{' '}
      <div className="time">50–75 min · Question → Evidence → Metric → Dataset</div>{' '}
    </div>{' '}
  </Frame>
);

// Questions are discovered, not born perfect
const S2Grow: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={2} />
    <p className="kicker">Questions are discovered, not born perfect</p>
    <h2>
      <span className="zh">好問題，常常是在探索中長出來的</span>
      <span className="en">A good question often emerges through exploration</span>
    </h2>
    <div className="qstair grow">
      <Steps>
        <div>
          <b>1</b>
          <span className="zh">哪裡有水源保護區、取水口？</span>
          <span className="en">Where are the source protection zones and water intakes?</span>
          <small>WHERE</small>
        </div>
        <Step>
          <div style={{ marginLeft: 90 }}>
            <b>2</b>
            <span className="zh">哪些取水口的上游，有可能的污染來源？</span>
            <span className="en">Which intakes have possible pollution sources upstream?</span>
            <small>UPSTREAM</small>
          </div>
        </Step>
        <Step>
          <div style={{ marginLeft: 180 }}>
            <b>3</b>
            <span className="zh">哪些取水口的潛在風險，值得優先調查？</span>
            <span className="en">Which intakes&apos; risks merit investigation first?</span>
            <small>PRIORITY</small>
          </div>
        </Step>
        <Step>
          <div style={{ marginLeft: 270 }}>
            <b className="is-hot">4</b>
            <span className="zh">哪些證據能支持，或否定這個判斷？</span>
            <span className="en">What evidence could support or refute this judgment?</span>
            <small>EVIDENCE</small>
          </div>
        </Step>
      </Steps>
    </div>
    <Steps>
      <Step>
        <div className="takeaway">
          <span className="zh">簡單的問題，也是有效的起點。</span>
          <span className="en">A simple question is a valid starting point.</span>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// Two ways into the same exploration loop
const S2Loop: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={2} />
    <p className="kicker">Two ways into the same exploration loop</p>
    <h2>
      <span className="zh">先有問題、先有資料，不是對立的</span>
      <span className="en">Question-first and data-first are not opposites</span>
    </h2>
    <div className="fig grow">
      <svg viewBox="0 0 1728 600">
        <defs>
          <marker id="s2m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" className="f-mute" />
          </marker>
          <marker id="s2o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" className="f-orange" />
          </marker>
          <marker id="s2b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" className="f-blue" />
          </marker>
        </defs>
        <g className="f-none s-mute w4" markerEnd="url(#s2m)">
          <path d="M754 110 H974" />
          <path d="M1222 160 L1286 246" />
          <path d="M1286 354 L1222 440" />
          <path d="M974 490 H754" />
          <path d="M506 440 L442 354" />
          <path d="M442 246 L506 160" />
        </g>
        <g className="f-paper s-ink w3">
          <rect x="464" y="65" width="280" height="90" rx="45" />
          <rect x="984" y="65" width="280" height="90" rx="45" />
          <rect x="1190" y="255" width="280" height="90" rx="45" />
          <rect x="984" y="445" width="280" height="90" rx="45" />
          <rect x="464" y="445" width="280" height="90" rx="45" />
        </g>
        <rect x="258" y="255" width="280" height="90" rx="45" className="f-orange-soft s-orange w4" />
        <g fontSize="32" textAnchor="middle" className="b">
          <text x="604" y="121">
            Question
          </text>
          <text x="1124" y="121">
            Evidence
          </text>
          <text x="1330" y="311">
            Metric
          </text>
          <text x="1124" y="501">
            Dataset
          </text>
          <text x="604" y="501">
            Visualization
          </text>
          <text x="398" y="311" className="t-orange">
            New Question
          </text>
        </g>
        <text x="864" y="330" fontSize="110" textAnchor="middle" className="t-mute">
          ↺
        </text>
      </svg>
      <Steps>
        <Step>
          <svg viewBox="0 0 1728 600" style={{ position: 'absolute', inset: 0 }}>
            <path d="M40 110 H452" className="f-none s-orange w6" markerEnd="url(#s2o)" />
            <text x="40" y="78" fontSize="34" className="b t-orange">
              Question-first
            </text>
            <text x="40" y="164" fontSize="28" className="t-soft zh">
              已有問題 → 找證據 → 找資料
            </text>
            <text x="40" y="164" fontSize="26" className="t-soft en">
              question → evidence → data
            </text>
          </svg>
        </Step>
        <Step>
          <svg viewBox="0 0 1728 600" style={{ position: 'absolute', inset: 0 }}>
            <path d="M1688 490 H1276" className="f-none s-blue w6" markerEnd="url(#s2b)" />
            <text x="1688" y="458" fontSize="34" textAnchor="end" className="b t-blue">
              Exploration-first
            </text>
            <text x="1688" y="584" fontSize="28" textAnchor="end" className="t-soft zh">
              大方向 → 看資料 → 發現 Pattern
            </text>
            <text x="1688" y="584" fontSize="26" textAnchor="end" className="t-soft en">
              direction → data → Pattern
            </text>
          </svg>
        </Step>
      </Steps>
    </div>
    <Steps>
      <Step>
        <div className="takeaway">
          <span className="zh">重點不是哪個先，而是願不願意持續往返。</span>
          <span className="en">What matters is not which comes first, but whether you keep going back and forth.</span>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// Water source: start with one question
const S2Water: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={2} />
    <p className="kicker">Water source · start with one question</p>
    <h2>
      <span className="zh">哪些取水口，值得優先調查？</span>
      <span className="en">Which water intakes deserve priority investigation?</span>
    </h2>
    <div className="fig grow">
      <span className="fig-tag">
        <span className="zh">示意 · 非風險評估結果</span>
        <span className="en">Illustrative · not a risk assessment</span>
      </span>
      <svg viewBox="0 0 1728 470">
        <path
          d="M80 60 C300 0 700 20 900 80 C1080 140 1120 300 980 400 C820 460 300 450 160 380 C40 320 20 140 80 60 Z"
          className="f-blue-soft s-blue w2 dash"
        />
        <g className="f-none s-blue w6" strokeLinecap="round">
          <path d="M200 90 C380 140 520 200 640 260 S860 350 930 380" />
          <path d="M560 50 C580 140 600 200 640 260" />
          <path d="M860 110 C820 190 800 300 870 352" />
          <path d="M930 380 C1000 400 1080 430 1160 466" />
        </g>
        <path d="M200 90 C380 140 520 200 640 260 S860 350 930 380" className="f-none s-cyan w3 flowline" />
        <rect x="910" y="360" width="40" height="40" rx="4" className="f-blue s-paper w3" />
        <text x="970" y="350" fontSize="30" className="b t-blue zh">
          取水口
        </text>
        <text x="970" y="350" fontSize="28" className="b t-blue en">
          Intake
        </text>
        <g fontSize="28">
          <rect x="1230" y="58" width="34" height="34" rx="4" className="f-blue" />
          <text x="1290" y="86" className="zh">
            取水口
          </text>
          <text x="1290" y="86" className="en">
            Water intake
          </text>
          <path d="M1228 150 H1268" className="s-blue w6" />
          <text x="1290" y="160" className="zh">
            河網
          </text>
          <text x="1290" y="160" className="en">
            River network
          </text>
          <rect x="1230" y="210" width="38" height="30" className="f-blue-soft s-blue w2 dash" />
          <text x="1290" y="234" className="zh">
            上游集水區
          </text>
          <text x="1290" y="234" className="en">
            Upstream catchment
          </text>
          <path d="M1225 316 V294 L1237 286 V294 L1249 286 V294 L1261 286 V316 Z" className="f-ink" />
          <text x="1290" y="308" className="zh">
            潛在污染源
          </text>
          <text x="1290" y="308" className="en">
            Potential pollution source
          </text>
          <path d="M1246 360 L1262 388 H1230 Z" className="f-cyan" />
          <text x="1290" y="382" className="zh">
            水質測站
          </text>
          <text x="1290" y="382" className="en">
            Water-quality station
          </text>
        </g>
      </svg>
      <Steps>
        <Step>
          <svg viewBox="0 0 1728 470" style={{ position: 'absolute', inset: 0 }}>
            <g className="f-ink">
              <path d="M340 175 V145 L356 135 V145 L372 135 V145 L388 135 V175 Z" />
              <path d="M600 135 V105 L616 95 V105 L632 95 V105 L648 95 V135 Z" />
              <path d="M760 300 V270 L776 260 V270 L792 260 V270 L808 260 V300 Z" />
              <path d="M1060 452 V422 L1076 412 V422 L1092 412 V422 L1108 412 V452 Z" />
            </g>
            <text x="1120" y="440" fontSize="24" className="t-soft zh">
              在取水口下游
            </text>
            <text x="1120" y="440" fontSize="24" className="t-soft en">
              downstream of intake
            </text>
          </svg>
        </Step>
        <Step>
          <svg viewBox="0 0 1728 470" style={{ position: 'absolute', inset: 0 }}>
            <g className="f-cyan s-paper w2">
              <path d="M500 190 L518 222 H482 Z" />
              <path d="M836 318 L854 350 H818 Z" />
            </g>
          </svg>
        </Step>
      </Steps>
    </div>
    <Steps>
      <Step>
        <div className="neqrow">
          <span>
            Presence<small className="zh">存在</small>
          </span>
          <i>≠</i>
          <span>
            Exposure<small className="zh">暴露</small>
          </span>
          <i>≠</i>
          <span>
            Contamination<small className="zh">污染</small>
          </span>
          <i>≠</i>
          <span>
            Causation<small className="zh">因果</small>
          </span>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// Question → Evidence → Metric → Dataset
const S2QEMD: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={2} />
    <p className="kicker">Operationalization</p>
    <h2>Question → Evidence → Metric → Dataset</h2>
    <div className="qemd grow">
      <Steps>
        <div style={{ borderLeftColor: 'var(--orange)' }}>
          <b className="t-orange">Question</b>
          <span className="ask">
            <span className="zh">想回答什麼？</span>
            <span className="en">What do we want to answer?</span>
          </span>
          <span className="ex">
            <span className="zh">哪些取水口的上游，值得優先調查？</span>
            <span className="en">Which intakes&apos; upstream areas to investigate first?</span>
          </span>
        </div>
        <Step>
          <div style={{ borderLeftColor: 'var(--blue)' }}>
            <b className="t-blue">Evidence</b>
            <span className="ask">
              <span className="zh">什麼事實能支持／否定？</span>
              <span className="en">What facts could support or refute it?</span>
            </span>
            <span className="ex">
              <span className="zh">上游可連通的污染源・申報排放・水質變化・土地使用</span>
              <span className="en">
                Connected upstream sources · reported discharge · water-quality change · land use
              </span>
            </span>
          </div>
        </Step>
        <Step>
          <div style={{ borderLeftColor: 'var(--cyan)' }}>
            <b className="t-cyan">Metric</b>
            <span className="ask">
              <span className="zh">怎麼量其中一個現象？</span>
              <span className="en">How do we measure one phenomenon?</span>
            </span>
            <span className="ex">
              <span className="zh">上游污染源數量／類別・申報負荷・水質時序・沿河距離</span>
              <span className="en">
                Upstream source count/type · reported load · water-quality time series · along-river distance
              </span>
            </span>
          </div>
        </Step>
        <Step>
          <div style={{ borderLeftColor: 'var(--ink)' }}>
            <b>Dataset</b>
            <span className="ask">
              <span className="zh">從哪些原始紀錄來？</span>
              <span className="en">Which raw records?</span>
            </span>
            <span className="ex">
              <span className="zh">保護區圖・水污染源許可申報・河川水質監測・取水口與河網</span>
              <span className="en">
                Protection zone maps · pollution permit filings · river quality monitoring · intakes & river network
              </span>
            </span>
          </div>
        </Step>
      </Steps>
    </div>
    <Steps>
      <Step>
        <div className="takeaway">
          <span className="zh">Evidence 不一定都是數值；算出一個 Metric，也不自動等於證據。</span>
          <span className="en">
            Evidence isn&apos;t always a number — and computing a Metric doesn&apos;t make it evidence.
          </span>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// The data are not yet the evidence
const S2Nearby: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={2} />
    <p className="kicker">The data are not yet the evidence</p>
    <h2>
      <span className="zh">近，不等於相連；相連，不等於因果</span>
      <span className="en">Nearby ≠ connected. Connected ≠ causal.</span>
    </h2>
    <div className="grid-3 grow">
      <Steps>
        <div className="icard">
          <svg viewBox="0 0 480 260">
            <circle cx="300" cy="140" r="110" className="f-blue-soft s-blue w3 dash" />
            <path d="M178 128 H284" className="s-mute w2 dash" />
            <path d="M140 140 V112 L154 104 V112 L168 104 V112 L182 104 V140 Z" className="f-ink" />
            <rect x="282" y="122" width="36" height="36" rx="4" className="f-blue" />
            <text x="390" y="46" fontSize="30" className="mono t-blue">
              1 km
            </text>
          </svg>
          <span className="k">01 Nearby</span>
          <span className="t">
            <span className="zh">平面上很近</span>
            <span className="en">Close on the map</span>
          </span>
          <span className="d">
            <span className="zh">取水口 1 km 內有工廠</span>
            <span className="en">A factory within 1 km of the intake</span>
          </span>
        </div>
        <Step>
          <div className="icard">
            <svg viewBox="0 0 480 260">
              <path d="M0 230 L120 120 L200 200 L300 90 L480 230" className="f-paper2 s-line w2" />
              <path d="M20 40 C150 50 200 150 300 160 S420 220 470 240" className="f-none s-blue w10" opacity=".35" />
              <path d="M20 40 C150 50 200 150 300 160 S420 220 470 240" className="f-none s-blue w4 flowline" />
              <path d="M100 70 V42 L114 34 V42 L128 34 V42 L142 34 V70 Z" className="f-ink" />
              <path d="M142 62 C160 66 168 74 172 86" className="f-none s-orange w4" />
              <rect x="282" y="142" width="36" height="36" rx="4" className="f-blue" />
            </svg>
            <span className="k">02 Connected</span>
            <span className="t">
              <span className="zh">水文上相連</span>
              <span className="en">Hydrologically linked</span>
            </span>
            <span className="d">
              <span className="zh">確認上下游、放流口、地勢</span>
              <span className="en">Check upstream/downstream, discharge outfall, terrain</span>
            </span>
          </div>
        </Step>
        <Step>
          <div className="icard is-focus">
            <svg viewBox="0 0 480 260">
              <path d="M40 30 V220 H450" className="f-none s-ink w3" />
              <g className="f-cyan-soft">
                <rect x="80" y="170" width="24" height="50" />
                <rect x="180" y="140" width="24" height="80" />
                <rect x="280" y="190" width="24" height="30" />
              </g>
              <path d="M60 170 L120 160 L170 168 L210 80 L250 150 L320 158 L400 150" className="f-none s-orange w4" />
              <text x="420" y="110" fontSize="96" textAnchor="middle" className="b t-orange">
                ?
              </text>
            </svg>
            <span className="k">03 Supported impact?</span>
            <span className="t">
              <span className="zh">有證據支持影響？</span>
              <span className="en">Is an impact supported?</span>
            </span>
            <span className="d">
              <span className="zh">比對污染物、時間、流量、測站、其他來源</span>
              <span className="en">Compare pollutants, timing, flow, stations, other sources</span>
            </span>
          </div>
        </Step>
      </Steps>
    </div>
    <Steps>
      <Step>
        <div className="takeaway">
          <span className="zh">保護區不是畫一個半徑，要看集水區、河網與流達時間。</span>
          <span className="en">A protection zone is not a radius: check catchments, rivers and travel time.</span>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// AI 協助建立研究架構（靜態教學示意，取代原本的 prepared demo）
const S2AIPlan: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={2} />
    <p className="kicker">From question to research framework</p>
    <h2>
      <span className="zh">AI 不只是找資料，而是協助建立研究架構</span>
      <span className="en">AI helps frame the research, not just find data</span>
    </h2>
    <div className="aiframe grow">
      <span className="fig-tag">
        <span className="zh">教學示意 · 非實際 AI 執行結果</span>
        <span className="en">Teaching example · not a real AI run</span>
      </span>
      <div className="aio">
        <span className="lbl">INPUT</span>
        <b>
          <span className="zh">最初的提問</span>
          <span className="en">The first question</span>
        </b>
        <p>
          <span className="zh">「我想研究台灣水源保護區與取水口的潛在污染風險，需要考慮哪些因素？」</span>
          <span className="en">
            “What should I consider to study potential pollution risk to Taiwan's source-water areas and intakes?”
          </span>
        </p>
      </div>
      <span className="aiarrow">→</span>
      <div className="aimods">
        <span className="lbl">AI-ASSISTED RESEARCH</span>
        <Steps>
          <div className="aim">
            <span className="k">01 · Research Framework</span>
            <span className="t">
              <span className="zh">既有方法</span>
              <span className="en">Existing methods</span>
            </span>
            <span className="d">
              <span className="zh">水源保護與污染風險評估的成熟框架</span>
              <span className="en">Established source-protection & pollution-risk frameworks</span>
            </span>
          </div>
          <Step>
            <div className="aim">
              <span className="k">02 · Key Factors</span>
              <span className="t">
                <span className="zh">關鍵因素</span>
                <span className="en">Key factors</span>
              </span>
              <span className="d">
                <span className="zh">上游污染源、水文連通、降雨、土地使用</span>
                <span className="en">Upstream sources, hydrological connectivity, rainfall, land use</span>
              </span>
            </div>
          </Step>
          <Step>
            <div className="aim">
              <span className="k">03 · Evidence & Metrics</span>
              <span className="t">
                <span className="zh">證據與指標</span>
                <span className="en">Evidence & metrics</span>
              </span>
              <span className="d">
                <span className="zh">排放／申報紀錄、水質指標、監測時序</span>
                <span className="en">Discharge/permit records, water-quality indicators, monitoring time series</span>
              </span>
            </div>
          </Step>
          <Step>
            <div className="aim">
              <span className="k">04 · Data Sources</span>
              <span className="t">
                <span className="zh">資料來源</span>
                <span className="en">Data sources</span>
              </span>
              <span className="d">
                <span className="zh">政府開放資料、監測資料、研究文獻</span>
                <span className="en">Government open data, monitoring data, research literature</span>
              </span>
            </div>
          </Step>
        </Steps>
      </div>
      <Steps>
        <Step>
          <span className="aiarrow">→</span>
        </Step>
        <Step>
          <div className="aio is-out">
            <span className="lbl">OUTPUT</span>
            <b>
              <span className="zh">研究者審查後</span>
              <span className="en">After researcher review</span>
            </b>
            <p>
              <span className="zh">一份可開始探索、仍可迭代的研究架構</span>
              <span className="en">A research framework ready to explore — still open to iteration</span>
            </p>
            <span className="qemd-line">Question → Evidence → Metric → Dataset</span>
          </div>
        </Step>
      </Steps>
    </div>
    <Steps>
      <Step>
        <div className="takeaway">
          <span className="zh">AI 提出框架，研究者負責查證。</span>
          <span className="en">AI proposes a framework. Researchers verify it.</span>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// AI 協助發現研究盲點（靜態 Before / After，取代原本的 Live Demo）
const S2Live: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={2} />
    <p className="kicker">What are we missing? · Research review</p>
    <h2>
      <span className="zh">AI 可以幫我們找出原本沒想到的因素</span>
      <span className="en">AI can surface factors we did not think of</span>
    </h2>
    <div className="aiblind grow">
      <div className="fig ba">
        <span className="fig-tag">
          <span className="zh">研究設計示意 · 非實測</span>
          <span className="en">Illustrative · not measured</span>
        </span>
        <svg viewBox="0 0 820 600">
          <defs>
            <marker id="baK" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto">
              <path d="M0 0 L10 5 L0 10 Z" fill="var(--ink)" />
            </marker>
          </defs>
          <text x="0" y="30" fontSize="22" className="mono t-mute zh">
            BEFORE · 原始假設（刻意簡化）
          </text>
          <text x="0" y="30" fontSize="22" className="mono t-mute en">
            BEFORE · simplified assumption
          </text>
          <rect x="0" y="52" width="230" height="64" rx="10" className="f-paper s-ink w3" />
          <text x="115" y="94" fontSize="28" textAnchor="middle" className="b zh">
            工廠排放
          </text>
          <text x="115" y="94" fontSize="24" textAnchor="middle" className="b en">
            Factory discharge
          </text>
          <path d="M230 84 H290" className="s-ink w3" markerEnd="url(#baK)" />
          <rect x="296" y="52" width="200" height="64" rx="10" className="f-paper s-ink w3" />
          <text x="396" y="94" fontSize="28" textAnchor="middle" className="b zh">
            河川
          </text>
          <text x="396" y="94" fontSize="24" textAnchor="middle" className="b en">
            River
          </text>
          <path d="M496 84 H556" className="s-ink w3" markerEnd="url(#baK)" />
          <rect x="562" y="52" width="230" height="64" rx="10" className="f-paper s-ink w3" />
          <text x="677" y="94" fontSize="28" textAnchor="middle" className="b zh">
            取水口
          </text>
          <text x="677" y="94" fontSize="24" textAnchor="middle" className="b en">
            Intake
          </text>
        </svg>
        <Steps>
          <Step>
            <svg viewBox="0 0 820 600" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <marker id="baO" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto">
                  <path d="M0 0 L10 5 L0 10 Z" fill="var(--orange)" />
                </marker>
                <marker id="baK2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto">
                  <path d="M0 0 L10 5 L0 10 Z" fill="var(--ink)" />
                </marker>
              </defs>
              <path d="M0 160 H792" className="s-line w2" />
              <text x="0" y="205" fontSize="22" className="mono t-orange zh">
                AFTER · AI 建議補充檢查（候選，待查證）
              </text>
              <text x="0" y="205" fontSize="22" className="mono t-orange en">
                AFTER · extra checks AI suggests (candidates, to verify)
              </text>
              <rect x="0" y="230" width="300" height="64" rx="10" className="f-paper s-ink w3" />
              <text x="150" y="272" fontSize="28" textAnchor="middle" className="b zh">
                工廠排放
              </text>
              <text x="150" y="272" fontSize="24" textAnchor="middle" className="b en">
                Factory discharge
              </text>
              <rect x="0" y="320" width="300" height="64" rx="10" className="f-paper s-orange w3" />
              <text x="150" y="362" fontSize="28" textAnchor="middle" className="b t-orange zh">
                農業／道路非點源
              </text>
              <text x="150" y="362" fontSize="24" textAnchor="middle" className="b t-orange en">
                Farm / road runoff
              </text>
              <path d="M300 262 C380 262 380 390 452 412" className="s-ink w3 f-none" markerEnd="url(#baK2)" />
              <path
                d="M300 352 C360 352 380 410 452 420"
                className="s-orange w3 f-none"
                strokeDasharray="8 8"
                markerEnd="url(#baO)"
              />
              <rect x="460" y="384" width="340" height="64" rx="10" className="f-paper s-orange w3" />
              <text x="630" y="426" fontSize="28" textAnchor="middle" className="b t-orange zh">
                降雨・流量・輸送延遲
              </text>
              <text x="630" y="426" fontSize="24" textAnchor="middle" className="b t-orange en">
                Rain · flow · travel delay
              </text>
              <path d="M630 448 V500" className="s-orange w3" strokeDasharray="8 8" markerEnd="url(#baO)" />
              <rect x="460" y="508" width="340" height="64" rx="10" className="f-paper s-ink w3" />
              <text x="630" y="550" fontSize="28" textAnchor="middle" className="b zh">
                取水口與水質監測
              </text>
              <text x="630" y="550" fontSize="24" textAnchor="middle" className="b en">
                Intake & monitoring
              </text>
            </svg>
          </Step>
        </Steps>
      </div>
      <div className="blind">
        <Steps>
          <Step>
            <div className="icard">
              <span className="k">01</span>
              <span className="t">
                <span className="zh">非點源污染</span>
                <span className="en">Non-point sources</span>
              </span>
              <span className="d">
                <span className="zh">不只工廠，農業與道路逕流也可能影響水質</span>
                <span className="en">Not just factories: farm and road runoff can also affect water quality</span>
              </span>
            </div>
          </Step>
          <Step>
            <div className="icard">
              <span className="k">02</span>
              <span className="t">
                <span className="zh">時間與延遲</span>
                <span className="en">Timing and delay</span>
              </span>
              <span className="d">
                <span className="zh">上游事件與下游監測有時間差，要對齊時間窗</span>
                <span className="en">Upstream events reach downstream monitors later; align time windows</span>
              </span>
            </div>
          </Step>
          <Step>
            <div className="icard">
              <span className="k">03</span>
              <span className="t">
                <span className="zh">監測缺口</span>
                <span className="en">Monitoring gaps</span>
              </span>
              <span className="d">
                <span className="zh">沒發現異常 ≠ 沒有風險：測站位置、測項、頻率</span>
                <span className="en">No anomaly ≠ no risk: station location, parameters, frequency</span>
              </span>
            </div>
          </Step>
        </Steps>
        <p className="review">
          <span className="zh">先問：會改變結論嗎？有來源嗎？量得到嗎？</span>
          <span className="en">Ask: Decisive? Sourced? Measurable?</span>
        </p>
      </div>
    </div>
    <Steps>
      <Step>
        <div className="takeaway">
          <span className="zh">AI 擴大假說空間，研究者決定要驗證什麼。</span>
          <span className="en">AI expands the hypothesis space; researchers decide what to test.</span>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// Observation, proxy, estimation
const S2Measured: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={2} />
    <p className="kicker">Observed · Proxy · Estimated · Unknown</p>
    <h2>Measured ≠ Estimated ≠ Assumed</h2>
    <div className="grid-4 grow">
      <Steps>
        <div className="icard">
          <svg viewBox="0 0 300 170">
            <path d="M20 130 L80 96 L140 108 L200 60 L270 74" className="f-none s-blue w4" />
            <g className="f-blue">
              <circle cx="20" cy="130" r="9" />
              <circle cx="80" cy="96" r="9" />
              <circle cx="140" cy="108" r="9" />
              <circle cx="200" cy="60" r="9" />
              <circle cx="270" cy="74" r="9" />
            </g>
          </svg>
          <span className="k">Observed / Reported</span>
          <span className="t">
            <span className="zh">實測／申報</span>
            <span className="en">Observed</span>
          </span>
          <span className="d">
            <span className="zh">測站採樣、業者申報（要註明是哪一種）</span>
            <span className="en">Station samples, operator reports (say which)</span>
          </span>
        </div>
        <Step>
          <div className="icard">
            <svg viewBox="0 0 300 170">
              <g className="f-ink">
                <path d="M20 120 V96 L32 88 V96 L44 88 V96 L56 88 V120 Z" />
                <path d="M70 120 V96 L82 88 V96 L94 88 V96 L106 88 V120 Z" />
                <path d="M120 120 V96 L132 88 V96 L144 88 V96 L156 88 V120 Z" />
              </g>
              <text x="190" y="118" fontSize="48" className="mono t-orange">
                ≈
              </text>
              <circle cx="262" cy="100" r="30" className="f-none s-orange w4 dash" />
            </svg>
            <span className="k">Proxy</span>
            <span className="t">
              <span className="zh">代理指標</span>
              <span className="en">Proxy</span>
            </span>
            <span className="d">
              <span className="zh">污染源數量 ≈ 污染壓力（很粗略）</span>
              <span className="en">Source count ≈ pollution pressure (very rough)</span>
            </span>
          </div>
        </Step>
        <Step>
          <div className="icard">
            <svg viewBox="0 0 300 170">
              <path d="M20 120 C90 40 170 50 280 30 L280 90 C170 110 90 110 20 140 Z" className="f-cyan-soft" />
              <path d="M20 130 C90 80 170 80 280 60" className="f-none s-cyan w4" strokeDasharray="4 10" />
            </svg>
            <span className="k">Estimated / Modeled</span>
            <span className="t">
              <span className="zh">推估／模型</span>
              <span className="en">Estimated</span>
            </span>
            <span className="d">
              <span className="zh">依流量與衰減假設，估可能的傳輸</span>
              <span className="en">Transport estimated from flow and decay assumptions</span>
            </span>
          </div>
        </Step>
        <Step>
          <div className="icard is-focus">
            <svg viewBox="0 0 300 170">
              <rect x="70" y="20" width="160" height="130" rx="8" className="f-none s-mute w3 dash" />
              <text x="150" y="118" fontSize="96" textAnchor="middle" className="b t-orange">
                ?
              </text>
            </svg>
            <span className="k">Unknown</span>
            <span className="t">
              <span className="zh">未知</span>
              <span className="en">Unknown</span>
            </span>
            <span className="d">
              <span className="zh">污染是否真的到達取水口、貢獻多少</span>
              <span className="en">Whether pollution reaches the intake, and its share</span>
            </span>
          </div>
        </Step>
      </Steps>
    </div>
    <Steps>
      <Step>
        <div className="takeaway">
          <span className="zh">用途決定證據門檻：探索用的示意圖，不能直接當治理依據。</span>
          <span className="en">
            Purpose sets the evidence bar: an exploratory sketch cannot directly serve as a basis for governance.
          </span>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// Contradictory results are valuable
const S2Contra: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={2} />
    <p className="kicker">Contradictory results are valuable</p>
    <h2>
      <span className="zh">意外的結果是問題，不是馬上的發現</span>
      <span className="en">Surprises are questions, not findings — yet</span>
    </h2>
    <div className="pipe">
      <div>
        <b>1</b>Check<span className="zh">先檢查資料</span>
      </div>
      <div>
        <b>2</b>Compare<span className="zh">對照文獻與測站</span>
      </div>
      <div>
        <b>3</b>Explain<span className="zh">拆解差異來源</span>
      </div>
      <div className="is-focus">
        <b>4</b>Validate<span className="zh">驗證，或推翻</span>
      </div>
    </div>
    <p className="kicker" style={{ marginTop: 40 }}>
      <span className="zh">為什麼跟預期不同？可能是……</span>
      <span className="en">Why does it differ? Maybe…</span>
    </p>
    <div className="grid-4 grow causes">
      <Steps>
        <div className="icard txt">
          <span className="k">DATA</span>
          <span className="t">
            <span className="zh">資料品質・Join・時間差</span>
            <span className="en">Data quality · join · time lag</span>
          </span>
        </div>
        <Step>
          <div className="icard txt">
            <span className="k">CONTEXT</span>
            <span className="t">
              <span className="zh">地點・尺度・定義不同</span>
              <span className="en">Different place · scale · definition</span>
            </span>
          </div>
        </Step>
        <Step>
          <div className="icard txt">
            <span className="k">MODEL</span>
            <span className="t">
              <span className="zh">遺漏變數・模型假設</span>
              <span className="en">Omitted variables · model assumptions</span>
            </span>
          </div>
        </Step>
        <Step>
          <div className="icard txt is-focus">
            <span className="k">NEW?</span>
            <span className="t">
              <span className="zh">值得檢驗的新機制</span>
              <span className="en">A new mechanism worth testing</span>
            </span>
          </div>
        </Step>
      </Steps>
    </div>
  </Frame>
);

// The next question
const S2Next: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={2} />
    <p className="kicker">
      <span className="zh">銜接 Part 3</span>
      <span className="en">Into Part 3</span>
    </p>
    <h2>
      <span className="zh">目標，是知道下一步該問什麼</span>
      <span className="en">The goal is to know what to ask next</span>
    </h2>
    <div className="fig grow">
      <svg viewBox="0 40 1728 320">
        <defs>
          <marker id="s2n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" className="f-mute" />
          </marker>
          <marker id="s2r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" className="f-orange" />
          </marker>
        </defs>
        <g className="f-none s-mute w3" markerEnd="url(#s2n)">
          <path d="M215 290 H241" />
          <path d="M468 290 H494" />
          <path d="M721 290 H747" />
          <path d="M974 290 H1000" />
          <path d="M1227 290 H1253" />
          <path d="M1480 290 H1506" />
        </g>
        <g className="f-paper s-ink w3">
          <rect x="5" y="245" width="210" height="90" rx="10" className="f-paper2" />
          <rect x="251" y="245" width="217" height="90" rx="10" />
          <rect x="504" y="245" width="217" height="90" rx="10" />
          <rect x="757" y="245" width="217" height="90" rx="10" />
          <rect x="1010" y="245" width="217" height="90" rx="10" />
          <rect x="1263" y="245" width="217" height="90" rx="10" />
          <rect x="1516" y="245" width="207" height="90" rx="10" />
        </g>
        <g fontSize="30" textAnchor="middle" className="b">
          <text x="110" y="300" className="zh">
            興趣／現象
          </text>
          <text x="359" y="300" className="zh">
            初始問題
          </text>
          <text x="612" y="300" className="zh">
            系統
          </text>
          <text x="865" y="300" className="zh">
            證據
          </text>
          <text x="1118" y="300" className="zh">
            指標
          </text>
          <text x="1371" y="300" className="zh">
            資料
          </text>
          <text x="1619" y="300" className="zh">
            視覺化
          </text>
        </g>
        <g fontSize="26" textAnchor="middle" className="b">
          <text x="110" y="300" className="en">
            Interest
          </text>
          <text x="359" y="300" className="en">
            Question
          </text>
          <text x="612" y="300" className="en">
            System
          </text>
          <text x="865" y="300" className="en">
            Evidence
          </text>
          <text x="1118" y="300" className="en">
            Metric
          </text>
          <text x="1371" y="300" className="en">
            Dataset
          </text>
          <text x="1619" y="300" className="en">
            Visualization
          </text>
        </g>
      </svg>
      <Steps>
        <Step>
          <svg viewBox="0 40 1728 320" style={{ position: 'absolute', inset: 0 }}>
            <path d="M1619 240 C1619 40 359 40 359 236" className="f-none s-orange w6" markerEnd="url(#s2r)" />
            <text x="989" y="80" fontSize="38" textAnchor="middle" className="b t-orange zh">
              ↺ 更好的問題
            </text>
            <text x="989" y="80" fontSize="36" textAnchor="middle" className="b t-orange en">
              ↺ Better question
            </text>
          </svg>
        </Step>
      </Steps>
    </div>
    <Steps>
      <Step>
        <div className="takeaway">
          <span className="zh">不要從手上有什麼資料開始，要從你需要知道什麼開始。</span>
          <span className="en">Don't start with what data you have. Start with what you need to know.</span>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// 03 Visual Thinking
const P31: Page = () => (
  <Frame cls="slide l-section">
    <Spine now={3} /> <div className="num">03</div>{' '}
    <div>
      {' '}
      <div className="question">
        <span className="zh">
          地圖畫好了，
          <br />
          問題才開始
        </span>
        <span className="en">
          The map is drawn.
          <br />
          Now the questions start.
        </span>
      </div>{' '}
      <div className="sub">Data → Visualize → Observe → Ask → Explore again</div>{' '}
      <div className="time">75–105 min · Visualization as Thinking</div>{' '}
    </div>{' '}
  </Frame>
);

// Explore first. Explain later.
const S3Explore: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={3} />
    <p className="kicker">Explore first. Explain later.</p>
    <h2>
      <span className="zh">探索和說明，是兩種不同的工作</span>
      <span className="en">Exploring and explaining are different jobs</span>
    </h2>
    <div className="vs grow">
      <Steps>
        <div className="hd">
          <span>Exploratory</span>
          <span className="op">⇄</span>
          <span className="is-dv">Explanatory</span>
        </div>
        <div>
          <span className="big">Discover</span>
          <span className="ar">·</span>
          <span className="big is-dv">Communicate</span>
        </div>
        <Step>
          <div>
            <span>
              <span className="zh">快速嘗試，允許未完成</span>
              <span className="en">Quick tries, unfinished is fine</span>
            </span>
            <span className="ar">·</span>
            <span className="is-dv">
              <span className="zh">訊息聚焦、定義明確</span>
              <span className="en">Focused message, clear definitions</span>
            </span>
          </div>
        </Step>
        <Step>
          <div>
            <span>
              <span className="zh">一次探索很多維度</span>
              <span className="en">Explore many dimensions at once</span>
            </span>
            <span className="ar">·</span>
            <span className="is-dv">
              <span className="zh">選受眾看得懂的重點</span>
              <span className="en">Pick points the audience can grasp</span>
            </span>
          </div>
        </Step>
        <Step>
          <div>
            <span>
              <span className="zh">輸出更多問題</span>
              <span className="en">Outputs more questions</span>
            </span>
            <span className="ar">·</span>
            <span className="is-dv">
              <span className="zh">輸出結論、限制與下一步</span>
              <span className="en">Outputs conclusions, limits, next steps</span>
            </span>
          </div>
        </Step>
      </Steps>
    </div>
    <Steps>
      <Step>
        <div className="takeaway">
          <span className="zh">探索產生問題；說明讓有根據的發現被看懂。兩者會來回切換。</span>
          <span className="en">
            Exploring raises questions; explaining makes solid findings clear. We switch back and forth.
          </span>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// Overview first
const OVERVIEW: readonly TourItem[] = [
  {
    img: imgFactoryOverview,
    ratio: 900 / 900,
    k: '01 Overview',
    t: ['全台工廠分布在哪裡？', "Where are Taiwan's factories?"],
    d: ['先看全貌：沿西部走廊集中', 'Overview: concentrated along the western corridor'],
  },
  {
    img: imgFactoryZoom,
    ratio: 900 / 786,
    k: '02 Zoom & Filter',
    t: ['放大桃園，疊上水源保護區', 'Zoom to Taoyuan, add protection zones'],
    d: ['問題變成：哪些靠近保護區？', 'New question: which sit near the zones?'],
  },
  {
    img: imgFactoryDetails,
    ratio: 900 / 859,
    k: '03 Details on demand',
    t: ['點一間工廠', 'Click one factory'],
    d: ['產業、登記時間、定位精度、來源', 'Industry, registration date, location accuracy, source'],
    tag: ['Pulse 截圖 · 識別資訊已模糊', 'Pulse screenshot · IDs blurred'],
  },
];

const OverviewTour = ({ on }: { on: number }) => (
  <ImgTour
    now={3}
    kicker="Visual information-seeking mantra · Shneiderman 1996"
    title={['先看全貌，再縮放篩選，最後看細節', 'Overview first, zoom and filter, then details']}
    items={OVERVIEW}
    on={on}
    tall
  />
);

const S3OverviewA: Page = () => <OverviewTour on={0} />;
const S3OverviewB: Page = () => <OverviewTour on={1} />;
const S3OverviewC: Page = () => <OverviewTour on={2} />;

// Eight questions to ask a map
const S3Eight: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={3} />
    <p className="kicker">
      <span className="zh">本課程整理的觀察清單</span>
      <span className="en">An observation checklist for this course</span>
    </p>
    <h2>
      <span className="zh">看到一張地圖，這八件事會是可以注意的點</span>
      <span className="en">Eight things worth noticing on any map</span>
    </h2>
    <div className="grow" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '56px', minHeight: 0 }}>
      <div className="fig">
        <span className="fig-tag">
          <span className="zh">示意</span>
          <span className="en">ILLUSTRATIVE</span>
        </span>
        <svg viewBox="0 0 800 560">
          <rect width="800" height="560" rx="10" className="f-paper2" />
          <path d="M0 470 C200 420 380 470 560 400 S760 330 800 300" className="f-none s-blue w10" opacity=".45" />
          <path d="M60 60 L740 520" className="f-none s-line w6" />
          <g className="f-blue">
            <circle cx="180" cy="160" r="9" />
            <circle cx="205" cy="140" r="9" />
            <circle cx="215" cy="175" r="9" />
            <circle cx="190" cy="195" r="9" />
            <circle cx="235" cy="155" r="9" />
            <circle cx="160" cy="185" r="9" />
            <circle cx="225" cy="205" r="9" />
            <circle cx="320" cy="200" r="9" />
            <circle cx="400" cy="254" r="9" />
            <circle cx="480" cy="308" r="9" />
            <circle cx="560" cy="362" r="9" />
            <circle cx="640" cy="416" r="9" />
          </g>
          <circle cx="680" cy="110" r="11" className="f-orange" />
          <circle cx="200" cy="172" r="70" className="f-none s-orange w3 dash" />
          <path
            d="M440 70 C540 50 620 140 560 200 C500 250 410 210 410 150 C410 110 420 80 440 70 Z"
            className="f-none s-mute w3 dash"
          />
          <g fontSize="30" className="b">
            <text x="120" y="80" className="t-orange">
              Concentration
            </text>
            <text x="455" y="150" className="t-soft">
              Gap ?
            </text>
            <text x="610" y="70" className="t-orange">
              Outlier
            </text>
            <text x="520" y="460" className="t-blue">
              Alignment
            </text>
          </g>
        </svg>
      </div>
      <div className="eight">
        <div>
          <b>1</b>Distribution<span className="zh">整體分布</span>
        </div>
        <div>
          <b>2</b>Concentration<span className="zh">哪裡聚集</span>
        </div>
        <div>
          <b>3</b>Gap<span className="zh">哪裡沒有</span>
        </div>
        <div>
          <b>4</b>Outlier<span className="zh">哪裡不一樣</span>
        </div>
        <div>
          <b>5</b>Alignment<span className="zh">沿路、河、邊界</span>
        </div>
        <div>
          <b>6</b>Composition<span className="zh">類別差異</span>
        </div>
        <div>
          <b>7</b>Baseline<span className="zh">換分母、尺度</span>
        </div>
        <div>
          <b>8</b>Change<span className="zh">不同時間</span>
        </div>
      </div>
    </div>
    <Steps>
      <Step>
        <div className="takeaway">
          <span className="zh">每看到一個 Pattern 都要問：這是真實世界，還是資料造成的？</span>
          <span className="en">For every Pattern, ask: is it the real world, or the data?</span>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// 用同一份工廠資料跑一次觀察清單（Pulse 真實截圖）
const CHK_DEMO: readonly TourItem[] = [
  {
    img: imgChkClusterGap,
    ratio: 760 / 821,
    k: ['清單 2 · 3', 'Checklist 2 · 3'],
    t: ['哪裡聚集、哪裡沒有', 'Clusters and gaps'],
    d: ['桃園、新北密集；山區與保護區幾乎空白', 'Dense in Taoyuan/New Taipei; hills and zones nearly blank'],
  },
  {
    img: imgChkRiver,
    ratio: 760 / 760,
    k: ['清單 5', 'Checklist 5'],
    t: ['沿路、河、邊界', 'Along roads, rivers, boundaries'],
    d: ['鶯歌、樹林的工廠沿著大漢溪河谷排開', 'Yingge and Shulin factories line the Dahan River valley'],
  },
  {
    img: imgChkBoundary,
    ratio: 760 / 857,
    k: ['清單 5 · 4', 'Checklist 5 · 4'],
    t: ['邊界突然停住', 'Stops at a boundary'],
    d: ['保護區內幾乎沒有點：法規造成，還是資料造成？', 'Almost no points inside the zone: rules, or data?'],
  },
  {
    img: imgChkDensity,
    ratio: 760 / 869,
    k: ['清單 7', 'Checklist 7'],
    t: ['換分母、尺度', 'Change the denominator or scale'],
    d: ['改看每 km² 密度，熱區的樣子就變了', 'Per-km² density reshapes the hotspots'],
  },
];

const DemoTour = ({ on }: { on: number }) => (
  <ImgTour
    now={3}
    kicker={
      <>
        <span className="zh">示範 · 生產中工廠登記（Mini Taiwan Pulse）</span>
        <span className="en">Worked example · registered factories (Mini Taiwan Pulse)</span>
      </>
    }
    title={['以工廠來說，可以看到以下狀態', 'Factories as an example: what we can see']}
    items={CHK_DEMO}
    on={on}
    tall
    last={['接下來幾頁，挑最容易判斷錯的幾項深入看。', 'Next, a closer look at the items most easily misread.']}
  />
);

const S3DemoA: Page = () => <DemoTour on={0} />;
const S3DemoB: Page = () => <DemoTour on={1} />;
const S3DemoC: Page = () => <DemoTour on={2} />;
const S3DemoD: Page = () => <DemoTour on={3} />;

// A number needs context
const S3Count: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={3} />
    <p className="kicker">
      <span className="zh">清單 7 · 換分母、尺度</span>
      <span className="en">Checklist 7 · denominator & scale</span>
    </p>
    <div className="bignum">
      500
      <span className="zh">件事故，算多嗎？</span>
      <span className="en">accidents. Is that a lot?</span>
    </div>
    <div className="grid-4 grow">
      <Steps>
        <Step>
          <div className="icard txt">
            <span className="k">Time</span>
            <span className="t">
              <span className="zh">一年，還是一個月？</span>
              <span className="en">A year or a month?</span>
            </span>
          </div>
        </Step>
        <Step>
          <div className="icard txt is-focus">
            <span className="k">Exposure</span>
            <span className="t">
              <span className="zh">多少行人、車輛？</span>
              <span className="en">How many pedestrians and vehicles?</span>
            </span>
          </div>
        </Step>
        <Step>
          <div className="icard txt">
            <span className="k">Peer group</span>
            <span className="t">
              <span className="zh">跟哪些相似地區比？</span>
              <span className="en">Compared with which similar areas?</span>
            </span>
          </div>
        </Step>
        <Step>
          <div className="icard txt">
            <span className="k">Spatial scale</span>
            <span className="t">
              <span className="zh">行政區，還是路口？</span>
              <span className="en">District or intersection?</span>
            </span>
          </div>
        </Step>
      </Steps>
    </div>
    <Steps>
      <Step>
        <div className="takeaway">
          Count ≠ Risk
          <span className="zh">　數量不等於風險</span>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// Flight tracks × lightning
const S3Flight: Page = () => (
  <Frame cls="slide is-col is-night">
    <Spine now={3} />
    <p className="kicker">
      <span className="zh">清單 4 · 哪裡不一樣：疊兩層看錯開</span>
      <span className="en">Checklist 4 · what differs: overlay two layers, spot offsets</span>
    </p>
    <h2>
      <span className="zh">航跡 × 雷擊：疊在一起，問題就出現了</span>
      <span className="en">Overlay flights and lightning: a question appears</span>
    </h2>
    <div className="grow" style={{ display: 'grid', gridTemplateColumns: '1.35fr 1fr', gap: '48px', minHeight: 0 }}>
      <Clip
        src={vLightning}
        poster={vLightningPoster}
        tag={
          <>
            <span className="zh">Pulse 錄影 · 航跡 × 雷擊</span>
            <span className="en">Pulse recording · flight tracks × lightning</span>
          </>
        }
      />
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '28px' }}>
        <div className="legend" style={{ fontSize: '36px', gap: '18px' }}>
          <span>
            <i className="is-line" style={{ background: 'var(--river)' }} />
            <span className="zh">航跡</span>
            <span className="en">Flight tracks</span>
          </span>
          <span>
            <i style={{ background: 'var(--signal)' }} />
            <span className="zh">雷擊落點</span>
            <span className="en">Lightning strikes</span>
          </span>
          <span>
            <i style={{ background: 'var(--night-dim)' }} />
            <span className="zh">同一個時間窗</span>
            <span className="en">Same time window</span>
          </span>
        </div>
        <Steps>
          <Step>
            <div className="takeaway" style={{ fontSize: '40px' }}>
              <span className="zh">航跡是否避開了活躍的對流區？</span>
              <span className="en">Do flight tracks avoid active convection zones?</span>
            </div>
          </Step>
        </Steps>
      </div>
    </div>
  </Frame>
);

// An empty map is also a question
const S3Empty: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={3} />
    <p className="kicker">
      <span className="zh">清單 3 · 哪裡沒有</span>
      <span className="en">Checklist 3 · gaps</span>
    </p>
    <h2>
      <span className="zh">地圖上的空白，也是一個問題</span>
      <span className="en">A blank on the map is also a question</span>
    </h2>
    <div className="fig grow">
      <svg viewBox="0 0 1728 560">
        <defs>
          <marker id="s3e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" className="f-mute" />
          </marker>
        </defs>
        <rect x="0" y="40" width="520" height="480" rx="10" className="f-paper2" />
        <g className="f-blue">
          <circle cx="70" cy="110" r="10" />
          <circle cx="120" cy="150" r="10" />
          <circle cx="90" cy="220" r="10" />
          <circle cx="150" cy="300" r="10" />
          <circle cx="80" cy="400" r="10" />
          <circle cx="140" cy="460" r="10" />
          <circle cx="440" cy="460" r="10" />
          <circle cx="470" cy="100" r="10" />
        </g>
        <path
          d="M240 120 C340 90 450 160 440 260 C430 360 360 420 280 400 C210 380 200 300 210 230 C215 180 210 140 240 120 Z"
          className="f-none s-orange w4 dash"
        />
        <text x="325" y="290" fontSize="110" textAnchor="middle" className="b t-orange">
          ?
        </text>
        <g className="f-none s-mute w4" markerEnd="url(#s3e)">
          <path d="M530 230 C590 200 610 150 680 140" />
          <path d="M530 330 C590 360 610 410 680 420" />
        </g>
        <rect x="690" y="60" width="520" height="170" rx="10" className="f-paper s-ink w3" />
        <rect x="690" y="330" width="520" height="170" rx="10" className="f-orange-soft s-orange w4" />
        <g fontSize="40" className="b">
          <text x="720" y="122">
            Data Gap
          </text>
          <text x="720" y="392" className="t-orange">
            Service Gap
          </text>
        </g>
        <g fontSize="30" className="t-soft">
          <text x="720" y="176" className="zh">
            漏登、收錄範圍不同、資料過期
          </text>
          <text x="720" y="176" className="en">
            Missing rows, coverage, outdated
          </text>
          <text x="720" y="446" className="zh">
            真的沒有設施、可達性不足
          </text>
          <text x="720" y="446" className="en">
            No facility, poor accessibility
          </text>
        </g>
      </svg>
      <Steps>
        <Step>
          <svg viewBox="0 0 1728 560" style={{ position: 'absolute', inset: 0 }}>
            <text x="1300" y="90" fontSize="28" className="mono t-mute">
              VERIFY
            </text>
            <g className="f-paper s-blue w3">
              <rect x="1300" y="110" width="428" height="100" rx="10" />
              <rect x="1300" y="250" width="428" height="100" rx="10" />
              <rect x="1300" y="390" width="428" height="100" rx="10" />
            </g>
            <path d="M1514 210 V250 M1514 350 V390" className="s-blue w3" />
            <g fontSize="32" textAnchor="middle" className="b">
              <text x="1514" y="172" className="zh">
                第二個來源
              </text>
              <text x="1514" y="172" className="en">
                A second source
              </text>
              <text x="1514" y="312" className="zh">
                抽樣核對
              </text>
              <text x="1514" y="312" className="en">
                Spot-check samples
              </text>
              <text x="1514" y="452" className="zh">
                結合人口與可達性
              </text>
              <text x="1514" y="452" className="en">
                Add population & access
              </text>
            </g>
          </svg>
        </Step>
      </Steps>
    </div>
  </Frame>
);

// Water: add relationships, not just layers
const S3WaterMap: Page = () => (
  <Frame cls="slide is-night l-map">
    <PulseMap
      poster={imgPosterShimen}
      base={{ lng: 121.22, lat: 24.8, z: 11, pitch: 35, bearing: 0, theme: 'dark' }}
      steps={[
        {
          label: '① 取水的地方：水庫・保護區',
          label_en: '① Where water is drawn: reservoirs · protection zones',
          layers: 'waterReservoirs,drinkingWaterProtectionZones',
        },
        {
          label: '② + 河川・流域',
          label_en: '② + Rivers · basins',
          layers: 'waterReservoirs,drinkingWaterProtectionZones,waterRivers,waterBasins',
        },
        {
          label: '③ + 潛在污染源（工廠）',
          label_en: '③ + Potential pollution sources (factories)',
          layers: 'waterReservoirs,drinkingWaterProtectionZones,waterRivers,factoryLocations',
        },
        {
          label: '④ + 水質測站',
          label_en: '④ + Water-quality stations',
          layers: 'waterReservoirs,drinkingWaterProtectionZones,waterRivers,factoryLocations,waterQualityStations',
        },
      ]}
    />
    <div className="map-caption">
      <p className="kicker">
        <span className="zh">清單 5 · 沿河的上下游 · 水源保護</span>
        <span className="en">Checklist 5 · upstream / source protection</span>
      </p>
      <h2>
        <span className="zh">加入關係，不只是加圖層</span>
        <span className="en">Add links, not just layers</span>
      </h2>
      <p>
        <span className="zh">每加一層，先問：多出了什麼新問題？</span>
        <span className="en">Each layer: what new question appears?</span>
      </p>
    </div>
  </Frame>
);

// From layers to a research question
const S3WaterQ: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={3} />
    <p className="kicker">From layers to a research question</p>
    <h2>
      <span className="zh">每看到一個 Pattern，就問：還欠什麼證據？</span>
      <span className="en">For each Pattern: what evidence is missing?</span>
    </h2>
    <div className="vs grow">
      <Steps>
        <div className="hd">
          <span>
            <span className="zh">觀察</span>
            <span className="en">OBSERVATION</span>
          </span>
          <span className="op">→</span>
          <span className="is-dv">
            <span className="zh">下一步</span>
            <span className="en">NEXT STEP</span>
          </span>
        </div>
        <div>
          <span>
            <span className="zh">潛在污染源位於可能上游</span>
            <span className="en">A possible pollution source upstream</span>
          </span>
          <span className="ar">→</span>
          <span className="is-dv">
            <span className="zh">確認放流口與水文連通</span>
            <span className="en">Confirm outfalls and hydrologic links</span>
          </span>
        </div>
        <Step>
          <div>
            <span>
              <span className="zh">某測站出現異常值</span>
              <span className="en">A station shows an anomaly</span>
            </span>
            <span className="ar">→</span>
            <span className="is-dv">
              <span className="zh">查位置、時間、污染物、背景波動</span>
              <span className="en">Check site, time, pollutant, baseline</span>
            </span>
          </div>
        </Step>
        <Step>
          <div>
            <span>
              <span className="zh">看到時間上的先後</span>
              <span className="en">A sequence in time</span>
            </span>
            <span className="ar">→</span>
            <span className="is-dv">
              <span className="zh">查降雨、流量、延遲、替代解釋</span>
              <span className="en">Check rain, flow, lag, alternatives</span>
            </span>
          </div>
        </Step>
      </Steps>
    </div>
    <Steps>
      <Step>
        <div className="takeaway">
          <span className="zh">Refined Question：哪些取水口上游，存在值得優先調查的潛在污染暴露風險？</span>
          <span className="en">
            Refined question: which intakes have upstream exposure risks worth investigating first?
          </span>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// Same place. Different time.
const S3Time: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={3} />
    <p className="kicker">
      <span className="zh">清單 8 · 不同時間</span>
      <span className="en">Checklist 8 · different times</span>
    </p>
    <h2>
      <span className="zh">晚上空蕩蕩的停車格，不代表白天也有空位</span>
      <span className="en">Empty at night doesn&apos;t mean free by day</span>
    </h2>
    <div className="grid-2 grow fig">
      <span className="fig-tag" style={{ top: '-44px' }}>
        <span className="zh">示意</span>
        <span className="en">ILLUSTRATIVE</span>
      </span>
      <Steps>
        <div className="icard show">
          <div className="ph">
            <svg viewBox="0 0 800 380" preserveAspectRatio="xMidYMid slice">
              <rect width="800" height="380" fill="#0f1728" />
              <circle cx="700" cy="70" r="34" fill="#e8eef8" />
              <circle cx="716" cy="60" r="30" fill="#0f1728" />
              <rect x="0" y="300" width="800" height="80" fill="#1f2c45" />
              <g stroke="#e8eef8" strokeWidth="5" opacity=".7">
                <path d="M40 160 V290 M140 160 V290 M240 160 V290 M340 160 V290 M440 160 V290 M540 160 V290 M640 160 V290 M740 160 V290" />
              </g>
              <rect x="440" y="190" width="100" height="70" rx="12" fill="#4fc3f7" opacity=".8" />
            </svg>
          </div>
          <span className="k">21:00</span>
          <span className="t">
            <span className="zh">只看到一個 Snapshot</span>
            <span className="en">Just one Snapshot</span>
          </span>
        </div>
        <Step>
          <div className="icard show is-focus">
            <div className="ph">
              <svg viewBox="0 0 800 380" preserveAspectRatio="xMidYMid slice">
                <rect width="800" height="380" fill="#dce9f5" />
                <circle cx="700" cy="70" r="40" fill="#f5a524" />
                <rect x="0" y="300" width="800" height="80" fill="#9fb0c6" />
                <g stroke="#171b24" strokeWidth="5" opacity=".5">
                  <path d="M40 160 V290 M140 160 V290 M240 160 V290 M340 160 V290 M440 160 V290 M540 160 V290 M640 160 V290 M740 160 V290" />
                </g>
                <g fill="#f05a47">
                  <rect x="40" y="190" width="100" height="70" rx="12" />
                  <rect x="140" y="190" width="100" height="70" rx="12" fill="#2f6fe4" />
                  <rect x="240" y="190" width="100" height="70" rx="12" />
                  <rect x="340" y="190" width="100" height="70" rx="12" fill="#171b24" />
                  <rect x="440" y="190" width="100" height="70" rx="12" fill="#4fc3f7" />
                  <rect x="540" y="190" width="100" height="70" rx="12" fill="#2f6fe4" />
                  <rect x="640" y="190" width="100" height="70" rx="12" />
                </g>
              </svg>
            </div>
            <span className="k">09:00</span>
            <span className="t">
              <span className="zh">上班時間，整排停滿</span>
              <span className="en">Work hours: the whole row is full</span>
            </span>
          </div>
        </Step>
      </Steps>
    </div>
    <Steps>
      <Step>
        <div className="chips" style={{ marginTop: '24px', justifyContent: 'center' }}>
          <span className="chip">
            <span className="zh">時段 hour</span>
            <span className="en">Hour</span>
          </span>
          <span className="chip">
            <span className="zh">平日／假日</span>
            <span className="en">Weekday / weekend</span>
          </span>
          <span className="chip">
            <span className="zh">季節</span>
            <span className="en">Season</span>
          </span>
          <span className="chip">
            <span className="zh">長期變化</span>
            <span className="en">Long-term change</span>
          </span>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// See → Explain loop (7 moves)
const S3Loop: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={3} />
    <p className="kicker">Visualization as Thinking</p>
    <h2>
      <span className="zh">一個可以反覆使用的探索循環</span>
      <span className="en">An exploration loop you can reuse</span>
    </h2>
    <div className="fig grow">
      <svg viewBox="0 0 1728 660">
        <ellipse cx="864" cy="335" rx="520" ry="265" className="f-none s-line w6" />
        <ellipse cx="864" cy="335" rx="520" ry="265" className="f-none s-blue w3 flowline" />
        <rect x="714" y="14" width="300" height="112" rx="56" className="f-blue" />
        <text x="864" y="66" fontSize="38" textAnchor="middle" className="b t-white">
          See
        </text>
        <text x="864" y="106" fontSize="28" textAnchor="middle" className="t-white zh">
          看見分布
        </text>
        <text x="864" y="106" fontSize="26" textAnchor="middle" className="t-white en">
          distribution
        </text>
        <text x="1034" y="80" fontSize="24" textAnchor="start" className="b t-orange zh">
          例：工廠清單示範
        </text>
        <text x="1034" y="80" fontSize="22" textAnchor="start" className="b t-orange en">
          e.g. the factory checklist
        </text>
      </svg>
      <Steps>
        {(
          [
            [1270, 170, 'Compare', '建立比較', 'a baseline', '例：事故要比較基準', 'e.g. accidents need a baseline'],
            [
              1371,
              394,
              'Relate',
              '看見關聯',
              'the links',
              '例：航跡 × 雷擊、水源疊圖',
              'e.g. flights × lightning, water overlays',
            ],
            [
              1090,
              574,
              'Question',
              '產生問題',
              'new questions',
              '例：還欠什麼證據？',
              'e.g. what evidence is missing?',
            ],
            [
              638,
              574,
              'Hypothesize',
              '提出可能解釋',
              'explanations',
              '例：飛機在避開對流？',
              'e.g. planes avoiding convection?',
            ],
            [357, 394, 'Validate', '找更多證據', 'more evidence', '例：空白區先查證', 'e.g. verify the gaps first'],
          ] as const
        ).map(([x, y, en, zh, sub, exZh, exEn]) => (
          <Step key={en}>
            <svg viewBox="0 0 1728 660" style={{ position: 'absolute', inset: 0 }}>
              <rect x={x - 150} y={y - 56} width="300" height="112" rx="56" className="f-paper s-blue w4" />
              <text x={x} y={y - 4} fontSize="38" textAnchor="middle" className="b t-blue">
                {en}
              </text>
              <text x={x} y={y + 36} fontSize="28" textAnchor="middle" className="t-soft zh">
                {zh}
              </text>
              <text x={x} y={y + 36} fontSize="26" textAnchor="middle" className="t-soft en">
                {sub}
              </text>
              <text
                x={x}
                y={y + 92}
                fontSize="24"
                textAnchor="middle"
                className="b t-orange zh"
                style={{ paintOrder: 'stroke', stroke: 'var(--paper)', strokeWidth: 8 }}
              >
                {exZh}
              </text>
              <text
                x={x}
                y={y + 92}
                fontSize="22"
                textAnchor="middle"
                className="b t-orange en"
                style={{ paintOrder: 'stroke', stroke: 'var(--paper)', strokeWidth: 8 }}
              >
                {exEn}
              </text>
            </svg>
          </Step>
        ))}
        <Step>
          <svg viewBox="0 0 1728 660" style={{ position: 'absolute', inset: 0 }}>
            <rect x="307" y="114" width="300" height="112" rx="56" className="f-orange" />
            <text x="457" y="166" fontSize="38" textAnchor="middle" className="b t-white">
              Explain
            </text>
            <text x="457" y="206" fontSize="28" textAnchor="middle" className="t-white zh">
              最後才是溝通
            </text>
            <text x="457" y="206" fontSize="26" textAnchor="middle" className="t-white en">
              communicate last
            </text>
          </svg>
        </Step>
      </Steps>
    </div>
  </Frame>
);

// A map is where questions begin
const S3End: Page = () => (
  <Frame cls="slide l-statement">
    <Spine now={3} />
    <blockquote>
      <span className="zh">
        地圖不是分析的終點，
        <br />
        而是<span className="hl">新問題開始的地方</span>。
      </span>
      <span className="en">
        A map is not the end of an analysis.
        <br />
        It is <span className="hl">where new questions begin</span>.
      </span>
    </blockquote>
    <p className="source">
      <span className="zh">下一章 → Pattern 什麼時候才算證據？</span>
      <span className="en">Next → When does a Pattern count as evidence?</span>
    </p>
  </Frame>
);

// 04 Pattern→Insight
const P36: Page = () => (
  <Frame cls="slide l-section">
    <Spine now={4} /> <div className="num">04</div>{' '}
    <div>
      {' '}
      <div className="question">
        <span className="zh">
          看到 Pattern，
          <br />
          然後呢？
        </span>
        <span className="en">
          We see a Pattern.
          <br />
          Now what?
        </span>
      </div>{' '}
      <div className="sub">Pattern ≠ Explanation · Association ≠ Causation</div>{' '}
      <div className="time">105–125 min · From Pattern to Insight</div>{' '}
    </div>{' '}
  </Frame>
);

// Insights have different depths
const S4Depth: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={4} />
    <p className="kicker">Insights have different depths</p>
    <h2>
      <span className="zh">不同層次的 Insight，都可能有價值</span>
      <span className="en">Insights at different depths can all be valuable</span>
    </h2>
    <div className="qemd is-wide grow">
      <Steps>
        {(
          [
            [
              'Describe',
              'var(--blue)',
              '上游有潛在污染源',
              'Potential pollution sources exist upstream',
              '→ 盤點與比對',
              '→ inventory & compare',
            ],
            [
              'Relate',
              'var(--blue)',
              '部分污染源與取水口有水文連通',
              'Some sources drain toward an intake',
              '→ 縮小範圍',
              '→ narrow the scope',
            ],
            [
              'Hypothesize',
              'var(--cyan)',
              '特定排放可能是需要調查的風險因素',
              'A specific discharge may be a risk factor worth investigating',
              '→ 提出監測／查核假設',
              '→ propose monitoring / inspection hypotheses',
            ],
            [
              'Validate & Act',
              'var(--orange)',
              '有足夠證據辨識優先關注對象',
              'Enough evidence to name priority targets',
              '→ 相稱的調查或改善行動',
              '→ proportionate investigation or improvement',
            ],
          ] as const
        ).map(([lv, c, zh, en, nzh, nen], i) =>
          i === 0 ? (
            <div key={lv} style={{ borderLeftColor: c, gridTemplateColumns: '330px 1fr 500px' }}>
              <b style={{ color: c }}>{lv}</b>
              <span className="ask">
                <span className="zh">{zh}</span>
                <span className="en">{en}</span>
              </span>
              <span className="ex">
                <span className="zh">{nzh}</span>
                <span className="en">{nen}</span>
              </span>
            </div>
          ) : (
            <Step key={lv}>
              <div style={{ borderLeftColor: c, gridTemplateColumns: '330px 1fr 500px' }}>
                <b style={{ color: c }}>{lv}</b>
                <span className="ask">
                  <span className="zh">{zh}</span>
                  <span className="en">{en}</span>
                </span>
                <span className="ex">
                  <span className="zh">{nzh}</span>
                  <span className="en">{nen}</span>
                </span>
              </div>
            </Step>
          ),
        )}
      </Steps>
    </div>
    <Steps>
      <Step>
        <div className="takeaway">
          <span className="zh">目的決定我們要走多遠。</span>
          <span className="en">The purpose determines how far we need to go.</span>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// Actionability is purpose-dependent
const S4Purpose: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={4} />
    <p className="kicker">Different goals, different evidence thresholds</p>
    <h2>
      <span className="zh">目的不同，需要的證據門檻也不同</span>
      <span className="en">Different purposes, different evidence thresholds</span>
    </h2>
    <div className="aitab grow" style={{ gridTemplateColumns: '360px 1fr 1fr' }}>
      <span className="hd">
        <span className="zh">目的</span>
        <span className="en">GOAL</span>
      </span>
      <span className="hd">
        <span className="zh">可能適合的成果</span>
        <span className="en">FITTING OUTPUT</span>
      </span>
      <span className="hd">
        <span className="zh">行動</span>
        <span className="en">ACTION</span>
      </span>
      {(
        [
          [
            '開放資料盤點',
            'Open-data inventory',
            '分布、缺口、資料覆蓋',
            'Distribution, gaps, coverage',
            '整理與公開',
            'Organize & publish',
          ],
          [
            '探索性研究',
            'Exploratory research',
            '可疑 Pattern、候選假設',
            'Suspicious Patterns, candidate hypotheses',
            '追加資料與調查',
            'More data & investigation',
          ],
          [
            '風險預警',
            'Risk early-warning',
            '有依據的優先關注區域',
            'Evidence-based priority areas',
            '加密監測與現場查核',
            'Denser monitoring, site checks',
          ],
          [
            '實際治理決策',
            'Policy decisions',
            '經驗證、可比較、評估過風險的方案',
            'Validated, comparable, risk-assessed options',
            '執行、監測成效、回饋',
            'Implement, monitor results, feed back',
          ],
        ] as const
      ).map(([gz, ge, oz, oe, az, ae], i) => (
        <Fragment key={gz}>
          <span className="dim" style={i === 3 ? { color: 'var(--orange)' } : undefined}>
            <span className="zh">{gz}</span>
            <span className="en">{ge}</span>
          </span>
          <span>
            <span className="zh">{oz}</span>
            <span className="en">{oe}</span>
          </span>
          <span>
            <span className="zh">{az}</span>
            <span className="en">{ae}</span>
          </span>
        </Fragment>
      ))}
    </div>
    <div className="takeaway">
      <span className="zh">Action 可以是「知道下一步要查什麼」，不一定是立刻動工。</span>
      <span className="en">Action can be “knowing what to check next,” not breaking ground.</span>
    </div>
  </Frame>
);

// Association is not Causation
const S4Assoc: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={4} />
    <p className="kicker">Association ≠ Causation</p>
    <h2>
      <span className="zh">看到關係，還不是知道原因</span>
      <span className="en">Seeing a relationship is not knowing the cause</span>
    </h2>
    <div className="qemd is-wide grow">
      <Steps>
        <div style={{ borderLeftColor: 'var(--blue)' }}>
          <b className="t-blue">Pattern</b>
          <span className="ask">
            <span className="zh">看到什麼</span>
            <span className="en">What we see</span>
          </span>
          <span className="ex">
            <span className="zh">某些取水口上游有污染源</span>
            <span className="en">Some intakes have pollution sources upstream</span>
          </span>
        </div>
        <Step>
          <div style={{ borderLeftColor: 'var(--blue)' }}>
            <b className="t-blue">Association</b>
            <span className="ask">
              <span className="zh">一起出現</span>
              <span className="en">Co-occur</span>
            </span>
            <span className="ex">
              <span className="zh">水質變化與上游活動，在時間／空間上共同出現</span>
              <span className="en">Quality changes co-occur with upstream activity (time/space)</span>
            </span>
          </div>
        </Step>
        <Step>
          <div style={{ borderLeftColor: 'var(--cyan)' }}>
            <b className="t-cyan">Mechanism</b>
            <span className="ask">
              <span className="zh">怎麼傳過去</span>
              <span className="en">How it travels</span>
            </span>
            <span className="ex">
              <span className="zh">可能經由水流傳輸；要看排放與水文條件</span>
              <span className="en">Possibly carried by flow — depends on discharge and hydrology</span>
            </span>
          </div>
        </Step>
        <Step>
          <div style={{ borderLeftColor: 'var(--orange)', borderStyle: 'dashed' }}>
            <b className="t-orange">Causal Claim</b>
            <span className="ask">
              <span className="zh">是它造成的</span>
              <span className="en">It caused this</span>
            </span>
            <span className="ex">
              <span className="zh">「某污染源造成這次水質異常」需要更嚴格的證據</span>
              <span className="en">“Source X caused this anomaly” needs stricter evidence</span>
            </span>
          </div>
        </Step>
      </Steps>
    </div>
    <Steps>
      <Step>
        <div className="takeaway">
          <span className="zh">地圖能帶出假設，但光靠它證明不了原因。</span>
          <span className="en">A map can suggest hypotheses, but on its own it cannot prove a cause.</span>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// Confounding
const S4Confound: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={4} />
    <p className="kicker">
      Confounding · <span className="zh">混淆變數</span>
      <span className="en">a third factor</span>
    </p>
    <h2>
      <span className="zh">第三個因素，可能改變解釋</span>
      <span className="en">A third factor can change the explanation</span>
    </h2>
    <div className="fig grow">
      <span className="fig-tag">
        <span className="zh">示意 · Hypothetical illustration</span>
        <span className="en">Hypothetical illustration</span>
      </span>
      <svg viewBox="0 0 1728 600">
        <defs>
          <marker id="s4a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" className="f-ink" />
          </marker>
        </defs>
        <rect x="150" y="400" width="460" height="150" rx="12" className="f-blue" />
        <text x="380" y="466" fontSize="40" textAnchor="middle" className="b t-white zh">
          排放口觀測負荷
        </text>
        <text x="380" y="466" fontSize="38" textAnchor="middle" className="b t-white en">
          Outfall load
        </text>
        <text x="380" y="516" fontSize="30" textAnchor="middle" className="t-white">
          A
        </text>
        <rect x="1118" y="400" width="460" height="150" rx="12" className="f-blue" />
        <text x="1348" y="466" fontSize="40" textAnchor="middle" className="b t-white zh">
          下游水質指標
        </text>
        <text x="1348" y="466" fontSize="38" textAnchor="middle" className="b t-white en">
          Downstream quality
        </text>
        <text x="1348" y="516" fontSize="30" textAnchor="middle" className="t-white">
          B
        </text>
        <path d="M630 475 H1098" className="s-mute w4 dash" />
        <text x="864" y="455" fontSize="32" textAnchor="middle" className="t-soft zh">
          ··· 表面相關 ···
        </text>
        <text x="864" y="455" fontSize="30" textAnchor="middle" className="t-soft en">
          ··· apparent link ···
        </text>
      </svg>
      <Steps>
        <Step>
          <svg viewBox="0 0 1728 600" style={{ position: 'absolute', inset: 0 }}>
            <rect x="634" y="20" width="460" height="130" rx="65" className="f-orange" />
            <text x="864" y="82" fontSize="42" textAnchor="middle" className="b t-white zh">
              強降雨
            </text>
            <text x="864" y="82" fontSize="40" textAnchor="middle" className="b t-white en">
              Heavy rain
            </text>
            <text x="864" y="124" fontSize="26" textAnchor="middle" className="t-white zh">
              共同因素
            </text>
            <text x="864" y="124" fontSize="26" textAnchor="middle" className="t-white en">
              common factor
            </text>
            <path d="M720 150 L450 392" className="s-ink w4" markerEnd="url(#s4a)" />
            <path d="M1008 150 L1278 392" className="s-ink w4" markerEnd="url(#s4a)" />
            <text x="540" y="260" fontSize="30" textAnchor="end" className="t-soft zh">
              影響放流水量／負荷
            </text>
            <text x="540" y="260" fontSize="28" textAnchor="end" className="t-soft en">
              affects outflow / load
            </text>
            <text x="1188" y="260" fontSize="30" className="t-soft zh">
              增加地表逕流
            </text>
            <text x="1188" y="260" fontSize="28" className="t-soft en">
              adds surface runoff
            </text>
          </svg>
        </Step>
      </Steps>
    </div>
    <Steps>
      <Step>
        <div className="takeaway">
          <span className="zh">如果分組比較降雨條件，原本的關係還存在嗎？</span>
          <span className="en">If we compare by rainfall condition, does the original link still hold?</span>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// Three questions before claiming causality
const S4Three: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={4} />
    <p className="kicker">Before saying "A caused B"…</p>
    <h2>
      <span className="zh">說「A 造成 B」之前，先確認三件事</span>
      <span className="en">Three questions before claiming causality</span>
    </h2>
    <div className="qstair grow">
      <Steps>
        <div>
          <b>1</b>
          <span>
            <span className="zh">有沒有其他因素，也能解釋結果？</span>
            <span className="en">Could other factors also explain the result?</span>
          </span>
          <small>ALTERNATIVES</small>
        </div>
        <Step>
          <div>
            <b>2</b>
            <span>
              <span className="zh">時間先後、傳播路徑合理嗎？</span>
              <span className="en">Are the timing and transmission path plausible?</span>
            </span>
            <small>TEMPORAL &amp; PATH</small>
          </div>
        </Step>
        <Step>
          <div>
            <b className="is-hot">3</b>
            <span>
              <span className="zh">有沒有獨立證據支持或推翻？</span>
              <span className="en">Is there independent evidence for or against?</span>
            </span>
            <small>INDEPENDENT EVIDENCE</small>
          </div>
        </Step>
      </Steps>
    </div>
    <Steps>
      <Step>
        <div className="l-two" style={{ gap: '32px', marginTop: '24px' }}>
          <div className="card is-good" style={{ padding: '24px 32px', fontSize: '38px', fontWeight: 800 }}>
            ✓ <span className="zh">可先說：「這是值得驗證的假設。」</span>
            <span className="en">OK to say: “A hypothesis worth testing.”</span>
          </div>
          <div className="card is-bad" style={{ padding: '24px 32px', fontSize: '38px', fontWeight: 800 }}>
            ✗ <span className="zh">先不要說：「已經證明是它造成的。」</span>
            <span className="en">Not yet: “Proven to be the cause.”</span>
          </div>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// The stronger the claim, the stronger the evidence
const S4Claim: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={4} />
    <p className="kicker">Claim ↔ Evidence</p>
    <h2>
      <span className="zh">主張越強，需要的證據越多</span>
      <span className="en">Stronger claims need more evidence</span>
    </h2>
    <div className="qemd grow" style={{ gap: '14px' }}>
      <Steps>
        {(
          [
            [
              '上游有潛在污染源',
              'Potential sources upstream',
              '位置、設施類別、資料範圍',
              'Location, facility type, data scope',
            ],
            [
              '可能與取水口有暴露關係',
              'Possible intake exposure',
              '水文連通、流向、污染物特性',
              'Connectivity, flow direction, pollutant traits',
            ],
            [
              '可能與某次水質異常有關',
              'Possibly linked to an anomaly',
              '時間對應、排放資訊、上下游監測、替代來源',
              'Timing, discharges, up/downstream monitors, other sources',
            ],
            [
              '值得優先調查',
              'Worth investigating first',
              '可能性、後果、監測缺口、不確定性',
              'Likelihood, consequence, monitoring gaps, uncertainty',
            ],
            [
              '某特定來源造成某次事件',
              'Source X caused the event',
              '直接的來源追查與完整證據鏈；不能只靠疊圖',
              'Direct tracing, a full evidence chain — not just overlays',
            ],
          ] as const
        ).map(([cz, ce, ez, ee], i) => {
          const row = (
            <div
              style={{
                gridTemplateColumns: '560px 1fr',
                marginLeft: `${i * 36}px`,
                borderLeftColor: i === 4 ? 'var(--orange)' : 'var(--blue)',
                padding: '14px 30px',
              }}
            >
              <span className="ask" style={i === 4 ? { color: 'var(--orange)' } : undefined}>
                <span className="zh">{cz}</span>
                <span className="en">{ce}</span>
              </span>
              <span className="ex">
                <span className="zh">{ez}</span>
                <span className="en">{ee}</span>
              </span>
            </div>
          );
          return i === 0 ? <Fragment key={cz}>{row}</Fragment> : <Step key={cz}>{row}</Step>;
        })}
      </Steps>
    </div>
  </Frame>
);

// What public open data can—and cannot—tell us
const S4Open: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={4} />
    <p className="kicker">
      <span className="zh">主張階梯 · 公開資料撐得到哪一階？</span>
      <span className="en">Claim ladder · how high can open data go?</span>
    </p>
    <h2>
      <span className="zh">公開資料告訴我們去哪查，不一定能確認發生什麼</span>
      <span className="en">Open data shows where to look, not what happened</span>
    </h2>
    <div className="l-two grow" style={{ gap: '48px' }}>
      <div className="review">
        <span className="tag" style={{ alignSelf: 'flex-start' }}>
          <span className="zh">撐得到：上游有潛在污染源 → 值得優先調查</span>
          <span className="en">REACHES: upstream sources → investigate first</span>
        </span>
        {(
          [
            ['取水口與保護區位置', 'Intake and protection-zone locations'],
            ['河川／流域的可能連通', 'Possible river / basin connectivity'],
            ['列管來源與部分申報紀錄', 'Regulated sources and some filings'],
            ['水質測站與時序變化', 'Water-quality stations and time series'],
          ] as const
        ).map(([zh, en]) => (
          <div key={zh} style={{ borderLeftColor: 'var(--blue)', padding: '18px 28px' }}>
            <span className="t">
              <span className="zh">{zh}</span>
              <span className="en">{en}</span>
            </span>
          </div>
        ))}
      </div>
      <Steps>
        <Step>
          <div className="review">
            <span className="tag is-hypothesis" style={{ alignSelf: 'flex-start' }}>
              <span className="zh">撐不到：某來源造成某次事件</span>
              <span className="en">CANNOT REACH: a source caused an event</span>
            </span>
            {(
              [
                ['當時真的有污染物進入河川嗎？', 'Did a pollutant really enter the river at the time?'],
                ['污染有到達特定取水口嗎？', 'Did it reach a specific intake?'],
                ['異常是特定來源造成的嗎？', 'Was the anomaly caused by a specific source?'],
              ] as const
            ).map(([zh, en]) => (
              <div key={zh} style={{ borderLeftColor: 'var(--orange)', borderStyle: 'dashed', padding: '18px 28px' }}>
                <span className="t">
                  <span className="zh">{zh}</span>
                  <span className="en">{en}</span>
                </span>
              </div>
            ))}
          </div>
        </Step>
      </Steps>
    </div>
  </Frame>
);

// Observation → Interpretation → Recommendation
const S4ORR: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={4} />
    <p className="kicker">
      <span className="zh">把能說的話，分成三句：觀察 → 推論 → 建議</span>
      <span className="en">Split what we can say into three: observation → inference → recommendation</span>
    </p>
    <h2>
      <span className="zh">同一張圖，三種不同性質的陳述</span>
      <span className="en">One map, three kinds of statements</span>
    </h2>
    <div className="act3 grow">
      <Steps>
        <div>
          <b>
            <span className="zh">觀察</span>
            <span className="en">Observation</span>
            <br />
            <small className="t-mute">
              <span className="zh">資料顯示…</span>
              <span className="en">Data shows…</span>
            </small>
          </b>
          <span className="q">
            <span className="zh">「某些取水口可能的上游集水範圍內，分布著列管的潛在污染源。」</span>
            <span className="en">
              "Registered potential sources lie within the likely upstream catchment of some intakes."
            </span>
          </span>
        </div>
        <Step>
          <i>↓</i>
          <div>
            <b className="t-blue">
              <span className="zh">推論</span>
              <span className="en">Inference</span>
              <br />
              <small className="t-mute">
                <span className="zh">這可能表示…</span>
                <span className="en">This may suggest…</span>
              </small>
            </b>
            <span className="q">
              <span className="zh">「若具備水文傳輸與污染物釋放條件，可能存在值得評估的暴露風險。」</span>
              <span className="en">
                "If hydrologic transport and pollutant release occur, there may be an exposure risk worth assessing."
              </span>
            </span>
          </div>
        </Step>
        <Step>
          <i>↓</i>
          <div className="is-focus">
            <b className="t-orange">
              <span className="zh">建議</span>
              <span className="en">Recommendation</span>
              <br />
              <small className="t-mute">
                <span className="zh">所以下一步…</span>
                <span className="en">So the next step…</span>
              </small>
            </b>
            <span className="q">
              <span className="zh">「優先檢查監測覆蓋、申報資訊，必要時現場採樣或跨機關查核。」</span>
              <span className="en">
                "First check monitoring coverage and filings; if needed, sample on site or run cross-agency checks."
              </span>
            </span>
          </div>
        </Step>
      </Steps>
    </div>
    <Steps>
      <Step>
        <div className="takeaway">
          <span className="zh">推論很有價值，但要誠實標示它是推論。</span>
          <span className="en">Inference is valuable, but label it honestly as inference.</span>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// One case, different levels of action
const S4Case: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={4} />
    <p className="kicker">
      <span className="zh">三句話放回水源案例</span>
      <span className="en">The three sentences, applied to the water case</span>
    </p>
    <h2>
      <span className="zh">同一個水源案例，從地圖走到下一步</span>
      <span className="en">One water case, from map to next action</span>
    </h2>
    <div className="grow" style={{ display: 'grid', gridTemplateColumns: '720px 1fr', gap: '48px', minHeight: 0 }}>
      <div className="ph" style={{ position: 'relative', height: '100%' }}>
        <img
          src={imgPosterShimen}
          alt=""
          style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px' }}
        />
        <span
          className="fig-tag"
          style={{ top: '16px', right: '16px', background: 'rgba(11,18,32,.7)', color: '#fff' }}
        >
          <span className="zh">Part 3 水源地圖 · 教學示意</span>
          <span className="en">Part 3 water map · illustrative</span>
        </span>
      </div>
      <div className="qemd" style={{ gap: '12px' }}>
        <Steps>
          {(
            [
              ['觀察 1', 'Observe 1', 'var(--blue)', '取水口在哪裡？', 'Where are the intakes?'],
              ['觀察 2', 'Observe 2', 'var(--blue)', '水如何連通？', 'How does water connect?'],
              ['觀察 3', 'Observe 3', 'var(--blue)', '上游有哪些暴露來源？', 'Which sources lie upstream?'],
              ['觀察 4', 'Observe 4', 'var(--blue)', '異常、先後與證據缺口？', 'Anomalies, sequence, gaps?'],
              ['推論', 'Infer', 'var(--cyan)', '哪些區域值得優先調查？', 'Which areas to investigate first?'],
              ['建議', 'Recommend', 'var(--orange)', '追加監測、查核、採樣', 'Monitor, inspect, sample'],
            ] as const
          ).map(([kz, ke, c, zh, en], i) => {
            const row = (
              <div style={{ gridTemplateColumns: '210px 1fr', borderLeftColor: c, padding: '12px 26px' }}>
                <b style={{ color: c, fontSize: '32px' }}>
                  <span className="zh">{kz}</span>
                  <span className="en">{ke}</span>
                </b>
                <span className="ask">
                  <span className="zh">{zh}</span>
                  <span className="en">{en}</span>
                </span>
              </div>
            );
            return i === 0 ? <Fragment key={kz}>{row}</Fragment> : <Step key={kz}>{row}</Step>;
          })}
        </Steps>
      </div>
    </div>
    <Steps>
      <Step>
        <div className="takeaway">
          <span className="zh">足以啟動調查的證據，不等於足以指控的證據。</span>
          <span className="en">Enough evidence for an investigation is not enough for an accusation.</span>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// A five-question checklist before publishing
const S4Check: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={4} />
    <p className="kicker">
      <span className="zh">整章收斂成五題</span>
      <span className="en">The whole chapter in five questions</span>
    </p>
    <h2>
      <span className="zh">發表 Insight 前，問自己五題</span>
      <span className="en">Five questions before publishing an Insight</span>
    </h2>
    <div className="qstair grow" style={{ gap: '20px' }}>
      <Steps>
        {(
          [
            ['我觀察到什麼？', 'What did I observe?', '三句話 · 觀察', 'Observe'],
            ['我推論了什麼？', 'What did I infer?', '三句話 · 推論', 'Infer'],
            ['還有什麼能解釋它？', 'What else could explain it?', '先確認三件事', 'Three checks'],
            ['還缺哪些證據？', 'What evidence is missing?', '主張階梯', 'Claim ladder'],
            ['現在能做什麼相稱的行動？', 'What proportionate action can I take now?', '三句話 · 建議', 'Recommend'],
          ] as const
        ).map(([zh, en, kz, ke], i) => {
          const row = (
            <div>
              <b className={i === 4 ? 'is-hot' : undefined}>{i + 1}</b>
              <span>
                <span className="zh">{zh}</span>
                <span className="en">{en}</span>
              </span>
              <small>
                <span className="zh">{kz}</span>
                <span className="en">{ke}</span>
              </small>
            </div>
          );
          return i === 0 ? <Fragment key={kz}>{row}</Fragment> : <Step key={kz}>{row}</Step>;
        })}
      </Steps>
    </div>
    <div className="takeaway">
      <span className="zh">具體說清楚：哪些已知、哪些是推論、哪些仍未知。</span>
      <span className="en">Be specific about what is known, inferred, and still unknown.</span>
    </div>
  </Frame>
);

// From Insight to Dynamic Systems
const S4End: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={4} />
    <p className="kicker">
      <span className="zh">回到本章開頭的五個層次</span>
      <span className="en">Back to the five depths from the start</span>
    </p>
    <h2>
      <span className="zh">好的 Insight，告訴我們下一步該查什麼、做什麼</span>
      <span className="en">A good Insight says what to check and do next</span>
    </h2>
    <div className="chain is-tight" style={{ marginTop: '56px' }}>
      <div className="node">Describe</div>
      <div className="flow"></div>
      <div className="node">Relate</div>
      <div className="flow"></div>
      <div className="node">Hypothesize</div>
      <div className="flow"></div>
      <div className="node">Validate</div>
      <div className="flow is-risk"></div>
      <div className="node is-focus">
        Act<small>/ Simulate</small>
      </div>
    </div>
    <Steps>
      <Step>
        <p className="lead" style={{ marginTop: '96px', fontSize: '56px' }}>
          <span className="zh">
            但城市<span className="hl">不會靜止不動</span>。
          </span>
          <span className="en">
            But cities <span className="hl">do not stand still</span>.
          </span>
        </p>
        <p className="lead" style={{ fontSize: '40px' }}>
          <span className="zh">下一章 → Dynamic Visualization Framework：What is changing?</span>
          <span className="en">Next → Dynamic Visualization Framework: What is changing?</span>
        </p>
      </Step>
    </Steps>
  </Frame>
);

// 05 Dynamic
const P43: Page = () => (
  <Frame cls="slide l-section">
    <Spine now={5} /> <div className="num">05</div>{' '}
    <div>
      {' '}
      <div className="question">
        <span className="zh">
          城市裡，
          <br />
          到底什麼在變？
        </span>
        <span className="en">
          What is actually
          <br />
          changing in the city?
        </span>
      </div>{' '}
      <div className="sub">Change in the system, not movement on the screen.</div>{' '}
      <div className="time">125–145 min · Dynamic Visualization Framework</div>{' '}
    </div>{' '}
  </Frame>
);

// Four Lenses of Urban Dynamics
const S5Lenses: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={5} />
    <p className="kicker">Four lenses of urban dynamics</p>
    <h2>
      <span className="zh">拿到題目，先問：你要看哪一種變化？</span>
      <span className="en">First ask: which kind of change?</span>
    </h2>
    <div className="grid-4 grow">
      <Steps>
        <div className="icard">
          <svg viewBox="0 0 250 200">
            <rect x="30" y="50" width="100" height="110" rx="6" className="f-paper2 s-ink w3" />
            <rect x="120" y="30" width="100" height="110" rx="6" className="f-paper s-ink w3" />
            <circle cx="150" cy="70" r="10" className="f-red" />
            <circle cx="190" cy="105" r="10" className="f-lime" />
            <circle cx="70" cy="100" r="10" className="f-blue" />
          </svg>
          <span className="k">01</span>
          <span className="t">Change</span>
          <span className="d">
            <span className="zh">什麼增加、減少或消失？</span>
            <span className="en">What grew, shrank or vanished?</span>
          </span>
        </div>
        <Step>
          <div className="icard">
            <svg viewBox="0 0 250 200">
              <circle cx="50" cy="100" r="16" className="f-blue" />
              <circle cx="200" cy="50" r="14" className="f-blue" />
              <circle cx="200" cy="150" r="14" className="f-blue" />
              <path
                d="M68 95 C120 70 150 55 184 52 M68 105 C120 130 150 145 184 148"
                className="f-none s-cyan w6 flowline"
              />
            </svg>
            <span className="k">02</span>
            <span className="t">Flow</span>
            <span className="d">
              <span className="zh">人、車、水、物資往哪裡移動？</span>
              <span className="en">Where do people, goods and water move?</span>
            </span>
          </div>
        </Step>
        <Step>
          <div className="icard">
            <svg viewBox="0 0 250 200">
              <g className="f-none s-mute w3">
                <path d="M40 100 H210 M125 30 V170" />
              </g>
              <circle cx="125" cy="100" r="16" className="f-orange" />
              <circle cx="125" cy="100" r="40" className="f-none s-orange w3" />
              <circle cx="125" cy="100" r="66" className="f-none s-orange w2 dash" />
            </svg>
            <span className="k">03</span>
            <span className="t">Propagation</span>
            <span className="d">
              <span className="zh">影響如何跨越位置與時間傳遞？</span>
              <span className="en">How does an impact spread in space and time?</span>
            </span>
          </div>
        </Step>
        <Step>
          <div className="icard is-focus">
            <svg viewBox="0 0 250 200">
              <path d="M30 100 H110" className="s-ink w4" />
              <path
                d="M110 100 C150 100 160 50 220 45 M110 100 C150 100 160 150 220 155"
                className="f-none s-orange w4"
              />
              <circle cx="110" cy="100" r="10" className="f-orange" />
            </svg>
            <span className="k">04</span>
            <span className="t">Scenario → Simulation</span>
            <span className="d">
              <span className="zh">改變條件後，系統如何反應？</span>
              <span className="en">Change conditions: how does the system respond?</span>
            </span>
          </div>
        </Step>
      </Steps>
    </div>
    <p className="lead" style={{ fontSize: '32px', marginTop: '24px' }}>
      <span className="zh">Snapshot 與 State 是觀察的基礎；四種角度常常同時出現在同一個研究裡。</span>
      <span className="en">Snapshot and State underpin observation; one study often uses all four lenses.</span>
    </p>
  </Frame>
);

// CHANGE — What has changed?
const S5Change: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={5} />
    <p className="kicker">Lens 01 · Change</p>
    <h2>
      <span className="zh">Change：什麼增加、減少、出現或消失？</span>
      <span className="en">Change: what grew, shrank, appeared or vanished?</span>
    </h2>
    <div className="grow" style={{ display: 'grid', gridTemplateColumns: '1.25fr 1fr', gap: '48px', minHeight: 0 }}>
      <Clip
        src={vTreesDiff}
        poster={vTreesDiffPoster}
        tag={
          <>
            <span className="zh">Pulse 錄影 · 行道樹兩期比對 · 紅＝名冊消失</span>
            <span className="en">Pulse recording · two-period tree registry · red = dropped</span>
          </>
        }
      />
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '20px' }}>
        <div className="review">
          {(
            [
              ['行道樹：名冊年度對照', 'Street trees: registry year vs year'],
              ['水庫蓄水：季節之間', 'Reservoir storage: season to season'],
              ['人口／POI：長期移動', 'Population / POI: long-term shifts'],
            ] as const
          ).map(([zh, en]) => (
            <div key={zh} style={{ borderLeftColor: 'var(--blue)', padding: '16px 26px' }}>
              <span className="t">
                <span className="zh">{zh}</span>
                <span className="en">{en}</span>
              </span>
            </div>
          ))}
        </div>
        <Steps>
          <Step>
            <div className="chips">
              <span className="chip">Before / After</span>
              <span className="chip">Change Map</span>
              <span className="chip">Time Series</span>
              <span className="chip">Small Multiples</span>
            </div>
          </Step>
        </Steps>
      </div>
    </div>
  </Frame>
);

// FLOW — Where does it move?
const S5Flow: Page = () => (
  <Frame cls="slide is-col is-night">
    <Spine now={5} />
    <p className="kicker">Lens 02 · Flow</p>
    <h2>
      <span className="zh">Flow：移動本身就透露路線、方向、順序與集中</span>
      <span className="en">Flow: movement itself reveals routes, direction, sequence, concentration</span>
    </h2>
    <div className="grow" style={{ display: 'grid', gridTemplateColumns: '1.25fr 1fr', gap: '48px', minHeight: 0 }}>
      <div
        className="fig"
        style={{
          borderRadius: '8px',
          backgroundImage: `url(${imgPosterFlights})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <span className="fig-tag" style={{ zIndex: 1, top: '16px', right: '16px', background: 'rgba(11,18,32,.7)' }}>
          <span className="zh">航班回放 · 2026-08-06</span>
          <span className="en">Flight playback · 2026-08-06</span>
        </span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '20px' }}>
        <div className="review">
          {(
            [
              ['飛機進場與盤旋', 'Aircraft approach and holding'],
              ['公車路線、上下車', 'Bus routes, boarding & alighting'],
              ['河川輸送', 'River transport'],
            ] as const
          ).map(([zh, en]) => (
            <div key={zh} style={{ borderLeftColor: 'var(--cyan)', padding: '16px 26px' }}>
              <span className="t">
                <span className="zh">{zh}</span>
                <span className="en">{en}</span>
              </span>
            </div>
          ))}
        </div>
        <Steps>
          <Step>
            <div className="chips">
              <span className="chip">Trajectory</span>
              <span className="chip">Network Flow</span>
              <span className="chip">Playback</span>
              <span className="chip">OD / Flow Map</span>
            </div>
          </Step>
        </Steps>
      </div>
    </div>
  </Frame>
);

// PROPAGATION — How does the impact spread?
const S5Prop: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={5} />
    <p className="kicker">Lens 03 · Propagation</p>
    <h2>
      <span className="zh">Propagation：一個局部事件，變成整個系統的影響</span>
      <span className="en">Propagation: a local event goes system-wide</span>
    </h2>
    <div className="grow" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', minHeight: 0 }}>
      <Clip
        src={vFlood}
        poster={vFloodPoster}
        tag={
          <>
            <span className="zh">Pulse 錄影 · 降雨雷達 × 淹水警示</span>
            <span className="en">Pulse recording · rain radar × flood alerts</span>
          </>
        }
      />
      <div className="qemd">
        <Steps>
          {(
            [
              ['上游異常', 'Upstream anomaly', '水文連通', 'connectivity', '下游水質變化', 'Downstream quality change'],
              ['強降雨', 'Heavy rain', '排水負荷', 'drain load', '積水', 'Ponding'],
              ['橋梁封閉', 'Bridge closure', '改道', 'detour', '替代道路擁擠', 'Alt-route congestion'],
            ] as const
          ).map(([a, ae, m, me, b, be], i) => {
            const row = (
              <div
                style={{ gridTemplateColumns: '1fr 250px 1fr', padding: '16px 22px', borderLeftColor: 'var(--orange)' }}
              >
                <span className="ask">
                  <span className="zh">{a}</span>
                  <span className="en">{ae}</span>
                </span>
                <span className="ex" style={{ textAlign: 'center' }}>
                  → <span className="zh">{m}</span>
                  <span className="en">{me}</span> →
                </span>
                <span className="ask">
                  <span className="zh">{b}</span>
                  <span className="en">{be}</span>
                </span>
              </div>
            );
            return i === 0 ? <Fragment key={a}>{row}</Fragment> : <Step key={a}>{row}</Step>;
          })}
        </Steps>
      </div>
    </div>
    <Steps>
      <Step>
        <div className="chips is-hot" style={{ justifyContent: 'center' }}>
          <span className="chip">Path</span>
          <span className="chip">Delay</span>
          <span className="chip">Exposure</span>
          <span className="chip">Threshold</span>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// SCENARIO vs SIMULATION
const S5ScenSim: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={5} />
    <p className="kicker">Lens 04 · Scenario vs Simulation</p>
    <h2>
      <span className="zh">Scenario 問「如果」，Simulation 問「怎麼展開」</span>
      <span className="en">Scenario asks "what if"; simulation asks "how it unfolds"</span>
    </h2>
    <div className="l-two grow" style={{ gap: '48px' }}>
      <div className="col card is-bad" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <span className="tag">SCENARIO ANALYSIS</span>
        <h3 style={{ fontSize: '52px', margin: 0 }}>What if?</h3>
        <p className="lead" style={{ margin: 0 }}>
          <span className="zh">改變條件、比較結果。</span>
          <span className="en">Change a condition, compare outcomes.</span>
        </p>
        <p className="lead" style={{ margin: 0, fontSize: '34px' }}>
          <span className="zh">例：封閉橋梁 → 重新計算替代路徑</span>
          <span className="en">e.g. close a bridge → recompute alternative routes</span>
        </p>
      </div>
      <Steps>
        <Step>
          <div className="col card is-good" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <span className="tag is-hypothesis">DYNAMIC SIMULATION</span>
            <h3 style={{ fontSize: '52px', margin: 0 }}>How does it unfold?</h3>
            <p className="lead" style={{ margin: 0 }}>
              <span className="zh">加入機制與時間，推演反應如何逐步形成。</span>
              <span className="en">Add mechanisms and time; trace how responses build up.</span>
            </p>
            <p className="lead" style={{ margin: 0, fontSize: '34px' }}>
              <span className="zh">例：車流改道 → 排隊增加 → 容量受限 → 壅塞擴散</span>
              <span className="en">e.g. detour → queues → capacity limit → jams spread</span>
            </p>
          </div>
        </Step>
      </Steps>
    </div>
    <div className="takeaway">
      <span className="zh">路網最短路重算 ≠ 有容量限制的動態交通模擬。</span>
      <span className="en">Recomputing shortest paths ≠ capacity-constrained dynamic traffic simulation.</span>
    </div>
  </Frame>
);

// When animation helps — and when it hides information
const S5Anim: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={5} />
    <p className="kicker">When animation helps — and when it hides</p>
    <h2>
      <span className="zh">動畫能說清楚順序，也可能藏住資訊</span>
      <span className="en">Animation shows sequence — and can hide information</span>
    </h2>
    <div className="l-two grow" style={{ gap: '48px' }}>
      <div className="review">
        <span className="tag" style={{ alignSelf: 'flex-start' }}>
          <span className="zh">適合</span>
          <span className="en">GOOD FOR</span>
        </span>
        {(
          [
            ['事件的先後順序', 'The order of events'],
            ['路徑與移動過程', 'Paths and movement'],
            ['狀態逐步變化', 'States changing step by step'],
          ] as const
        ).map(([zh, en]) => (
          <div key={zh} style={{ borderLeftColor: 'var(--blue)', padding: '16px 26px' }}>
            <span className="t">
              <span className="zh">{zh}</span>
              <span className="en">{en}</span>
            </span>
          </div>
        ))}
      </div>
      <Steps>
        <Step>
          <div className="review">
            <span className="tag is-hypothesis" style={{ alignSelf: 'flex-start' }}>
              <span className="zh">要小心</span>
              <span className="en">WATCH OUT</span>
            </span>
            {(
              [
                ['移動物件太多，失去焦點', 'Too many moving objects; focus is lost'],
                ['不同時間難以直接比較', 'Hard to compare across times'],
                ['速度不對，事件被略過', 'Wrong speed; events get missed'],
                ['只有位置，沒有指標與背景', 'Positions only, no metric or context'],
              ] as const
            ).map(([zh, en]) => (
              <div key={zh} style={{ borderLeftColor: 'var(--orange)', borderStyle: 'dashed', padding: '16px 26px' }}>
                <span className="t">
                  <span className="zh">{zh}</span>
                  <span className="en">{en}</span>
                </span>
              </div>
            ))}
          </div>
        </Step>
      </Steps>
    </div>
    <Steps>
      <Step>
        <div className="chips" style={{ justifyContent: 'center' }}>
          <span className="chip">filter</span>
          <span className="chip">aggregation</span>
          <span className="chip">color / legend</span>
          <span className="chip">timeline</span>
          <span className="chip">pauses</span>
          <span className="chip">summary charts</span>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// 引子：以公車模擬來說
const S5BusAsk: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={5} />
    <p className="kicker">
      <span className="zh">以公車模擬來說</span>
      <span className="en">Take bus simulation as an example</span>
    </p>
    <h2>
      <span className="zh">題目：公車路網如何即時反應需求？</span>
      <span className="en">The question: how does a bus network respond to demand in real time?</span>
    </h2>
    <div className="ptour is-ask grow">
      <div className="pt-fig is-card fig" style={{ backgroundImage: `url(${imgBusCard})` }}>
        <span className="fig-tag">
          <span className="zh">本課挑戰題 #5</span>
          <span className="en">Course challenge #5</span>
        </span>
      </div>
      <div className="pt-list">
        <Steps>
          <Step>
            <div className="pt-item">
              <span className="k">
                <span className="zh">全部公車都畫上去</span>
                <span className="en">Draw every bus</span>
              </span>
              <span className="t">
                <span className="zh">每個點都在動，看不出哪裡擠</span>
                <span className="en">Every dot moves; crowding stays invisible</span>
              </span>
            </div>
          </Step>
          <Step>
            <div className="pt-item is-on">
              <span className="k">
                <span className="zh">模擬上下車＋容量</span>
                <span className="en">Simulate boarding + capacity</span>
              </span>
              <span className="t">
                <span className="zh">擁擠在哪一段形成，被看見</span>
                <span className="en">You can see where crowding forms</span>
              </span>
            </div>
          </Step>
        </Steps>
      </div>
    </div>
  </Frame>
);

// 公車擁擠模擬（滿版）
const S5BusFull: Page = () => (
  <Frame cls="slide is-night l-map">
    <Clip
      cls="fitw"
      src={vBusDash}
      poster={vBusDashPoster}
      tag={
        <>
          <span className="zh">Pulse 公車擁擠模擬 · 推估，非實測</span>
          <span className="en">Pulse bus crowding simulation · estimated, not measured</span>
        </>
      }
    />
  </Frame>
);

// From bus position to passenger state
const S5Bus: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={5} />
    <p className="kicker">
      Main case · <span className="zh">公車載客</span>
      <span className="en">bus occupancy</span>
    </p>
    <h2>
      <span className="zh">車在哪裡，不等於車上擠不擠</span>
      <span className="en">Where a bus is ≠ how crowded it is</span>
    </h2>
    <div className="chain is-tight" style={{ marginTop: '48px' }}>
      <Steps>
        <div className="node">
          Bus Position<small>GPS</small>
        </div>
        <Step>
          <div className="flow"></div>
          <div className="node">
            Boarding / Alighting<small>flow</small>
          </div>
        </Step>
        <Step>
          <div className="flow"></div>
          <div className="node">
            Occupancy<small>state</small>
          </div>
        </Step>
        <Step>
          <div className="flow is-risk"></div>
          <div className="node is-focus">
            Crowding<small>pattern</small>
          </div>
        </Step>
      </Steps>
    </div>
    <div className="qstair grow" style={{ gap: '20px' }}>
      {(
        [
          ['哪些站乘客大量上車？', 'Which stops see heavy boarding?'],
          ['哪一段路線載客最高？', 'Which route segment has the highest load?'],
          ['什麼時段最容易擁擠？', 'When is crowding most likely?'],
        ] as const
      ).map(([zh, en], i) => (
        <div key={zh}>
          <b>?</b>
          <span>
            <span className="zh">{zh}</span>
            <span className="en">{en}</span>
          </span>
          {i === 0 ? <small>ESTIMATED / SIMULATED OCCUPANCY</small> : null}
        </div>
      ))}
    </div>
  </Frame>
);

// Bus crowding as a simulation question
const S5BusSim: Page = () => (
  <Frame cls="slide is-col is-night">
    <Spine now={5} />
    <p className="kicker">What if we change the service?</p>
    <h2>
      <span className="zh">公車擁擠，是一個模擬問題</span>
      <span className="en">Bus crowding as a simulation question</span>
    </h2>
    <div className="grow" style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: '48px', minHeight: 0 }}>
      <Clip
        src={vBusSim}
        cls="tag-bl"
        poster={vBusSimPoster}
        tag={
          <>
            <span className="zh">Pulse 模擬 · 臺北 307 走廊公車負載 · 推估，非實測</span>
            <span className="en">Pulse simulation · Route 307 bus load · estimated, not measured</span>
          </>
        }
      />
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '16px' }}>
        <div className="loadkey">
          <b>
            <span className="zh">車上負載（推估）</span>
            <span className="en">Load on board (est.)</span>
          </b>
          <span>
            <i style={{ background: '#9aa3ad' }} />
            <span className="zh">未滿五成</span>
            <span className="en">&lt;50%</span>
          </span>
          <span>
            <i style={{ background: '#4a78c2' }} />
            <span className="zh">五至八成</span>
            <span className="en">50–80%</span>
          </span>
          <span>
            <i style={{ background: '#2fb37a' }} />
            <span className="zh">八成到滿載</span>
            <span className="en">80–100%</span>
          </span>
          <span>
            <i style={{ background: '#f2d43a' }} />
            <span className="zh">超載</span>
            <span className="en">Overloaded</span>
          </span>
        </div>
        <span className="tag is-hypothesis" style={{ alignSelf: 'flex-start' }}>
          <span className="zh">假設面板</span>
          <span className="en">ASSUMPTIONS</span>
        </span>
        <div className="review" style={{ gap: '14px' }}>
          <Steps>
            {(
              [
                ['班次多一點／少一點？', 'More or fewer trips?'],
                ['不同車型與運能？', 'Different vehicles and capacity?'],
                ['不同乘客需求假設？', 'Different demand assumptions?'],
                ['多輛公車同時到站？', 'Several buses arriving at once?'],
              ] as const
            ).map(([zh, en], i) => {
              const row = (
                <div style={{ borderLeftColor: 'var(--signal)', padding: '14px 24px' }}>
                  <span className="t">
                    <span className="zh">{zh}</span>
                    <span className="en">{en}</span>
                  </span>
                </div>
              );
              return i === 0 ? <Fragment key={zh}>{row}</Fragment> : <Step key={zh}>{row}</Step>;
            })}
          </Steps>
        </div>
      </div>
    </div>
    <div className="takeaway">
      <span className="zh">哪些區段、時段，可能出現供需落差？</span>
      <span className="en">Which segments and times may face a supply–demand gap?</span>
    </div>
  </Frame>
);

// Five questions before you visualize
const S5Five: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={5} />
    <p className="kicker">Five questions before you visualize</p>
    <h2>
      <span className="zh">先別想動畫，先回答五題</span>
      <span className="en">Forget the animation — answer five questions first</span>
    </h2>
    <div className="qstair grow" style={{ gap: '20px' }}>
      <Steps>
        {(
          [
            ['什麼在改變？', 'What changes?', 'CHANGE'],
            ['比較哪些時間或情境？', 'Which times or scenarios do we compare?', 'SCALE'],
            ['變化透過什麼關係產生？', 'Through what relationship does change arise?', 'SYSTEM'],
            ['需要什麼基準來比較？', 'What baseline do we compare against?', 'BASELINE'],
            ['希望觀眾看懂什麼？', 'What should the viewer understand?', 'VIEWER'],
          ] as const
        ).map(([zh, en, k], i) => {
          const row = (
            <div>
              <b className={i === 4 ? 'is-hot' : undefined}>{i + 1}</b>
              <span>
                <span className="zh">{zh}</span>
                <span className="en">{en}</span>
              </span>
              <small>{k}</small>
            </div>
          );
          return i === 0 ? <Fragment key={k}>{row}</Fragment> : <Step key={k}>{row}</Step>;
        })}
      </Steps>
    </div>
    <div className="takeaway">
      <span className="zh">接下來用兩個案例走一遍：先看不會移動的樹，再看少了一座橋。</span>
      <span className="en">Next, we walk through two cases: trees that don&apos;t move, then a missing bridge.</span>
    </div>
  </Frame>
);

// 06 行道樹
const S6Section: Page = () => (
  <Frame cls="slide l-section">
    <Spine now={6} />
    <div className="num">06</div>
    <div>
      <div className="question">
        <span className="zh">
          樹不會移動，
          <br />
          但城市裡的樹會改變
        </span>
        <span className="en">
          Trees don&apos;t move,
          <br />
          but a city&apos;s trees change
        </span>
      </div>
      <div className="sub">
        <span className="mono">Where are the trees? → What changed?</span>
      </div>
      <div className="time">145–160 min · Case 01 · Temporal Change</div>
    </div>
  </Frame>
);

// Describe：先看分布
const S6Describe: Page = () => (
  <Frame cls="slide is-night l-map">
    <PulseMap
      poster={imgPosterTrees}
      base={{ lng: 121.545, lat: 25.045, z: 14, theme: 'dark' }}
      steps={[{ label: '台北行道樹', label_en: 'Taipei street trees', layers: 'streetTreesNational' }]}
    />
    <div className="map-caption">
      <p className="kicker">Describe · Observation first</p>
      <h2>
        <span className="zh">先看分布，不急著找原因</span>
        <span className="en">Look at the distribution first; causes can wait</span>
      </h2>
      <p>
        <span className="zh">哪裡密、哪裡疏？空白是「沒有樹」，還是「清冊沒收錄」？</span>
        <span className="en">Where is it dense or sparse? Is a gap "no trees" or "not in the registry"?</span>
      </p>
    </div>
  </Frame>
);

// 案例的 System Map：沿用 Part 1 六層模板，只加亮這個案例的重點層
const CaseMapFrame = ({
  now,
  kicker,
  title,
  focus,
  children,
}: {
  now: number;
  kicker: Pair;
  title: Pair;
  focus: string[];
  children: ReactNode;
}) => (
  <Frame cls="slide is-col">
    <Spine now={now} />
    <p className="kicker">
      <span className="zh">{kicker[0]}</span>
      <span className="en">{kicker[1]}</span>
    </p>
    <h2>
      <span className="zh">{title[0]}</span>
      <span className="en">{title[1]}</span>
    </h2>
    <div className="fig grow smap">
      <span className="fig-tag">
        <span className="zh">示意 · 證據狀態為教學示範</span>
        <span className="en">Illustrative</span>
      </span>
      <svg viewBox="0 0 1728 700">
        <defs>
          <marker id="smapB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto">
            <path d="M0 0 L10 5 L0 10 Z" fill="var(--blue)" />
          </marker>
          <marker id="smapO" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto">
            <path d="M0 0 L10 5 L0 10 Z" fill="var(--orange)" />
          </marker>
        </defs>
        {SMAP_COLS.map(([x, k, zh, en]) => {
          const on = focus.includes(k);
          return (
            <g key={k} opacity={on ? 1 : 0.45}>
              <text x={x} y="40" fontSize="24" textAnchor="middle" className={on ? 'mono t-blue' : 'mono t-mute'}>
                {k}
              </text>
              <text x={x} y="78" fontSize="28" textAnchor="middle" className={on ? 'b t-blue zh' : 'b zh'}>
                {zh}
              </text>
              <text x={x} y="78" fontSize="26" textAnchor="middle" className={on ? 'b t-blue en' : 'b en'}>
                {en}
              </text>
            </g>
          );
        })}
        {children}
      </svg>
    </div>
    <div className="smap-legend">
      <span>
        <svg viewBox="0 0 120 20">
          <path d="M0 10 H120" stroke="var(--blue)" strokeWidth="5" />
        </svg>
        <span className="zh">已觀測</span>
        <span className="en">Observed</span>
      </span>
      <span>
        <svg viewBox="0 0 120 20">
          <path d="M0 10 H120" stroke="var(--blue)" strokeWidth="5" strokeDasharray="22 10" />
        </svg>
        <span className="zh">有來源或模型支持</span>
        <span className="en">Sourced or modeled</span>
      </span>
      <span>
        <svg viewBox="0 0 120 20">
          <path d="M0 10 H120" stroke="var(--orange)" strokeWidth="5" strokeDasharray="4 8" />
        </svg>
        <span className="zh t-or">待驗證假說 → 下一步要找的資料</span>
        <span className="en t-or">Hypothesis → data to find</span>
      </span>
    </div>
  </Frame>
);

// 行道樹的 System Map
const S6Map: Page = () => (
  <CaseMapFrame
    now={6}
    kicker={['回到 Part 1 · 同一個六層模板', 'Back to Part 1 · the same six-layer template']}
    title={['行道樹的 System Map：我們看到的是名冊差異', 'Street-tree System Map: we see registry differences']}
    focus={['03']}
  >
    <SmapNode x={125} y={370} zh="人行道寬度" en="Sidewalk width" />
    <SmapNode x={415} y={150} zh="颱風・病蟲害" en="Typhoons, pests" />
    <SmapNode x={415} y={260} zh="道路工程" en="Road works" />
    <SmapNode x={415} y={590} zh="名冊重編號" en="Renumbering" />
    <SmapNode x={705} y={150} zh="移除" en="Removal" />
    <SmapNode x={705} y={370} zh="行道樹存量" en="Tree stock" focus />
    <SmapNode x={705} y={590} zh="名冊差異" en="Registry diff" focus />
    <SmapNode x={995} y={260} zh="步行環境" en="Walkability" />
    <SmapNode x={995} y={370} zh="遮蔭" en="Shade" />
    <SmapNode x={1285} y={260} zh="步行意願" en="Will to walk" />
    <SmapNode x={1285} y={370} zh="熱暴露" en="Heat exposure" />
    <SmapNode x={1595} y={370} zh="遮蔭替代方案" en="Alt. shade" />
    <SmapNode x={1595} y={480} zh="補植・新植" en="Replanting" />
    <SmapEdge d="M530 150 H582" ev="src" lx={556} ly={138} zh="倒伏" en="topples" />
    <SmapEdge d="M530 260 H560 V165 H582" ev="src" lx={572} ly={222} anchor="start" zh="移除" en="removes" />
    <SmapEdge d="M705 180 V332" ev="src" lx={725} ly={260} zh="減少" en="lowers" anchor="start" />
    <SmapEdge d="M240 370 H582" ev="hyp" lx={415} ly={358} zh="限制可種的地方" en="limits where to plant" />
    <SmapEdge d="M705 400 V552" ev="src" lx={685} ly={480} zh="記錄成" en="logged as" anchor="end" />
    <SmapEdge d="M530 590 H582" ev="hyp" lx={556} ly={578} zh="假變化" en="false change" />
    <SmapEdge d="M820 370 H872" ev="src" lx={846} ly={354} zh="提供" en="provides" />
    <SmapEdge d="M780 340 V260 H872" ev="hyp" lx={792} ly={305} zh="影響" en="shapes" anchor="start" />
    <SmapEdge d="M1110 370 H1162" ev="src" lx={1136} ly={354} zh="降低" en="cuts" />
    <SmapEdge d="M1110 260 H1162" ev="hyp" lx={1136} ly={244} zh="影響" en="shapes" />
    <SmapEdge d="M1480 370 H1408" ev="hyp" lx={1444} ly={354} zh="降低" en="cuts" />
    <SmapEdge
      d="M1480 480 H760 V408"
      ev="hyp"
      lx={1120}
      ly={468}
      zh="回饋：補植增加存量"
      en="Feedback: replanting adds stock"
    />
  </CaseMapFrame>
);

// Attribute：一棵樹不只是座標
const S6Attr: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={6} />
    <p className="kicker">Attribute</p>
    <h2>
      <span className="zh">一棵樹不只是座標</span>
      <span className="en">A tree is more than a coordinate</span>
    </h2>
    <div className="qemd grow" style={{ gap: '14px' }}>
      <Steps>
        {(
          [
            ['樹種', 'Species', '不同樹種是否集中在特定道路？', 'Do species cluster on certain roads?', 'var(--blue)'],
            ['胸徑／胸圍', 'DBH / girth', '新植小樹，還是成熟大樹？', 'Newly planted or mature tree?', 'var(--blue)'],
            [
              '樹高／健康',
              'Height / health',
              '哪些路段可能需要維護？',
              'Which road segments may need maintenance?',
              'var(--blue)',
            ],
            [
              '樹木 ID',
              'Tree ID',
              '能不能跨年份認出同一棵樹？',
              'Can we match the same tree across years?',
              'var(--orange)',
            ],
            [
              '調查日期',
              'Survey date',
              '兩筆紀錄能直接比較嗎？',
              'Can two records be compared directly?',
              'var(--orange)',
            ],
          ] as const
        ).map(([az, ae, qz, qe, c], i) => {
          const row = (
            <div style={{ gridTemplateColumns: '360px 1fr', borderLeftColor: c, padding: '16px 30px' }}>
              <b style={{ color: c }}>
                <span className="zh">{az}</span>
                <span className="en">{ae}</span>
              </b>
              <span className="ask">
                <span className="zh">{qz}</span>
                <span className="en">{qe}</span>
              </span>
            </div>
          );
          return i === 0 ? <Fragment key={ae}>{row}</Fragment> : <Step key={ae}>{row}</Step>;
        })}
      </Steps>
    </div>
    <div className="takeaway">Location tells us where. Attributes tell us what.</div>
  </Frame>
);

// Change Detection：兩期名冊
const S6Change: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={6} />
    <p className="kicker">Change Detection · Snapshot A + Snapshot B → Matched Change</p>
    <h2>
      <span className="zh">把兩個時間點放在一起，問題就變了</span>
      <span className="en">Put two snapshots together and the question changes</span>
    </h2>
    <div className="fig grow">
      <span className="fig-tag" style={{ top: 'auto', bottom: 0 }}>
        <span className="zh">示意</span>
        <span className="en">ILLUSTRATIVE</span>
      </span>
      <svg viewBox="0 0 1728 600">
        <g transform="translate(0 60)">
          <rect width="520" height="460" rx="8" className="f-paper2"></rect>
          <path d="M0 230 H520 M260 0 V460" className="s-line" strokeWidth="18"></path>
          <g className="f-green">
            <circle cx="40" cy="205" r="11"></circle>
            <circle cx="80" cy="205" r="11"></circle>
            <circle cx="120" cy="205" r="11"></circle>
            <circle cx="160" cy="205" r="11"></circle>
            <circle cx="200" cy="205" r="11"></circle>
            <circle cx="320" cy="205" r="11"></circle>
            <circle cx="360" cy="205" r="11"></circle>
            <circle cx="400" cy="205" r="11"></circle>
            <circle cx="440" cy="205" r="11"></circle>
            <circle cx="480" cy="205" r="11"></circle>
            <circle cx="285" cy="40" r="11"></circle>
            <circle cx="285" cy="80" r="11"></circle>
            <circle cx="285" cy="120" r="11"></circle>
            <circle cx="285" cy="160" r="11"></circle>
            <circle cx="285" cy="280" r="11"></circle>
            <circle cx="285" cy="320" r="11"></circle>
            <circle cx="285" cy="360" r="11"></circle>
            <circle cx="285" cy="400" r="11"></circle>
          </g>
        </g>
        <text x="260" y="36" fontSize="32" textAnchor="middle" className="b">
          Snapshot A
        </text>
        <text x="260" y="580" fontSize="30" textAnchor="middle" className="mono t-blue">
          Where are the trees?
        </text>
      </svg>
      <Steps>
        <Step>
          <svg viewBox="0 0 1728 600" style={{ position: 'absolute', inset: 0 }}>
            <g transform="translate(604 60)">
              <rect width="520" height="460" rx="8" className="f-paper2"></rect>
              <path d="M0 230 H520 M260 0 V460 M30 450 L220 300" className="s-line" strokeWidth="18"></path>
              <g className="f-green">
                <circle cx="40" cy="205" r="11"></circle>
                <circle cx="80" cy="205" r="11"></circle>
                <circle cx="120" cy="205" r="11"></circle>
                <circle cx="160" cy="205" r="11"></circle>
                <circle cx="200" cy="205" r="11"></circle>
                <circle cx="320" cy="205" r="11"></circle>
                <circle cx="480" cy="205" r="11"></circle>
                <circle cx="285" cy="40" r="11"></circle>
                <circle cx="285" cy="80" r="11"></circle>
                <circle cx="285" cy="120" r="11"></circle>
                <circle cx="285" cy="160" r="11"></circle>
                <circle cx="285" cy="280" r="11"></circle>
                <circle cx="285" cy="400" r="11"></circle>
                <circle cx="70" cy="395" r="11"></circle>
                <circle cx="110" cy="364" r="11"></circle>
                <circle cx="150" cy="333" r="11"></circle>
              </g>
            </g>
            <text x="864" y="36" fontSize="32" textAnchor="middle" className="b">
              Snapshot B
            </text>
          </svg>
        </Step>
        <Step>
          <svg viewBox="0 0 1728 600" style={{ position: 'absolute', inset: 0 }}>
            <g transform="translate(1208 60)">
              <rect width="520" height="460" rx="8" className="f-paper2 s-orange w3"></rect>
              <path d="M0 230 H520 M260 0 V460 M30 450 L220 300" className="s-line" strokeWidth="18"></path>
              <g className="f-green" opacity=".45">
                <circle cx="40" cy="205" r="11"></circle>
                <circle cx="80" cy="205" r="11"></circle>
                <circle cx="120" cy="205" r="11"></circle>
                <circle cx="160" cy="205" r="11"></circle>
                <circle cx="200" cy="205" r="11"></circle>
                <circle cx="320" cy="205" r="11"></circle>
                <circle cx="480" cy="205" r="11"></circle>
                <circle cx="285" cy="40" r="11"></circle>
                <circle cx="285" cy="80" r="11"></circle>
                <circle cx="285" cy="120" r="11"></circle>
                <circle cx="285" cy="160" r="11"></circle>
                <circle cx="285" cy="280" r="11"></circle>
                <circle cx="285" cy="400" r="11"></circle>
              </g>
              <g className="f-red">
                <circle cx="360" cy="205" r="13"></circle>
                <circle cx="400" cy="205" r="13"></circle>
                <circle cx="440" cy="205" r="13"></circle>
                <circle cx="285" cy="320" r="13"></circle>
                <circle cx="285" cy="360" r="13"></circle>
              </g>
              <g className="f-lime">
                <circle cx="70" cy="395" r="13"></circle>
                <circle cx="110" cy="364" r="13"></circle>
                <circle cx="150" cy="333" r="13"></circle>
              </g>
            </g>
            <text x="1468" y="36" fontSize="32" textAnchor="middle" className="b t-orange">
              Matched Change
            </text>
            <text x="1468" y="580" fontSize="30" textAnchor="middle" className="mono t-orange">
              What changed?
            </text>
          </svg>
        </Step>
      </Steps>
    </div>
    <Steps>
      <Step>
        <div className="chglegend">
          <span>
            <i style={{ background: '#2e7d32' }}></i>
            <span className="zh">兩期皆有</span>
            <span className="en">In both</span>
            <small className="zh">Persisting</small>
          </span>
          <span>
            <i style={{ background: '#9ccc65' }}></i>
            <span className="zh">新收錄</span>
            <span className="en">Newly recorded</span>
          </span>
          <span>
            <i style={{ background: '#e53935' }}></i>
            <span className="zh">不再收錄</span>
            <span className="en">No longer recorded</span>
          </span>
          <span>
            <i style={{ background: 'transparent', border: '4px solid var(--blue)' }}></i>
            <span className="zh">屬性改變</span>
            <span className="en">Attributes changed</span>
          </span>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// Measure Change：絕對數、相對數、組成
const S6Measure: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={6} />
    <p className="kicker">
      Absolute · Relative · Composition · <span className="zh">示意數字</span>
      <span className="en">illustrative numbers</span>
    </p>
    <h2>
      <span className="zh">同樣少 100 棵，意義可能完全不同</span>
      <span className="en">Losing 100 trees can mean very different things</span>
    </h2>
    <div className="grid-3 grow">
      <Steps>
        <div className="icard">
          <span className="k">
            <span className="zh">絕對數</span>
            <span className="en">Absolute</span>
          </span>
          <svg viewBox="0 0 400 300">
            <text x="200" y="190" fontSize="120" textAnchor="middle" className="mono b t-orange">
              −100
            </text>
          </svg>
          <span className="d">
            <span className="zh">差幾棵？</span>
            <span className="en">How many fewer?</span>
          </span>
        </div>
        <Step>
          <div className="icard">
            <span className="k">
              <span className="zh">相對數</span>
              <span className="en">Relative</span>
            </span>
            <svg viewBox="0 0 400 300">
              <text x="0" y="40" fontSize="28" className="t-soft zh">
                路段 A：原本 200
              </text>
              <text x="0" y="40" fontSize="28" className="t-soft en">
                Road A: 200 before
              </text>
              <rect x="0" y="56" width="400" height="44" className="f-line"></rect>
              <rect x="200" y="56" width="200" height="44" className="f-orange"></rect>
              <text x="390" y="140" fontSize="40" textAnchor="end" className="mono b t-orange">
                −50%
              </text>
              <text x="0" y="200" fontSize="28" className="t-soft zh">
                路段 B：原本 5000
              </text>
              <text x="0" y="200" fontSize="28" className="t-soft en">
                Road B: 5,000 before
              </text>
              <rect x="0" y="216" width="400" height="44" className="f-line"></rect>
              <rect x="392" y="216" width="8" height="44" className="f-orange"></rect>
              <text x="390" y="300" fontSize="40" textAnchor="end" className="mono b">
                −2%
              </text>
            </svg>
            <span className="d">
              <span className="zh">佔原有清冊多少？</span>
              <span className="en">What share of the original registry?</span>
            </span>
          </div>
        </Step>
        <Step>
          <div className="icard is-focus">
            <span className="k">
              <span className="zh">組成</span>
              <span className="en">Composition</span>
            </span>
            <svg viewBox="0 0 400 300">
              <g transform="translate(40 110)">
                <circle cx="50" cy="60" r="34" className="f-lime"></circle>
                <rect x="45" y="90" width="10" height="50" className="f-ink"></rect>
              </g>
              <text x="90" y="290" fontSize="28" textAnchor="middle" className="t-soft zh">
                新植小樹
              </text>
              <text x="90" y="290" fontSize="28" textAnchor="middle" className="t-soft en">
                Young
              </text>
              <g transform="translate(190 0)">
                <circle cx="105" cy="95" r="90" className="f-green"></circle>
                <rect x="92" y="175" width="26" height="75" className="f-ink"></rect>
              </g>
              <text x="295" y="290" fontSize="28" textAnchor="middle" className="t-soft zh">
                成熟大樹
              </text>
              <text x="295" y="290" fontSize="28" textAnchor="middle" className="t-soft en">
                Mature
              </text>
            </svg>
            <span className="d">
              <span className="zh">哪種樹、哪個尺寸、哪條路？</span>
              <span className="en">Which species, size, road?</span>
            </span>
          </div>
        </Step>
      </Steps>
    </div>
    <Steps>
      <Step>
        <div className="takeaway">
          <span className="zh">用「棵數」排名，未必等於用「變化比例」排名。</span>
          <span className="en">Ranking by count is not the same as ranking by percentage change.</span>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// The Twist：資料消失 ≠ 樹被砍掉
const S6Twist: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={6} />
    <p className="kicker">The Twist · Are they really gone?</p>
    <h2>
      <span className="zh">資料裡消失 ≠ 樹被砍掉</span>
      <span className="en">Gone from the data ≠ cut down</span>
    </h2>
    <div className="fig grow">
      <svg viewBox="0 0 1728 640">
        <circle cx="864" cy="320" r="130" className="f-paper s-ink w4"></circle>
        <circle cx="820" cy="280" r="20" className="f-green"></circle>
        <circle cx="910" cy="280" r="20" className="f-none s-red w4 dash" style={{ stroke: '#e53935' }}></circle>
        <g fontSize="28" textAnchor="middle" className="mono">
          <text x="820" y="342">
            A ✓
          </text>
          <text x="910" y="342" className="t-orange">
            B ✗
          </text>
        </g>
        <text x="864" y="404" fontSize="40" textAnchor="middle" className="b t-orange">
          ?
        </text>
      </svg>
      <Steps>
        {(
          [
            [420, 88, 'M864 320 L420 88', '真的移除・移植・死亡', 'Removed · moved · died', true],
            [1308, 88, 'M864 320 L1308 88', '漏登・調查範圍改變', 'Missed · scope changed', false],
            [230, 320, 'M864 320 L440 320', '重新編號', 'Renumbered', false],
            [1498, 320, 'M864 320 L1288 320', '坐標誤差・匹配失敗', 'Position error · no match', false],
            [420, 552, 'M864 320 L420 552', '欄位格式改變', 'Field format changed', false],
            [1308, 552, 'M864 320 L1308 552', '尚未更新・時間差', 'Not yet updated · lag', false],
          ] as const
        ).map(([x, y, d, zh, en, real]) => (
          <Step key={en}>
            <svg viewBox="0 0 1728 640" style={{ position: 'absolute', inset: 0 }}>
              <path d={d} className="f-none s-mute w3" />
              <rect
                x={x - 210}
                y={y - 48}
                width="420"
                height="96"
                rx="48"
                className={real ? 'f-orange' : 'f-paper s-blue w4'}
              />
              <text
                x={x}
                y={y + 12}
                fontSize="34"
                textAnchor="middle"
                className={`b ${real ? 't-white' : 't-blue'} zh`}
              >
                {zh}
              </text>
              <text
                x={x}
                y={y + 12}
                fontSize="32"
                textAnchor="middle"
                className={`b ${real ? 't-white' : 't-blue'} en`}
              >
                {en}
              </text>
            </svg>
          </Step>
        ))}
      </Steps>
    </div>
    <Steps>
      <Step>
        <div className="takeaway">Observed Change → Data Quality Check → Possible Real-world Change</div>
      </Step>
    </Steps>
  </Frame>
);

// 行道樹差異：分開看消失與新增（Pulse 錄影）
const S6DiffMap: Page = () => (
  <Frame cls="slide is-night is-col">
    <Spine now={6} />
    <p className="kicker">Mini Taiwan Pulse · Change Detection</p>
    <h2>
      <span className="zh">真實的兩期名冊比對：分開看消失與新增</span>
      <span className="en">Two real registries: see losses and additions separately</span>
    </h2>
    <div className="grow" style={{ display: 'grid', gridTemplateColumns: '1.75fr 1fr', gap: '44px', minHeight: 0 }}>
      <Clip
        src={vTreesChange}
        poster={vTreesChangePoster}
        cls="tag-bl"
        tag={
          <>
            <span className="zh">Pulse 錄影 · 臺北市行道樹名冊比對</span>
            <span className="en">Pulse recording · Taipei street-tree registry comparison</span>
          </>
        }
      />
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '28px' }}>
        <div className="dstat">
          <b>
            <span className="zh">2024 → 2026 · 臺北市</span>
            <span className="en">2024 → 2026 · Taipei</span>
          </b>
          <span>
            <i style={{ background: '#e53935' }} />
            <span className="zh">消失（不再收錄）</span>
            <span className="en">Gone (no longer listed)</span>
            <em>7,494</em>
          </span>
          <span>
            <i style={{ background: '#9ccc65' }} />
            <span className="zh">新增（新收錄）</span>
            <span className="en">New (newly listed)</span>
            <em>4,029</em>
          </span>
          <span>
            <i style={{ background: '#2e7d32' }} />
            <span className="zh">維持</span>
            <span className="en">Kept</span>
            <em>88,004</em>
          </span>
        </div>
        <p className="lead" style={{ margin: 0 }}>
          <span className="zh">再篩胸徑 45–60 cm：消失的是不是成熟大樹？</span>
          <span className="en">Then filter DBH 45–60 cm: are the lost trees mature?</span>
        </p>
        <Steps>
          <Step>
            <div className="takeaway">
              <span className="zh">紅點是「名冊裡不再收錄」，不等於「被砍」。</span>
              <span className="en">Red means "no longer listed", not "cut down".</span>
            </div>
          </Step>
        </Steps>
      </div>
    </div>
  </Frame>
);

// Hypothesis：為什麼某些地方變化更大？
const S6Hyp: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={6} />
    <p className="kicker">Hypothesis → Evidence</p>
    <h2>
      <span className="zh">確認不是資料問題，才問為什麼</span>
      <span className="en">Rule out data problems first, then ask why</span>
    </h2>
    <p className="lead" style={{ marginTop: '8px' }}>
      <span className="zh">Observation：某道路有較多「不再收錄」的樹。</span>
      <span className="en">Observation: one road has more "no longer recorded" trees.</span>
    </p>
    <div className="grid-2 grow" style={{ gridTemplateColumns: '1fr 1fr', gap: '48px' }}>
      <div>
        <h3>
          <span className="zh">可能的解釋</span>
          <span className="en">Possible explanations</span>
        </h3>
        <div className="chips is-hyp">
          <span className="chip">
            <span className="zh">道路施工・植栽調整</span>
            <span className="en">Road works · planting changes</span>
          </span>
          <span className="chip">
            <span className="zh">病蟲害・樹種更新</span>
            <span className="en">Pests · species renewal</span>
          </span>
          <span className="chip">
            <span className="zh">風災・外部事件</span>
            <span className="en">Storms · external events</span>
          </span>
          <span className="chip">
            <span className="zh">調查制度・覆蓋範圍改變</span>
            <span className="en">Survey rules · coverage changes</span>
          </span>
        </div>
      </div>
      <Steps>
        <Step>
          <div>
            <h3>
              <span className="zh">下一步找的證據</span>
              <span className="en">Evidence to look for next</span>
            </h3>
            <div className="checks">
              <span>
                <span className="zh">工程公告與施工期間</span>
                <span className="en">Works notices and construction periods</span>
              </span>
              <span>
                <span className="zh">樹木維護／移除紀錄</span>
                <span className="en">Maintenance / removal logs</span>
              </span>
              <span>
                <span className="zh">樹種、尺寸、災害時間</span>
                <span className="en">Species, size, disaster dates</span>
              </span>
              <span>
                <span className="zh">歷年空照・街景・抽樣現勘</span>
                <span className="en">Old aerials · street view · site checks</span>
              </span>
            </div>
          </div>
        </Step>
      </Steps>
    </div>
    <Steps>
      <Step>
        <div className="takeaway">
          <span className="zh">疊圖重疊不是原因；每一份新資料，都在測試一個解釋。</span>
          <span className="en">Overlap on a map is not a cause; each new dataset tests one explanation.</span>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// From Change to Action：少了樹，然後呢？
const S6Impact: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={6} />
    <p className="kicker">From Change to Action · System Boundary</p>
    <h2>
      <span className="zh">少了樹，然後呢？</span>
      <span className="en">Fewer trees — so what?</span>
    </h2>
    <div className="fig grow">
      <svg viewBox="0 0 1728 600">
        <g transform="translate(864 300)">
          <g className="f-none s-mute w3">
            <path d="M0 0 L-430 -200 M0 0 L430 -200 M0 0 L-560 20 M0 0 L560 20 M0 0 L-430 230 M0 0 L430 230"></path>
          </g>
          <circle r="70" className="f-green"></circle>
          <rect x="-12" y="50" width="24" height="70" className="f-ink"></rect>
          <g fontSize="36" className="b" textAnchor="middle">
            {(
              [
                [-440, -215, '遮蔭', 'Shade'],
                [440, -215, '步行舒適度', 'Walkability'],
                [-600, 20, '熱環境', 'Heat'],
                [600, 20, '鋪面・建物', 'Paving · buildings'],
                [-440, 235, '生態', 'Ecology'],
                [440, 235, '道路景觀', 'Streetscape'],
              ] as const
            ).map(([x, y, zh, en]) => (
              <g key={en}>
                <rect x={x - 170} y={y - 45} width="340" height="90" rx="45" className="f-paper s-ink w3"></rect>
                <text x={x} y={y + 13} className="zh">
                  {zh}
                </text>
                <text x={x} y={y + 13} fontSize="32" className="en">
                  {en}
                </text>
              </g>
            ))}
          </g>
        </g>
      </svg>
      <Steps>
        <Step>
          <svg viewBox="0 0 1728 600" style={{ position: 'absolute', inset: 0 }}>
            <g transform="translate(864 300)">
              <path
                d="M-140 -290 H140 C620 -290 840 -60 820 110 C800 240 620 110 140 110 H-140 C-420 110 -780 160 -790 20 C-800 -130 -620 -290 -140 -290 Z"
                className="f-blue-soft s-blue w4 dash"
                opacity=".9"
              ></path>
              <text x="0" y="-240" fontSize="32" textAnchor="middle" className="b t-blue zh">
                這次研究的邊界（示意）
              </text>
              <text x="0" y="-240" fontSize="32" textAnchor="middle" className="b t-blue en">
                Study boundary (illustrative)
              </text>
            </g>
          </svg>
        </Step>
      </Steps>
    </div>
    <Steps>
      <Step>
        <div className="takeaway">
          <span className="zh">哪些「缺乏遮蔭 × 行人暴露高 × 可改善」的路段，值得優先評估？</span>
          <span className="en">
            Which road segments with "little shade × high pedestrian exposure × room to improve" deserve assessment
            first?
          </span>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// Wrap：Static objects, dynamic questions
const S6Wrap: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={6} />
    <p className="kicker">Static objects, dynamic questions</p>
    <h2>
      <span className="zh">不會移動的樹，也能讓我們看見城市的改變</span>
      <span className="en">Even trees that don&apos;t move can reveal a changing city</span>
    </h2>
    <div className="chain is-tight is-wrap" style={{ marginTop: '36px' }}>
      <div className="node">Point</div>
      <div className="flow"></div>
      <div className="node">Attribute</div>
      <div className="flow"></div>
      <div className="node">Pattern</div>
      <div className="flow"></div>
      <div className="node">Change</div>
      <div className="flow"></div>
      <div className="node is-focus">Quality</div>
      <div className="flow"></div>
      <div className="node">Hypothesis</div>
      <div className="flow"></div>
      <div className="node">Evidence</div>
      <div className="flow is-risk"></div>
      <div className="node is-focus">Action</div>
    </div>
    <div className="wrap3">
      <Steps>
        <div>
          <b>Dynamic ≠ Animation</b>
          <span>
            <span className="zh">兩期比較、Change Map 就是動態分析</span>
            <span className="en">Two-period comparisons and Change Maps are dynamic analysis</span>
          </span>
        </div>
        <Step>
          <div>
            <b>Data ≠ Reality</b>
            <span>
              <span className="zh">先驗證資料的變化，才解釋世界的變化</span>
              <span className="en">Verify changes in the data before explaining changes in the world</span>
            </span>
          </div>
        </Step>
        <Step>
          <div style={{ borderTopColor: 'var(--orange)' }}>
            <b style={{ color: 'var(--orange)' }}>Pattern ≠ Action</b>
            <span>
              <span className="zh">關係與證據，決定下一步能做什麼</span>
              <span className="en">Relationships and evidence decide what we can do next</span>
            </span>
          </div>
        </Step>
      </Steps>
    </div>
    <Steps>
      <Step>
        <p className="lead" style={{ marginTop: '36px' }}>
          <span className="zh">
            如果少的是一棵樹，我們問附近發生了什麼；<span className="hl">如果少的是一座橋呢？</span>
          </span>
          <span className="en">
            If a tree goes missing, we ask what happened nearby.{' '}
            <span className="hl">What if a bridge goes missing?</span>
          </span>
        </p>
      </Step>
    </Steps>
  </Frame>
);

// 哪座橋最重要
const P59: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={7} />
    <Steps>
      <p className="kicker">
        <span className="zh">台北有很多座橋</span>
        <span className="en">Taipei has many bridges</span>
      </p>
      <h2>
        <span className="zh">哪一座橋最重要？</span>
        <span className="en">Which bridge matters most?</span>
      </h2>
      <div className="grid-4" data-dim="1">
        {' '}
        <div className="icard txt">
          <span className="t">
            <span className="zh">最大的？</span>
            <span className="en">Biggest?</span>
          </span>
        </div>{' '}
        <div className="icard txt">
          <span className="t">
            <span className="zh">車流最多的？</span>
            <span className="en">Most traffic?</span>
          </span>
        </div>{' '}
        <div className="icard txt">
          <span className="t">
            <span className="zh">最長的？</span>
            <span className="en">Longest?</span>
          </span>
        </div>{' '}
        <div className="icard txt">
          <span className="t">
            <span className="zh">最多人用的？</span>
            <span className="en">Most users?</span>
          </span>
        </div>{' '}
      </div>
      <Step>
        <div
          className="grid-2 grow"
          style={{ marginTop: '32px', gridTemplateColumns: '1.4fr 1fr', alignItems: 'center' }}
        >
          {' '}
          <div className="takeaway" style={{ fontSize: '56px', margin: '0' }}>
            <span className="zh">
              如果這座橋消失，
              <br />
              整個城市會受到多大的影響？
            </span>
            <span className="en">Lose this bridge — how hard is the city hit?</span>
          </div>{' '}
          <div className="fig">
            {' '}
            <svg viewBox="0 0 560 300">
              {' '}
              <rect x="230" y="0" width="100" height="300" className="f-cyan-soft"></rect>{' '}
              <path d="M40 150 H520" className="s-ink w10"></path>
              <circle cx="40" cy="150" r="20" className="f-blue"></circle>
              <circle cx="520" cy="150" r="20" className="f-blue"></circle>{' '}
              <path d="M250 120 L310 180 M310 120 L250 180" className="s-orange w10" strokeLinecap="round"></path>{' '}
              <text x="280" y="260" fontSize="28" textAnchor="middle" className="t-soft zh">
                橋 = 連接原本過不去的兩地
              </text>{' '}
              <text x="280" y="260" fontSize="26" textAnchor="middle" className="t-soft en">
                Bridge = link between places otherwise cut off
              </text>{' '}
            </svg>{' '}
          </div>{' '}
        </div>
      </Step>
    </Steps>
  </Frame>
);

// Dependency × Substitutability
const P61: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={7} />
    <Steps>
      <p className="kicker">Dependency × Substitutability</p>
      <h2>
        <span className="zh">有多少人依賴它 × 少了它還有沒有別條路</span>
        <span className="en">How many rely on it × is there another route without it</span>
      </h2>
      <div className="matrix grow">
        <Steps>
          <div className="ax y">
            <span className="zh">依賴的人數 →</span>
            <span className="en">Reliance →</span>
          </div>
          <Step>
            <div className="cell is-soft">
              <span className="t">
                <span className="zh">影響很多人一點點</span>
                <span className="en">Affects many people a little</span>
              </span>
              <span className="d">
                <span className="zh">多人用，但附近就有替代橋</span>
                <span className="en">heavily used, but an alternative bridge is nearby</span>
              </span>
            </div>
          </Step>
          <Step>
            <div className="cell is-focus">
              <span className="t">
                <span className="zh">關鍵橋梁</span>
                <span className="en">Critical bridge</span>
              </span>
              <span className="d">
                <span className="zh">很多人依賴，而且很難替代</span>
                <span className="en">many rely on it, hard to replace</span>
              </span>
            </div>
          </Step>
          <div className="ax y"></div>
          <div className="cell is-soft">
            <span className="t">
              <span className="zh">影響有限</span>
              <span className="en">Limited impact</span>
            </span>
            <span className="d">
              <span className="zh">少人用，旁邊還有橋</span>
              <span className="en">few users, another bridge nearby</span>
            </span>
          </div>
          <Step>
            <div className="cell">
              <span className="t">
                <span className="zh">影響少數人，但很深</span>
                <span className="en">Affects few people, but deeply</span>
              </span>
              <span className="d">
                <span className="zh">少了它要大幅繞行</span>
                <span className="en">losing it means a long detour</span>
              </span>
            </div>
          </Step>
          <div></div>
          <div className="ax">
            <span className="zh">易替代</span>
            <span className="en">Easy to replace</span>
          </div>
          <div className="ax">
            <span className="zh">難替代 →</span>
            <span className="en">Hard to replace →</span>
          </div>
        </Steps>
      </div>
      <Step>
        <div className="takeaway" style={{ fontSize: '38px' }}>
          A bridge is critical not because it exists, but because it is hard to replace.
        </div>
      </Step>
    </Steps>
  </Frame>
);

// Ranking vs Impact
const P66: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={7} /> <p className="kicker">Visualization</p>{' '}
    <h2>
      <span className="zh">不要只做 Ranking，把影響畫出來</span>
      <span className="en">Don't just rank — draw the impact</span>
    </h2>{' '}
    <div className="grid-2 grow" style={{ gridTemplateColumns: '1fr 1.5fr', gap: '40px' }}>
      <Steps>
        <div
          className="card is-bad"
          data-dim="1"
          style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '18px' }}
        >
          {' '}
          <div className="rank">
            <b>1</b>
            <span>Bridge A</span>
            <i>93</i>
          </div>{' '}
          <div className="rank">
            <b>2</b>
            <span>Bridge B</span>
            <i>87</i>
          </div>{' '}
          <div className="rank">
            <b>3</b>
            <span>Bridge C</span>
            <i>82</i>
          </div>{' '}
          <p className="lead" style={{ margin: '16px 0 0', color: 'var(--orange)' }}>
            <span className="zh">……為什麼？</span>
            <span className="en">…but why?</span>
          </p>{' '}
        </div>
        <Step>
          <Clip
            src={vBridgeSim}
            cls="tag-bl"
            poster={vBridgeSimPoster}
            tag={
              <>
                <span className="zh">Pulse 模擬 · 封橋後各里多花幾分鐘（越紅越久）· 推估，非實測</span>
                <span className="en">
                  Pulse simulation · extra minutes per village after closure (redder = longer) · estimated, not measured
                </span>
              </>
            }
          />
        </Step>
      </Steps>
    </div>{' '}
  </Frame>
);

// 07 橋梁
const S7Sec: Page = () => (
  <Frame cls="slide l-section">
    <Spine now={7} />
    <div className="num">07</div>
    <div>
      <div className="question">
        <span className="zh">
          Case：橋梁
          <br />
          少了它，會怎樣？
        </span>
        <span className="en">
          Case: Bridges
          <br />
          What if it disappears?
        </span>
      </div>
      <div className="sub">
        <span className="mono">Network → Scenario → Redistribution → Cascade</span>
      </div>
      <div className="time">160–175 min · Network &amp; Scenario</div>
    </div>
  </Frame>
);

// 橋梁的 System Map（取代原本的橋梁地圖頁）
const S7Map: Page = () => (
  <CaseMapFrame
    now={7}
    kicker={['回到 Part 1 · 同一個六層模板', 'Back to Part 1 · the same six-layer template']}
    title={['橋梁的 System Map：少一條連結，影響沿網路傳開', 'Bridge System Map: lose one link, impact spreads']}
    focus={['03', '05']}
  >
    <SmapNode x={125} y={260} zh="河川阻隔" en="River barrier" />
    <SmapNode x={125} y={370} zh="道路網・橋梁" en="Roads, bridges" />
    <SmapNode x={415} y={260} zh="施工封閉" en="Works closure" />
    <SmapNode x={415} y={480} zh="淹水・地震" en="Flood, quake" />
    <SmapNode x={705} y={370} zh="橋梁連結中斷" en="Bridge link cut" focus />
    <SmapNode x={995} y={260} zh="跨河旅次" en="Cross-river trips" />
    <SmapNode x={995} y={480} zh="救護路線" en="EMS routes" />
    <SmapNode x={1285} y={260} zh="繞行・多花時間" en="Detour + time" focus />
    <SmapNode x={1285} y={370} zh="替代橋壅塞" en="Alt-bridge jam" />
    <SmapNode x={1285} y={480} zh="急救可達性" en="EMS accessibility" />
    <SmapNode x={1595} y={260} zh="改道配套" en="Detour measures" />
    <SmapNode x={1595} y={590} zh="強化關鍵橋" en="Harden bridges" />
    <SmapEdge d="M125 290 V332" ev="src" lx={145} ly={320} zh="集中到橋" en="funnels to bridges" anchor="start" />
    <SmapEdge d="M240 370 H582" ev="src" lx={415} ly={358} zh="少一條 Edge" en="loses an edge" />
    <SmapEdge d="M530 260 H560 V355 H582" ev="src" lx={545} ly={248} zh="封閉" en="closes" />
    <SmapEdge d="M530 480 H560 V385 H582" ev="hyp" lx={545} ly={468} zh="中斷" en="breaks" />
    <SmapEdge d="M820 360 H846 V260 H872" ev="src" lx={838} ly={300} zh="迫使改道" en="reroutes" anchor="end" />
    <SmapEdge d="M820 380 H846 V480 H872" ev="hyp" lx={838} ly={450} zh="切斷" en="cuts" anchor="end" />
    <SmapEdge d="M1110 260 H1162" ev="src" lx={1136} ly={244} zh="增加" en="adds" />
    <SmapEdge d="M1110 275 H1136 V370 H1162" ev="hyp" lx={1128} ly={330} zh="湧入" en="floods in" anchor="end" />
    <SmapEdge d="M1285 340 V298" ev="hyp" lx={1305} ly={325} zh="加重" en="worsens" anchor="start" />
    <SmapEdge d="M1110 480 H1162" ev="hyp" lx={1136} ly={464} zh="決定" en="sets" />
    <SmapEdge d="M1480 260 H1408" ev="hyp" lx={1444} ly={244} zh="減輕" en="eases" />
    <SmapEdge
      d="M1595 620 V668 H705 V408"
      ev="hyp"
      lx={1150}
      ly={656}
      zh="回饋：降低中斷風險"
      en="Feedback: lowers disruption risk"
    />
  </CaseMapFrame>
);

// From Question to Measurable Evidence
const S7QEMD: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={7} />
    <p className="kicker">Question → Evidence → Metric → Dataset</p>
    <h2>
      <span className="zh">把「重要」拆成可以量的證據</span>
      <span className="en">Turn "important" into measurable evidence</span>
    </h2>
    <div className="qemd is-wide grow">
      <Steps>
        {(
          [
            [
              'Question',
              'var(--blue)',
              '要回答什麼',
              'What to answer',
              '哪座橋封閉時，造成的移動成本最高？',
              'Which bridge closure causes the highest travel cost?',
            ],
            [
              'Evidence',
              'var(--blue)',
              '什麼現象能佐證',
              'What shows it',
              '使用者要明顯改道、多花旅行時間',
              'Users clearly detour and spend more travel time',
            ],
            [
              'Metric',
              'var(--cyan)',
              '怎麼量',
              'How to measure',
              'Total Travel Time Increase；受影響旅次、額外時間分布',
              'Total Travel Time Increase; affected trips, distribution of extra time',
            ],
            [
              'Dataset',
              'var(--orange)',
              '需要哪些資料',
              'Data needed',
              '道路網、橋梁、OD 需求、交通量、速度與容量',
              'Road network, bridges, OD demand, traffic volume, speed and capacity',
            ],
          ] as const
        ).map(([k, c, az, ae, ez, ee], i) => {
          const row = (
            <div style={{ borderLeftColor: c }}>
              <b style={{ color: c }}>{k}</b>
              <span className="ask">
                <span className="zh">{az}</span>
                <span className="en">{ae}</span>
              </span>
              <span className="ex">
                <span className="zh">{ez}</span>
                <span className="en">{ee}</span>
              </span>
            </div>
          );
          return i === 0 ? <Fragment key={k}>{row}</Fragment> : <Step key={k}>{row}</Step>;
        })}
      </Steps>
    </div>
    <Steps>
      <Step>
        <div className="takeaway">
          <span className="zh">不是因為有道路資料才畫道路圖，是因為要量封橋影響，才需要 OD 和旅行時間。</span>
          <span className="en">
            We don&apos;t map roads just because we have road data — measuring closure impact is why we need OD and
            travel time.
          </span>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// A closure scenario
const S7Closure: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={7} />
    <p className="kicker">A closure scenario · Counterfactual</p>
    <h2>
      <span className="zh">在模型裡把橋拿掉，重算一次</span>
      <span className="en">Remove the bridge in the model and recompute</span>
    </h2>
    <div className="grid-2 grow" style={{ gridTemplateColumns: '1.6fr 1fr', gap: '40px' }}>
      <div className="fig">
        <span className="fig-tag">
          <span className="zh">示意 · 情境分析，非真實封橋</span>
          <span className="en">Illustrative · scenario, not a real closure</span>
        </span>
        <svg viewBox="0 0 1060 660">
          <path
            d="M560 0 C600 160 480 320 540 480 C570 560 520 620 530 660"
            className="f-none"
            stroke="rgba(53,185,177,.25)"
            strokeWidth="110"
          ></path>
          <text x="1050" y="640" fontSize="26" textAnchor="end" className="mono t-cyan zh">
            河川 · 硬阻隔
          </text>
          <text x="1050" y="640" fontSize="26" textAnchor="end" className="mono t-cyan en">
            RIVER · HARD BARRIER
          </text>
          <g className="f-none s-mute w4">
            <path d="M120 120 L300 90 M120 120 L200 330 M300 90 L380 300 M200 330 L380 300 M200 330 L150 540 M380 300 L360 560 M150 540 L360 560"></path>
            <path d="M740 110 L960 160 M740 110 L720 340 M960 160 L950 360 M720 340 L950 360 M720 340 L760 560 M950 360 L980 540 M760 560 L980 540"></path>
          </g>
          <g className="s-ink w10" strokeLinecap="round">
            <path d="M300 90 L740 110"></path>
            <path d="M360 560 L760 560"></path>
          </g>
          <path d="M380 300 L720 340" className="s-ink w10" strokeLinecap="round" data-dim="2"></path>
          <g fontSize="30" className="mono b">
            <text x="520" y="80">
              A
            </text>
            <text x="540" y="300" data-dim="2">
              B
            </text>
            <text x="540" y="610">
              C
            </text>
          </g>
          <g className="f-blue">
            <circle cx="120" cy="120" r="14"></circle>
            <circle cx="300" cy="90" r="14"></circle>
            <circle cx="380" cy="300" r="14"></circle>
            <circle cx="150" cy="540" r="14"></circle>
            <circle cx="360" cy="560" r="14"></circle>
            <circle cx="740" cy="110" r="14"></circle>
            <circle cx="960" cy="160" r="14"></circle>
            <circle cx="720" cy="340" r="14"></circle>
            <circle cx="760" cy="560" r="14"></circle>
            <circle cx="980" cy="540" r="14"></circle>
          </g>
          <circle cx="200" cy="330" r="20" className="f-orange"></circle>
          <circle cx="950" cy="360" r="20" className="f-orange"></circle>
        </svg>
        <Steps>
          <Step>
            <svg viewBox="0 0 1060 660" style={{ position: 'absolute', inset: 0 }}>
              <path d="M200 330 L380 300 L720 340 L950 360" className="f-none s-blue w6" data-dim="2"></path>
              <text x="560" y="390" fontSize="28" textAnchor="middle" className="b t-blue" data-dim="2">
                Baseline
              </text>
            </svg>
          </Step>
          <Step>
            <svg viewBox="0 0 1060 660" style={{ position: 'absolute', inset: 0 }}>
              <path d="M520 290 L580 350 M580 290 L520 350" className="s-orange w10" strokeLinecap="round"></path>
            </svg>
          </Step>
          <Step>
            <svg viewBox="0 0 1060 660" style={{ position: 'absolute', inset: 0 }}>
              <path
                d="M200 330 L150 540 L360 560 L760 560 L720 340 L950 360"
                className="f-none s-orange w6 flowline"
              ></path>
              <text x="560" y="640" fontSize="30" textAnchor="middle" className="b t-orange zh">
                繞行：+ 時間
              </text>
              <text x="560" y="640" fontSize="30" textAnchor="middle" className="b t-orange en">
                Detour: + time
              </text>
            </svg>
          </Step>
        </Steps>
      </div>
      <div className="qlist is-steps">
        <Steps>
          <Step>
            <div>
              <b>1</b>
              <span>
                Baseline <span className="zh">原本道路網</span>
                <span className="en">· original road network</span>
              </span>
            </div>
          </Step>
          <Step>
            <div>
              <b>2</b>
              <span>
                Scenario <span className="zh">移除這條連結</span>
                <span className="en">· remove this link</span>
              </span>
            </div>
          </Step>
          <Step>
            <div>
              <b>3</b>
              <span>
                Recalculate <span className="zh">重算替代路徑</span>
                <span className="en">· alternative routes</span>
              </span>
            </div>
            <div>
              <b>4</b>
              <span>
                Compare <span className="zh">路徑與旅行時間差</span>
                <span className="en">· routes and travel times</span>
              </span>
            </div>
          </Step>
        </Steps>
      </div>
    </div>
  </Frame>
);

// How much does the city lose?
const S7Cost: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={7} />
    <p className="kicker">How much does the city lose?</p>
    <h2>
      <span className="zh">系統成本 = 廣度 × 深度</span>
      <span className="en">System cost = breadth × depth</span>
    </h2>
    <div className="fig grow">
      <span className="fig-tag">
        <span className="zh">示意數字</span>
        <span className="en">ILLUSTRATIVE NUMBERS</span>
      </span>
      <svg viewBox="0 0 1728 640">
        <path d="M120 580 H1700 M120 580 V40" className="s-ink w3"></path>
        <text x="1700" y="625" fontSize="30" textAnchor="end" className="t-soft zh">
          受影響旅次（廣度）→
        </text>
        <text x="1700" y="625" fontSize="30" textAnchor="end" className="t-soft en">
          trips affected (breadth) →
        </text>
        <text x="80" y="310" fontSize="30" textAnchor="middle" className="t-soft zh" transform="rotate(-90 80 310)">
          每趟多花分鐘（深度）→
        </text>
        <text x="80" y="310" fontSize="30" textAnchor="middle" className="t-soft en" transform="rotate(-90 80 310)">
          extra minutes per trip (depth) →
        </text>
        <rect x="122" y="556" width="1000" height="24" className="f-blue"></rect>
        <text x="140" y="530" fontSize="36" className="b t-blue zh">
          A 橋：10 萬旅次 × 1 分鐘 = 10 萬旅次・分
        </text>
        <text x="140" y="530" fontSize="36" className="b t-blue en">
          Bridge A: 100k trips × 1 min = 100k trip-min
        </text>
      </svg>
      <Steps>
        <Step>
          <svg viewBox="0 0 1728 640" style={{ position: 'absolute', inset: 0 }}>
            <rect x="1240" y="100" width="100" height="480" className="f-orange"></rect>
            <text x="1360" y="140" fontSize="36" className="b t-orange zh">
              B 橋：1 萬趟 × 20 分鐘
            </text>
            <text x="1360" y="190" fontSize="36" className="b t-orange zh">
              = 20 萬旅次・分
            </text>
            <text x="1360" y="140" fontSize="34" className="b t-orange en">
              B: 10k × 20 min
            </text>
            <text x="1360" y="190" fontSize="34" className="b t-orange en">
              = 200k trip-min
            </text>
          </svg>
        </Step>
        <Step>
          <svg viewBox="0 0 1728 640" style={{ position: 'absolute', inset: 0 }}>
            <g fontSize="34">
              <text x="160" y="200" className="zh">
                只看人數，會選 A；
              </text>
              <text x="160" y="200" className="en">
                Count trips only and you pick A;
              </text>
              <text x="160" y="260" className="b zh">
                看面積（總成本），B 是 A 的兩倍。
              </text>
              <text x="160" y="260" className="b en">
                compare areas (total cost): B is twice A.
              </text>
            </g>
          </svg>
        </Step>
      </Steps>
    </div>
    <div className="takeaway">
      Total Travel Time Increase = Σ q<sub>i</sub> × Δt<sub>i</sub>
      <span className="zh">　（q：旅次量・Δt：每趟新增時間）</span>
      <span className="en">　(q: trips · Δt: added time per trip)</span>
    </div>
  </Frame>
);

// From Scenario to Dynamic Simulation
const S7Cascade: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={7} />
    <Steps>
      <p className="kicker">From Scenario to Dynamic Simulation</p>
      <h2>
        <span className="zh">影響不只在橋旁邊，會沿著 Network 傳開</span>
        <span className="en">Impact spreads along the network, not just at the bridge</span>
      </h2>
      <div className="chain is-tight">
        <Steps>
          <div className="node is-focus">
            <span className="zh">改道</span>
            <span className="en">Detour</span>
          </div>
          <Step>
            <div className="flow is-risk"></div>
            <div className="node">
              <span className="zh">替代橋逼近容量</span>
              <span className="en">Alt. bridge near capacity</span>
            </div>
          </Step>
          <Step>
            <div className="flow is-risk"></div>
            <div className="node">
              <span className="zh">佇列增加</span>
              <span className="en">Queues grow</span>
            </div>
          </Step>
          <Step>
            <div className="flow is-risk"></div>
            <div className="node">
              <span className="zh">壅塞延遲</span>
              <span className="en">Congestion delay</span>
            </div>
          </Step>
          <Step>
            <div className="flow is-risk"></div>
            <div className="node">
              <span className="zh">再改道 ↺</span>
              <span className="en">Reroute ↺</span>
            </div>
          </Step>
        </Steps>
      </div>
      <Step>
        <div className="grid-2" style={{ marginTop: '56px' }}>
          <div className="card">
            <span className="tag">
              <span className="zh">Scenario：做得到</span>
              <span className="en">Scenario: doable now</span>
            </span>
            <p style={{ marginTop: '20px' }}>
              <span className="zh">移除 Edge → 重新分配路徑</span>
              <span className="en">Remove an edge → reroute trips</span>
            </p>
          </div>
          <div className="card is-good">
            <span className="tag is-hypothesis">
              <span className="zh">Simulation：未實作的延伸構想</span>
              <span className="en">Simulation: future extension, not built</span>
            </span>
            <p style={{ marginTop: '20px' }}>
              <span className="zh">加入 Capacity、Time、Feedback</span>
              <span className="en">Add capacity, time, feedback</span>
            </p>
          </div>
        </div>
      </Step>
    </Steps>
  </Frame>
);

// What can we claim?
const S7Claim: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={7} />
    <p className="kicker">What can we claim?</p>
    <h2>
      <span className="zh">分清楚：資料說的、模型推的、還沒做的</span>
      <span className="en">Separate data, model inference, and work not yet done</span>
    </h2>
    <div className="grid-3 grow" style={{ alignContent: 'start', marginTop: '16px' }}>
      <Steps>
        <div className="card" style={{ borderTop: '8px solid var(--blue)' }}>
          <span className="tag">
            <span className="zh">觀測資料</span>
            <span className="en">OBSERVED</span>
          </span>
          <p className="lead" style={{ marginTop: '24px' }}>
            <span className="zh">橋梁、道路網在哪裡</span>
            <span className="en">Where bridges and roads are</span>
          </p>
        </div>
        <Step>
          <div className="card" style={{ borderTop: '8px solid var(--cyan)' }}>
            <span className="tag">
              <span className="zh">簡化模型</span>
              <span className="en">SIMPLIFIED MODEL</span>
            </span>
            <p className="lead" style={{ marginTop: '24px' }}>
              <span className="zh">封閉情境下的替代路徑與可達性</span>
              <span className="en">Detours and accessibility under closure</span>
            </p>
            <p style={{ fontSize: '30px', color: 'var(--orange)' }}>
              <span className="zh">沒有容量 → 不能說尖峰會塞多久</span>
              <span className="en">No capacity → can't claim peak-hour delay</span>
            </p>
          </div>
        </Step>
        <Step>
          <div className="card" style={{ borderTop: '8px dashed var(--orange)' }}>
            <span className="tag is-hypothesis">
              <span className="zh">未來模擬</span>
              <span className="en">FUTURE SIMULATION</span>
            </span>
            <p className="lead" style={{ marginTop: '24px' }}>
              <span className="zh">時段 OD、容量、公共運輸、緊急服務、多運具</span>
              <span className="en">Time-of-day OD, capacity, transit, emergency services, multimodal</span>
            </p>
          </div>
        </Step>
      </Steps>
    </div>
    <Steps>
      <Step>
        <div className="takeaway">Network importance is revealed by what changes when a connection disappears.</div>
      </Step>
    </Steps>
  </Frame>
);

// 08 Showcase + Wrap
const P70: Page = () => (
  <Frame cls="slide l-section">
    <Spine now={8} /> <div className="num">08</div>{' '}
    <div>
      {' '}
      <div className="question">
        <span className="zh">還能走多遠？</span>
        <span className="en">How far can this go?</span>
      </div>{' '}
      <div className="sub">Water · Heat → Week 09</div>{' '}
      <div className="time">175–180 min · Advanced Showcase + Wrap</div>{' '}
    </div>{' '}
  </Frame>
);

// 結語
const P74: Page = () => (
  <Frame cls="slide l-statement">
    <Spine now={8} />{' '}
    <blockquote>
      {' '}
      <span className="zh">
        從點位看到變化，從變化找到關係，
        <br />
        從關係理解系統，再從系統走向<span className="hl">模擬</span>。
      </span>{' '}
      <span className="en">
        From points to change. From change to relationships. From relationships to systems. From systems to{' '}
        <span className="hl">simulation</span>.
      </span>{' '}
    </blockquote>
    <p className="source">Don't start with the animation. Start with the change you want to explain.</p>{' '}
  </Frame>
);

// Showcase 1｜Water：Flow & Propagation
const S8Water: Page = () => (
  <Frame cls="slide is-night is-col">
    <Spine now={8} />
    <p className="kicker">Showcase 1 · Flow / Propagation</p>
    <h2>
      <span className="zh">水資源：一個事件如何沿系統傳播？</span>
      <span className="en">Water: how does an event travel through the system?</span>
    </h2>
    <div className="show1 grow">
      <Clip
        src={vWater}
        poster={vWaterPoster}
        tag={
          <>
            <span className="zh">Pulse 錄影 · 水系與保護區 · 非實測傳播</span>
            <span className="en">Pulse recording · rivers &amp; protection zones · not measured spread</span>
          </>
        }
      />
      <div className="side">
        <div className="flowv">
          <span>
            <span className="zh">上游事件</span>
            <span className="en">Upstream event</span>
          </span>
          <i>↓</i>
          <span>
            <span className="zh">河川連通</span>
            <span className="en">River connectivity</span>
          </span>
          <i>↓</i>
          <span>
            <span className="zh">下游暴露</span>
            <span className="en">Downstream exposure</span>
          </span>
        </div>
        <Steps>
          <Step>
            <p className="q">
              <small>QUESTION</small>
              <span className="zh">上游風險，會沿哪條水文路徑影響下游？</span>
              <span className="en">Along which hydrological path could upstream risk affect downstream?</span>
            </p>
          </Step>
        </Steps>
      </div>
    </div>
  </Frame>
);

// Showcase 2｜Urban Heat：Temporal Raster
const S8Heat: Page = () => (
  <Frame cls="slide is-night is-col">
    <Spine now={8} />
    <p className="kicker">Showcase 2 · Temporal Raster / Change</p>
    <h2>
      <span className="zh">溫度場：同一片土地，在不同時刻變熱</span>
      <span className="en">Temperature: the same land heats at different times</span>
    </h2>
    <div className="show1 grow">
      <Clip
        src={vHeat}
        poster={vHeatPoster}
        tag={
          <>
            <span className="zh">Pulse 錄影 · 全台溫度格網時序 · 示意</span>
            <span className="en">Pulse recording · Taiwan-wide gridded temperature time series · illustrative</span>
          </>
        }
      />
      <div className="side">
        <div className="flowv">
          <span>Raster(t₁)</span>
          <i>vs</i>
          <span>Raster(t₂)</span>
        </div>
        <p className="q" style={{ fontSize: '34px' }}>
          <span className="zh">日／夜、季節，都可以是 t₁、t₂</span>
          <span className="en">Day / night or seasons can be t₁, t₂</span>
        </p>
        <Steps>
          <Step>
            <p className="q">
              <small>QUESTION</small>
              <span className="zh">哪裡持續較熱？何時變熱？哪裡散熱較慢？</span>
              <span className="en">Where stays hot, when does it heat up, where does it cool slowly?</span>
            </p>
          </Step>
        </Steps>
      </div>
    </div>
  </Frame>
);

// What should you ask next?
const S8Wrap: Page = () => (
  <Frame cls="slide is-col">
    <Spine now={8} />
    <p className="kicker">Week 08 → Week 09 · Practice &amp; Build</p>
    <h2>
      <span className="zh">今天學怎麼想，下週學怎麼做</span>
      <span className="en">Today: how to think. Next week: how to build.</span>
    </h2>
    <div className="wk">
      <div>
        <b>
          Week 08
          <small>
            <span className="zh">學怎麼想</span>
            <span className="en">learn to think</span>
          </small>
        </b>
        <div className="row">
          <span>System</span>
          <i>→</i>
          <span>Question</span>
          <i>→</i>
          <span>Evidence</span>
          <i>→</i>
          <span>Data</span>
          <i>→</i>
          <span>Visualization</span>
          <i>→</i>
          <span>Insight</span>
          <i>→</i>
          <span>Action</span>
        </div>
      </div>
      <Steps>
        <Step>
          <div className="is-build">
            <b>
              Week 09
              <small>
                <span className="zh">學怎麼做 · AI coding</span>
                <span className="en">learn to build with AI</span>
              </small>
            </b>
            <div className="row">
              <span>Find</span>
              <i>→</i>
              <span>Inspect</span>
              <i>→</i>
              <span>Transform</span>
              <i>→</i>
              <span>Visualize</span>
              <i>→</i>
              <span>Validate</span>
              <i>→</i>
              <span>Present</span>
            </div>
          </div>
        </Step>
      </Steps>
    </div>
    <div className="qstair" style={{ gap: '16px', marginTop: '40px' }}>
      <p className="kicker" style={{ margin: 0 }}>
        <span className="zh">下週帶著今天的四個問題來</span>
        <span className="en">Bring today's four questions next week</span>
      </p>
      {(
        [
          ['什麼正在改變？', 'What is changing?'],
          ['它跟什麼有關？', 'What is it related to?'],
          ['為什麼可能會這樣？', 'Why might it be happening?'],
          ['下一步要看什麼？', 'What should I look at next?'],
        ] as const
      ).map(([zh, en], i) => (
        <div key={zh} style={{ fontSize: '38px' }}>
          <b className={i === 3 ? 'is-hot' : undefined} style={{ width: '60px', height: '60px', fontSize: '30px' }}>
            {i + 1}
          </b>
          <span>
            <span className="zh">{zh}</span>
            <span className="en">{en}</span>
          </span>
        </div>
      ))}
    </div>
  </Frame>
);

export const notes: (string | undefined)[] = [];

export const meta: SlideMeta = {
  title: 'Week 08 · Concepts & Cases',
  createdAt: '2026-10-25T06:03:52.129Z',
};

export default [
  P00,
  SIntro,
  SReel,
  P01,
  P02,
  P03,
  P04,
  P05,
  P06,
  P07,
  P08A,
  P08B,
  P09,
  P12,
  P15,
  P14,
  P18,
  S1What,
  S1Things,
  S1Phenom,
  S1Edge,
  S1Rel,
  S1Near,
  S1Six,
  S1Map,
  S1Data,
  S1PointsA,
  S1PointsB,
  S1PointsC,
  S1Time,
  S1Bound,
  S1Questions,
  P23,
  P26,
  S2Grow,
  S2Loop,
  S2Water,
  S2QEMD,
  S2Nearby,
  S2AIPlan,
  S2Live,
  S2Measured,
  S2Contra,
  S2Next,
  P31,
  S3Explore,
  S3OverviewA,
  S3OverviewB,
  S3OverviewC,
  S3Eight,
  S3DemoA,
  S3DemoB,
  S3DemoC,
  S3DemoD,
  S3Empty,
  S3Flight,
  S3Count,
  S3WaterMap,
  S3WaterQ,
  S3Time,
  S3Loop,
  S3End,
  P36,
  S4Depth,
  S4Purpose,
  S4Assoc,
  S4Confound,
  S4Three,
  S4Claim,
  S4Open,
  S4ORR,
  S4Case,
  S4Check,
  S4End,
  P43,
  S5Lenses,
  S5Change,
  S5Flow,
  S5Prop,
  S5ScenSim,
  S5Anim,
  S5BusAsk,
  S5Bus,
  S5BusSim,
  S5BusFull,
  S5Five,
  S6Section,
  S6Describe,
  S6Map,
  S6Attr,
  S6Change,
  S6Measure,
  S6Twist,
  S6DiffMap,
  S6Hyp,
  S6Impact,
  S6Wrap,
  S7Sec,
  P59,
  S7Map,
  P61,
  S7QEMD,
  S7Closure,
  S7Cost,
  P66,
  S7Cascade,
  S7Claim,
  P70,
  S8Water,
  S8Heat,
  S8Wrap,
  P74,
];
