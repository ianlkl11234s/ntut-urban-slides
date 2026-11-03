# 北科大「都市動態資料視覺化」課程簡報

NTUT · Urban Dynamic Data Visualization — slides for Week 08 and Week 09 (Traditional Chinese, with English versions).

兩堂課（各 180 分鐘）的投影片原始碼，用 [open-slide](https://www.npmjs.com/package/@open-slide/core)（React，1920×1080）製作。

## 線上觀看

| 簡報 | 中文 | English |
|---|---|---|
| Week 08 · 第一堂：Concepts & Cases | [/s/week08](https://ntut-deck.itsmigu.com/s/week08) | [/s/week08-en](https://ntut-deck.itsmigu.com/s/week08-en) |
| Week 09 · 第二堂：Practice & Build | [/s/week09](https://ntut-deck.itsmigu.com/s/week09) | [/s/week09-en](https://ntut-deck.itsmigu.com/s/week09-en) |

方向鍵翻頁，按 `L` 切換中英文。網址加 `?p=N` 可以直接跳到第 N 頁。

## 內容

**Week 09 · Practice & Build**

1. 圖台元素：一張 GIS 圖台由哪些部分組成、探索資料的基本流程
2. 實機展示：Mini Taiwan Pulse
3. 細部解析：做一個圖台的七個步驟（底圖與框架 → 資料來源 → 資料檢查 → 量級與格式 → 上架 → 畫法 → 上線），含地圖引擎怎麼選
4. 和 AI 協作：比較 → 跟 AI 討論 → 聚焦決策
5. 六階段 Demo：人口（靜態）與公車（動態）
6. 學員實作
7. 延伸：Ask the Map、Dashboard、Data Art、System Presentation

附錄 A 是案例參考集，附錄 B 是 WebGIS 介面功能清單（八大類）。

**Week 08 · Concepts & Cases**：開場 → 系統思考 → 從問題到資料 → 視覺思考 → 洞察 → 動態資料，最後用行道樹與跨河橋梁兩個案例收尾。

## 自己跑起來

```bash
pnpm install
pnpm dev          # 開終端機顯示的網址，加上 /s/week09
pnpm build        # 輸出靜態網站到 dist/
```

## 目錄

```
slides/
  week08/       第一堂（中英文寫在同一份，.zh / .en span）
  week08-en/    英文版入口，直接沿用 week08 的頁面
  week09/       第二堂；中文包在 <Z>，英文由 en.ts 字典對照產生
  week09-en/    英文版入口，直接沿用 week09 的頁面
themes/
  ntut-urban.md 視覺風格說明（色票、字級、版型），附可執行的 demo
```

## 沒有收錄的部分

- **講者備註**：和線上版一樣拿掉了，`notes` 都是空的。
- **錄影片段（mp4）**：檔案太大沒有放進來，程式裡的影片來源改成空字串，畫面會停在 poster 圖。要看影片請到上面的線上版。

## 作品與資料

簡報畫面多數取自講者的作品：

- [Mini Taiwan Pulse](https://mini-taiwan-pulse.itsmigu.com/)：台灣交通、人口、環境等圖層的動態地圖
- [Flight Arc](https://flight-arc.itsmigu.com/)：航班光軌視覺化

各頁使用的開放資料，來源與授權都標在投影片上。

## 聯絡

有問題都可以敲我：[GitHub](https://github.com/ianlkl11234s) · [Threads](https://www.threads.com/@ianlkl1314) · [LinkedIn](https://www.linkedin.com/in/min-hung-cheng-651802117/)
