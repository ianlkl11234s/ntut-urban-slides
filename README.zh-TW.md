# 北科大「都市動態資料視覺化」課程簡報

**兩堂各三小時的課，教你把都市資料做成會動的地圖。**

投影片是網頁，可以直接線上看，每堂都有繁體中文和英文版。這個 repo 放的是原始碼。

[English](README.md) · **繁體中文** · [回報問題](https://github.com/ianlkl11234s/ntut-urban-slides/issues)

[![Mini Taiwan Pulse 的北台灣地圖，投影片展示的作品之一](slides/week09/assets/cover-pulse.jpg)](https://ntut-deck.itsmigu.com/s/week09)

## 線上觀看

| 課程 | 中文 | English |
|---|---|---|
| Week 08：概念與案例 | [開啟](https://ntut-deck.itsmigu.com/s/week08) | [Open](https://ntut-deck.itsmigu.com/s/week08-en) |
| Week 09：實作與打造 | [開啟](https://ntut-deck.itsmigu.com/s/week09) | [Open](https://ntut-deck.itsmigu.com/s/week09-en) |

用方向鍵翻頁，按 `L` 切換中英文。網址加 `?p=N` 可以直接開第 N 頁。

## 課程內容

- **Week 08**：怎麼把城市當成系統來想、從問題找到資料、用圖像思考、找出洞察、呈現隨時間的變化。最後用行道樹和跨河橋梁兩個案例收尾。
- **Week 09**：網頁地圖（圖台）由哪些部分組成、實機展示、做一個圖台的七個步驟、和 AI 一起做決策、用人口與公車資料做六階段示範、學員實作。附錄收案例參考和常見介面功能。

## 自己跑起來

投影片用 open-slide (`@open-slide/core`) 製作，這是一套以 React 寫投影片的工具。需要 Node.js 和 [pnpm](https://pnpm.io)。

```bash
git clone https://github.com/ianlkl11234s/ntut-urban-slides.git
cd ntut-urban-slides
pnpm install
pnpm dev          # 開終端機顯示的網址，加上 /s/week09
pnpm build        # 輸出靜態網站到 dist/
```

資料夾怎麼分，見[原始碼結構](docs/source-layout.md)。

## 怎麼做到的

- **一套頁面、兩種語言：** 分成兩份，內容很快就會對不上。[Week 08](slides/week08/index.tsx) 把中英文並排寫在一起。[Week 09](slides/week09/index.tsx) 用中文原句去[字典](slides/week09/en.ts)查英文，查不到就顯示中文並記下來，方便補齊。
- **英文版只是一層薄殼：** [`week08-en`](slides/week08-en/index.tsx) 沿用同一批頁面，只強制顯示英文，改一次頁面兩邊都生效。
- **投影片裡放可操作的地圖：** [Week 08](slides/week08/index.tsx) 的地圖只在目前這一頁載入，載入前顯示靜態圖。你點它之前不接收操作，方向鍵照樣翻頁。匯出 PDF 時改放連結。

## 使用前請先知道

- **沒有收錄影片**，因為檔案太大。有影片的頁面只顯示靜態圖，要看請到線上版。
- **沒有收錄講稿。**
- **畫面多數取自講者自己的作品**，例如 [Mini Taiwan Pulse](https://mini-taiwan-pulse.itsmigu.com/) 和 [Flight Arc](https://flight-arc.itsmigu.com/)。開放資料的來源與授權標在投影片上。

## 授權

這個 repo 還沒有授權條款。你可以閱讀程式碼；想再利用，請先[開 issue 詢問](https://github.com/ianlkl11234s/ntut-urban-slides/issues)。

---

Migu 的個人專案。歡迎到 [Threads](https://www.threads.com/@ianlkl1314) 打招呼。
