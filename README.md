# Urban Dynamic Data Visualization: course slides

**Two three-hour classes on turning city data into moving maps, taught at National Taipei University of Technology (NTUT).**

The slides are web pages you can read online. Each class is available in Traditional Chinese and English. This repository holds their source code.

**English** · [繁體中文](README.zh-TW.md) · [Report a problem](https://github.com/ianlkl11234s/ntut-urban-slides/issues)

[![A map of northern Taiwan from Mini Taiwan Pulse, one of the works shown in the slides](slides/week09/assets/cover-pulse.jpg)](https://ntut-deck.itsmigu.com/s/week09-en)

## Read the slides

| Class | English | 中文 |
|---|---|---|
| Week 08: Concepts and cases | [Open](https://ntut-deck.itsmigu.com/s/week08-en) | [開啟](https://ntut-deck.itsmigu.com/s/week08) |
| Week 09: Practice and build | [Open](https://ntut-deck.itsmigu.com/s/week09-en) | [開啟](https://ntut-deck.itsmigu.com/s/week09) |

Use the arrow keys to turn pages. Press `L` to switch language. Add `?p=N` to the address to open page N.

## What the classes cover

- **Week 08:** how to think about a city as a system, go from a question to data, think with pictures, find insights and show change over time. It ends with two cases: street trees and river bridges.
- **Week 09:** the parts of a web map, a live demo, seven steps to build one, how to make decisions with AI, a six-stage demo with population and bus data, and student practice. The appendices collect example works and common interface features.

## Run it yourself

The slides are built with open-slide (`@open-slide/core`), a slide tool that uses React. You need Node.js and [pnpm](https://pnpm.io).

```bash
git clone https://github.com/ianlkl11234s/ntut-urban-slides.git
cd ntut-urban-slides
pnpm install
pnpm dev          # open the address shown, then add /s/week09-en
pnpm build        # writes a static website to dist/
```

For the folder layout, see the [source notes](docs/source-layout.md) (in Chinese).

## How it works

- **One set of pages, two languages:** two copies would drift apart. [Week 08](slides/week08/index.tsx) writes Chinese and English side by side. [Week 09](slides/week09/index.tsx) looks English up in a [dictionary](slides/week09/en.ts) keyed by the Chinese text. A missing line stays in Chinese and is recorded so it can be found.
- **The English deck is a thin wrapper:** [`week08-en`](slides/week08-en/index.tsx) reuses the same pages and only forces the language to English, so a fix to a page reaches both.
- **Live maps inside a slide:** in [Week 08](slides/week08/index.tsx), the map loads only on the page you are viewing and shows a still image until then. It takes no clicks until you choose to use it, so the keys keep turning pages. A link stands in for it in a PDF.

## Before you use it

- **Video clips are not included** because the files are large. Those pages show a still image. Watch the videos online.
- **The lecturer's script is not included.**
- **Most pictures show the lecturer's own work**, such as [Mini Taiwan Pulse](https://mini-taiwan-pulse.itsmigu.com/) and [Flight Arc](https://flight-arc.itsmigu.com/). Sources and licenses of open data are written on the slides.

## License

This repository doesn't have a license yet. You can read the code, but please [ask first](https://github.com/ianlkl11234s/ntut-urban-slides/issues) if you want to reuse it.

---

A personal project by Migu. Say hello on [Threads](https://www.threads.com/@ianlkl1314).
